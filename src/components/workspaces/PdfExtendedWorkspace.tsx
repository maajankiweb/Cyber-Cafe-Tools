"use client";

import { useState, useRef, useEffect } from "react";
import { PDFDocument, rgb, StandardFonts, degrees } from "pdf-lib";
import JSZip from "jszip";
import {
  Upload,
  Download,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Copy,
  RotateCw,
  Trash2,
  ArrowUp,
  ArrowDown,
  ZoomIn,
  ZoomOut,
  FileText,
  Lock,
  PenTool,
  Layers,
  Eye,
  GitCompare,
  Sparkles,
} from "lucide-react";
import {
  getPdfJs,
  renderPdfPageToCanvas,
  downloadBlob,
  friendlyPdfError,
  isPdfBytes,
  imageFileToPdfBytes,
} from "@/lib/pdfjs";

const MAX_PDF_BYTES = 100 * 1024 * 1024;
const MAX_IMAGE_BYTES = 50 * 1024 * 1024;
// Thumbnails are only previews. Exports that must include every page
// (pdf-to-jpg/png ZIP, extractor range, organizer tail) do not rely on
// this cap, so pages beyond it are never silently dropped.
const PREVIEW_PAGE_LIMIT = 40;
const ORGANIZER_PAGE_LIMIT = 100;

const ENCRYPTED_MSG =
  "This PDF is password-protected / encrypted. Unlock it first with the PDF Unlock tool (you need its password), then try again.";

/** Load with pdf-lib and refuse encrypted docs: re-saving them with
 * ignoreEncryption produces a file that stays locked and rejects the
 * original password (verified), so editing them here would corrupt them. */
async function loadEditablePdf(bytes: ArrayBuffer): Promise<PDFDocument> {
  let doc: PDFDocument;
  try {
    doc = await PDFDocument.load(bytes.slice(0), { ignoreEncryption: true });
  } catch (err) {
    throw new Error(
      friendlyPdfError(
        err,
        "Could not read this PDF — it may be corrupted. Try the PDF Repair tool, or use a fresh copy."
      )
    );
  }
  if (doc.isEncrypted) throw new Error(ENCRYPTED_MSG);
  return doc;
}

/** Strict "1, 3-5" range parser; throws with an actionable message. */
function parsePageRange(expr: string, total: number): number[] {
  const trimmed = expr.trim();
  if (!trimmed) {
    throw new Error(`Enter pages like "1, 3-5". This PDF has ${total} page(s).`);
  }
  const indices: number[] = [];
  const seen = new Set<number>();
  for (const part of trimmed.split(",")) {
    const p = part.trim();
    if (!p) continue;
    const range = p.match(/^(\d+)\s*-\s*(\d+)$/);
    const single = p.match(/^(\d+)$/);
    if (range) {
      const a = Number(range[1]);
      const b = Number(range[2]);
      if (a > b) throw new Error(`Page range "${p}" is reversed. Write it as "${b}-${a}".`);
      if (a < 1 || b > total)
        throw new Error(`Page range "${p}" is outside this PDF, which has ${total} page(s).`);
      for (let i = a; i <= b; i++) {
        if (!seen.has(i - 1)) {
          seen.add(i - 1);
          indices.push(i - 1);
        }
      }
    } else if (single) {
      const n = Number(single[1]);
      if (n < 1 || n > total)
        throw new Error(`Page ${n} does not exist — this PDF has ${total} page(s).`);
      if (!seen.has(n - 1)) {
        seen.add(n - 1);
        indices.push(n - 1);
      }
    } else {
      throw new Error(`"${p}" is not a valid page or range. Use numbers like "1, 3-5".`);
    }
  }
  if (!indices.length) throw new Error(`Enter pages like "1, 3-5". This PDF has ${total} page(s).`);
  return indices;
}

/** Compress a sorted list of 1-based page numbers into "1-3, 5" form. */
function pageNumbersToRangeText(pages: number[]): string {
  const sorted = [...pages].sort((a, b) => a - b);
  const parts: string[] = [];
  let start = sorted[0];
  let prev = sorted[0];
  for (let i = 1; i <= sorted.length; i++) {
    if (sorted[i] === prev + 1) {
      prev = sorted[i];
      continue;
    }
    parts.push(start === prev ? `${start}` : `${start}-${prev}`);
    start = sorted[i];
    prev = sorted[i];
  }
  return parts.join(", ");
}

function errorText(err: unknown, fallback: string): string {
  if (err instanceof Error && err.message) {
    // Our own thrown messages pass through; library messages get translated.
    return friendlyPdfError(err, err.message) === err.message
      ? err.message
      : friendlyPdfError(err, fallback);
  }
  return fallback;
}

export type PdfExtendedMode =
  | "pdf-to-jpg"
  | "pdf-to-png"
  | "png-to-pdf"
  | "pdf-page-extractor"
  | "pdf-page-organizer"
  | "pdf-password-protector"
  | "pdf-header-footer"
  | "pdf-to-text"
  | "pdf-metadata-viewer"
  | "pdf-metadata-editor"
  | "pdf-crop-tool"
  | "pdf-repair-tool"
  | "pdf-sign-tool"
  | "pdf-print-layout"
  | "pdf-grayscale-converter"
  | "pdf-compare-tool"
  | "pdf-viewer"
  | "pdf-editor"
  | "pdf-form-filler";

interface RenderedPage {
  pageNum: number;
  dataUrl: string;
  selected: boolean;
  rotation: number;
}

export function PdfExtendedWorkspace({
  mode,
  title,
}: {
  mode: PdfExtendedMode;
  title: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  // Shared PDF state
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfBytes, setPdfBytes] = useState<ArrayBuffer | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [renderedPages, setRenderedPages] = useState<RenderedPage[]>([]);
  const [scale, setScale] = useState(1.5);

  // PNG to PDF
  const [imageFiles, setImageFiles] = useState<{ file: File; url: string }[]>([]);
  const [pageSize, setPageSize] = useState<"a4" | "fit">("a4");

  // Extractor
  const [rangeText, setRangeText] = useState("1");

  // Password Protector
  const [userPassword, setUserPassword] = useState("");
  const [ownerPassword, setOwnerPassword] = useState("");
  const [allowPrint, setAllowPrint] = useState(true);

  // Header & Footer
  const [headerText, setHeaderText] = useState("Confidential Document");
  const [footerText, setFooterText] = useState("Page {page} of {total}");
  const [hfFontSize, setHfFontSize] = useState(10);

  // PDF to Text
  const [extractedText, setExtractedText] = useState("");
  const [copied, setCopied] = useState(false);

  // Metadata
  const [meta, setMeta] = useState({
    title: "",
    author: "",
    subject: "",
    keywords: "",
    creator: "",
    producer: "",
  });
  const [pageDims, setPageDims] = useState<string[]>([]);

  // Crop
  const [cropTop, setCropTop] = useState(10);
  const [cropBottom, setCropBottom] = useState(10);
  const [cropLeft, setCropLeft] = useState(10);
  const [cropRight, setCropRight] = useState(10);

  // Sign & Editor
  const signCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [signPage, setSignPage] = useState(1);
  const [signX, setSignX] = useState(65);
  const [signY, setSignY] = useState(12);
  const [signWidth, setSignWidth] = useState(140);
  const [editorText, setEditorText] = useState("VERIFIED");
  const [editorColor, setEditorColor] = useState("#DC2626");
  const [editorFontSize, setEditorFontSize] = useState(18);
  const [editorX, setEditorX] = useState(15);
  const [editorY, setEditorY] = useState(85);

  // Print Layout
  const [nup, setNup] = useState<2 | 4>(2);

  // Compare
  const [compareTextA, setCompareTextA] = useState("");
  const [compareTextB, setCompareTextB] = useState("");
  const [comparePagesA, setComparePagesA] = useState(0);
  const [comparePagesB, setComparePagesB] = useState(0);

  // Viewer
  const [viewerPage, setViewerPage] = useState(1);
  const [viewerZoom, setViewerZoom] = useState(1.25);

  // Form Filler
  const [formFields, setFormFields] = useState<
    { name: string; type: string; value: string; checked?: boolean; options?: string[] }[]
  >([]);
  const [flattenForm, setFlattenForm] = useState(false);

  const imageFilesRef = useRef<{ file: File; url: string }[]>([]);
  imageFilesRef.current = imageFiles;
  useEffect(
    () => () => {
      imageFilesRef.current.forEach((item) => URL.revokeObjectURL(item.url));
    },
    []
  );

  const resetMessages = () => {
    setError("");
    setStatus("");
  };

  const handleLoadPdf = async (file: File) => {
    resetMessages();
    if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
      setError("Please upload a valid PDF file.");
      return;
    }
    if (file.size === 0) {
      setError(`"${file.name}" is empty (0 bytes). Please select a valid PDF.`);
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      setError(
        `"${file.name}" is ${Math.round(file.size / 1024 / 1024)} MB — files over 100 MB are not supported in the browser.`
      );
      return;
    }
    setLoading(true);
    // Clear state from any previous file first, and only commit the new
    // file after it parses — otherwise a failed load left the new bytes
    // paired with the old file's page previews.
    setPdfFile(null);
    setPdfBytes(null);
    setPageCount(0);
    setRenderedPages([]);
    setExtractedText("");
    setFormFields([]);
    setPageDims([]);
    try {
      const buf = await file.arrayBuffer();
      if (!isPdfBytes(buf)) {
        throw new Error(`"${file.name}" is not a valid PDF file (missing PDF header).`);
      }

      if (
        mode === "pdf-to-jpg" ||
        mode === "pdf-to-png" ||
        mode === "pdf-page-extractor" ||
        mode === "pdf-page-organizer" ||
        mode === "pdf-viewer" ||
        mode === "pdf-sign-tool" ||
        mode === "pdf-editor"
      ) {
        const pdfjs = await getPdfJs();
        const loadingTask = pdfjs.getDocument({ data: new Uint8Array(buf.slice(0)) });
        try {
          const doc = await loadingTask.promise;
          setPageCount(doc.numPages);
          setViewerPage(1);
          const limit =
            mode === "pdf-viewer"
              ? 1
              : mode === "pdf-page-organizer"
                ? ORGANIZER_PAGE_LIMIT
                : PREVIEW_PAGE_LIMIT;
          const renderLimit = Math.min(doc.numPages, limit);
          const pages: RenderedPage[] = [];
          const renderScale =
            mode === "pdf-to-jpg" || mode === "pdf-to-png"
              ? scale
              : mode === "pdf-viewer"
                ? viewerZoom
                : 0.6;
          for (let i = 1; i <= renderLimit; i++) {
            const canvas = await renderPdfPageToCanvas(doc, i, renderScale);
            const mime = mode === "pdf-to-png" ? "image/png" : "image/jpeg";
            pages.push({
              pageNum: i,
              dataUrl: canvas.toDataURL(mime, 0.92),
              selected: true,
              rotation: 0,
            });
          }
          setRenderedPages(pages);
          setRangeText(`1-${doc.numPages}`);
          let note = `Loaded "${file.name}" (${doc.numPages} page${doc.numPages > 1 ? "s" : ""}).`;
          if (doc.numPages > renderLimit && (mode === "pdf-to-jpg" || mode === "pdf-to-png")) {
            note += ` Preview shows the first ${renderLimit} pages; Download All ZIP includes all ${doc.numPages} pages.`;
          } else if (doc.numPages > renderLimit && mode === "pdf-page-extractor") {
            note += ` Preview shows the first ${renderLimit} pages; the page-range box can still select any page up to ${doc.numPages}.`;
          } else if (doc.numPages > renderLimit && mode === "pdf-page-organizer") {
            note += ` Only the first ${renderLimit} pages can be reordered here; pages ${renderLimit + 1}-${doc.numPages} will be appended unchanged at the end.`;
          } else if (doc.numPages > renderLimit && (mode === "pdf-sign-tool" || mode === "pdf-editor")) {
            note += ` Preview is available for the first ${renderLimit} pages; applying to a later page still works.`;
          }
          setStatus(note);
        } finally {
          await loadingTask.destroy().catch(() => undefined);
        }
      } else if (mode === "pdf-to-text") {
        const pdfjs = await getPdfJs();
        const loadingTask = pdfjs.getDocument({ data: new Uint8Array(buf.slice(0)) });
        try {
          const doc = await loadingTask.promise;
          setPageCount(doc.numPages);
          let fullText = "";
          let textChars = 0;
          for (let i = 1; i <= doc.numPages; i++) {
            const page = await doc.getPage(i);
            const content = await page.getTextContent();
            let pageText = "";
            for (const item of content.items as any[]) {
              if (!("str" in item)) continue;
              pageText += item.str;
              pageText += item.hasEOL ? "\n" : " ";
            }
            textChars += pageText.replace(/\s/g, "").length;
            fullText += `--- Page ${i} ---\n${pageText.trim()}\n\n`;
          }
          setExtractedText(fullText.trim());
          setStatus(
            textChars === 0
              ? `No selectable text found in "${file.name}". This looks like a scanned/image PDF — text extraction needs a text layer (OCR is not included in this tool).`
              : `Extracted text from ${doc.numPages} page(s). Layout, tables and columns are not preserved.`
          );
        } finally {
          await loadingTask.destroy().catch(() => undefined);
        }
      } else if (mode === "pdf-metadata-viewer" || mode === "pdf-metadata-editor") {
        const pdfDoc = await loadEditablePdf(buf);
        setPageCount(pdfDoc.getPageCount());
        setMeta({
          title: pdfDoc.getTitle() || "",
          author: pdfDoc.getAuthor() || "",
          subject: pdfDoc.getSubject() || "",
          keywords: pdfDoc.getKeywords() || "",
          creator: pdfDoc.getCreator() || "",
          producer: pdfDoc.getProducer() || "",
        });
        const dims = pdfDoc.getPages().map((p, idx) => {
          const crop = p.getCropBox();
          const rotated = p.getRotation().angle % 180 !== 0;
          const w = rotated ? crop.height : crop.width;
          const h = rotated ? crop.width : crop.height;
          return `Page ${idx + 1}: ${(w * 0.352778).toFixed(1)} × ${(h * 0.352778).toFixed(1)} mm`;
        });
        setPageDims(dims);
        setStatus(`Read metadata for "${file.name}".`);
      } else if (mode === "pdf-form-filler") {
        const pdfDoc = await loadEditablePdf(buf);
        setPageCount(pdfDoc.getPageCount());
        const form = pdfDoc.getForm();
        const fields = form.getFields();
        const parsed = fields.map((f) => {
          const name = f.getName();
          const ctor = f.constructor.name;
          if (ctor.includes("CheckBox")) {
            return { name, type: "checkbox", value: "", checked: (f as any).isChecked?.() ?? false };
          }
          if (ctor.includes("RadioGroup")) {
            return {
              name,
              type: "radio",
              value: (f as any).getSelected?.() || "",
              options: (f as any).getOptions?.() || [],
            };
          }
          if (ctor.includes("Dropdown")) {
            return {
              name,
              type: "select",
              value: (f as any).getSelected?.()?.[0] || "",
              options: (f as any).getOptions?.() || [],
            };
          }
          if (ctor.includes("OptionList")) {
            return {
              name,
              type: "optionlist",
              value: (f as any).getSelected?.()?.[0] || "",
              options: (f as any).getOptions?.() || [],
            };
          }
          if (ctor.includes("TextField")) {
            return { name, type: "text", value: (f as any).getText?.() || "" };
          }
          // Buttons, signature fields, etc. cannot be filled here.
          return { name, type: "unsupported", value: "" };
        });
        setFormFields(parsed);
        const fillable = parsed.filter((f) => f.type !== "unsupported").length;
        setStatus(
          parsed.length === 0
            ? "No interactive AcroForm fields found in this PDF (flat/scanned forms and XFA forms are not supported). You can still use the PDF Editor tool to stamp text on the page."
            : `Detected ${parsed.length} form field(s), ${fillable} fillable here.`
        );
      } else {
        // Header/footer, metadata handled above, crop, repair, sign handled
        // above, print layout, grayscale, password protector: validate with
        // pdf-lib now so encrypted/corrupt files fail at upload, not export.
        const pdfDoc = await loadEditablePdf(buf);
        setPageCount(pdfDoc.getPageCount());
        setStatus(`Loaded "${file.name}" (${pdfDoc.getPageCount()} pages).`);
      }

      setPdfFile(file);
      setPdfBytes(buf);
    } catch (err) {
      setPdfFile(null);
      setPdfBytes(null);
      setPageCount(0);
      setRenderedPages([]);
      setError(
        errorText(
          err,
          mode === "pdf-repair-tool"
            ? "This PDF is too badly damaged for this tool: repair only re-saves files that can still be opened, and this one cannot be parsed at all."
            : "Failed to read PDF. Please ensure the file is not corrupted or password-locked."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  // Render single viewer page on demand
  const renderViewerPage = async (pageNum: number, zoom: number) => {
    if (!pdfBytes) return;
    setLoading(true);
    resetMessages();
    const pdfjs = await getPdfJs();
    const loadingTask = pdfjs.getDocument({ data: new Uint8Array(pdfBytes.slice(0)) });
    try {
      const doc = await loadingTask.promise;
      const clamped = Math.max(1, Math.min(pageNum, doc.numPages));
      const canvas = await renderPdfPageToCanvas(doc, clamped, zoom);
      setViewerPage(clamped);
      setViewerZoom(zoom);
      setRenderedPages([{ pageNum: clamped, dataUrl: canvas.toDataURL("image/png"), selected: true, rotation: 0 }]);
    } catch (e) {
      setError(errorText(e, "Could not render page."));
    } finally {
      await loadingTask.destroy().catch(() => undefined);
      setLoading(false);
    }
  };

  // Download ALL pages as images in a ZIP, re-rendered at the currently
  // selected quality scale. (Previously this zipped the preview images,
  // so it silently used the load-time scale and dropped pages past 40.)
  const downloadAllImagesZip = async () => {
    if (!pdfBytes || !pageCount) return;
    setLoading(true);
    resetMessages();
    const pdfjs = await getPdfJs();
    const loadingTask = pdfjs.getDocument({ data: new Uint8Array(pdfBytes.slice(0)) });
    try {
      const doc = await loadingTask.promise;
      const zip = new JSZip();
      const ext = mode === "pdf-to-png" ? "png" : "jpg";
      const mime = mode === "pdf-to-png" ? "image/png" : "image/jpeg";
      for (let i = 1; i <= doc.numPages; i++) {
        const canvas = await renderPdfPageToCanvas(doc, i, scale);
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, mime, 0.92)
        );
        if (!blob) throw new Error(`Could not render page ${i}.`);
        zip.file(`page-${i}.${ext}`, blob);
      }
      const blob = await zip.generateAsync({ type: "blob" });
      downloadBlob(blob, `${pdfFile?.name.replace(/\.pdf$/i, "") || "pages"}-${ext}.zip`);
      setStatus(`Downloaded all ${doc.numPages} page(s) as ${ext.toUpperCase()} images in a ZIP.`);
    } catch (e) {
      setError(errorText(e, "Failed to create ZIP archive."));
    } finally {
      await loadingTask.destroy().catch(() => undefined);
      setLoading(false);
    }
  };

  // Download one page image at the currently selected quality scale.
  const downloadSinglePageImage = async (pageNum: number) => {
    if (!pdfBytes) return;
    setLoading(true);
    resetMessages();
    const pdfjs = await getPdfJs();
    const loadingTask = pdfjs.getDocument({ data: new Uint8Array(pdfBytes.slice(0)) });
    try {
      const doc = await loadingTask.promise;
      const canvas = await renderPdfPageToCanvas(doc, pageNum, scale);
      const ext = mode === "pdf-to-png" ? "png" : "jpg";
      const mime = mode === "pdf-to-png" ? "image/png" : "image/jpeg";
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, mime, 0.92)
      );
      if (!blob) throw new Error(`Could not render page ${pageNum}.`);
      downloadBlob(blob, `page-${pageNum}.${ext}`);
      setStatus(`Downloaded page ${pageNum} as ${ext.toUpperCase()}.`);
    } catch (e) {
      setError(errorText(e, "Failed to download page image."));
    } finally {
      await loadingTask.destroy().catch(() => undefined);
      setLoading(false);
    }
  };

  // PNG to PDF
  const handlePngToPdf = async () => {
    if (!imageFiles.length) {
      setError("Please add at least one PNG or JPG image.");
      return;
    }
    setLoading(true);
    resetMessages();
    try {
      const pdfDoc = await PDFDocument.create();
      for (const item of imageFiles) {
        // Sniffs the real format, fixes EXIF rotation, converts WebP etc.
        const prepared = await imageFileToPdfBytes(item.file);
        const img =
          prepared.format === "png"
            ? await pdfDoc.embedPng(prepared.bytes)
            : await pdfDoc.embedJpg(prepared.bytes);
        if (pageSize === "fit") {
          // Cap at A4 so a 4000px photo is not a 55-inch page.
          const landscape = img.width > img.height;
          const fitScale = Math.min(
            1,
            (landscape ? 841.89 : 595.28) / img.width,
            (landscape ? 595.28 : 841.89) / img.height
          );
          const w = img.width * fitScale;
          const h = img.height * fitScale;
          const page = pdfDoc.addPage([w, h]);
          page.drawImage(img, { x: 0, y: 0, width: w, height: h });
        } else {
          const page = pdfDoc.addPage([595.28, 841.89]); // A4
          const margin = 24;
          const maxW = 595.28 - margin * 2;
          const maxH = 841.89 - margin * 2;
          const ratio = Math.min(maxW / img.width, maxH / img.height);
          const w = img.width * ratio;
          const h = img.height * ratio;
          page.drawImage(img, {
            x: (595.28 - w) / 2,
            y: (841.89 - h) / 2,
            width: w,
            height: h,
          });
        }
      }
      const out = await pdfDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), "converted-images.pdf");
      setStatus(`Created ${pdfDoc.getPageCount()}-page PDF from images.`);
    } catch (e) {
      setError(errorText(e, "Failed to convert images to PDF."));
    } finally {
      setLoading(false);
    }
  };

  // Extract pages named in the range box (thumbnail clicks keep it in sync),
  // so pages beyond the preview limit can still be extracted.
  const handleExtractPages = async () => {
    if (!pdfBytes) return;
    setLoading(true);
    resetMessages();
    try {
      const src = await loadEditablePdf(pdfBytes);
      const total = src.getPageCount();
      const selectedIndices = parsePageRange(rangeText, total);
      const outDoc = await PDFDocument.create();
      const copied = await outDoc.copyPages(src, selectedIndices);
      copied.forEach((p) => outDoc.addPage(p));
      const out = await outDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), "extracted-pages.pdf");
      setStatus(`Extracted ${selectedIndices.length} page(s) into a new PDF.`);
    } catch (e) {
      setError(errorText(e, "Failed to extract pages."));
    } finally {
      setLoading(false);
    }
  };

  // Export organized pages. Pages beyond the organizer preview limit are
  // appended unchanged so they are never silently dropped.
  const handleExportOrganized = async () => {
    if (!pdfBytes) return;
    if (!renderedPages.length && pageCount <= ORGANIZER_PAGE_LIMIT) {
      setError("All pages were deleted. Re-upload the PDF to start again.");
      return;
    }
    setLoading(true);
    resetMessages();
    try {
      const src = await loadEditablePdf(pdfBytes);
      const total = src.getPageCount();
      const outDoc = await PDFDocument.create();
      for (const item of renderedPages) {
        const [p] = await outDoc.copyPages(src, [item.pageNum - 1]);
        if (item.rotation !== 0) {
          const cur = p.getRotation().angle;
          p.setRotation(degrees(((cur + item.rotation) % 360 + 360) % 360));
        }
        outDoc.addPage(p);
      }
      let tailNote = "";
      if (total > ORGANIZER_PAGE_LIMIT) {
        const tail = Array.from(
          { length: total - ORGANIZER_PAGE_LIMIT },
          (_, i) => ORGANIZER_PAGE_LIMIT + i
        );
        const copiedTail = await outDoc.copyPages(src, tail);
        copiedTail.forEach((p) => outDoc.addPage(p));
        tailNote = ` Pages ${ORGANIZER_PAGE_LIMIT + 1}-${total} were appended unchanged (beyond the reorder limit).`;
      }
      if (outDoc.getPageCount() === 0) {
        throw new Error("All pages were deleted. Re-upload the PDF to start again.");
      }
      const out = await outDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), "organized.pdf");
      setStatus(`Exported organized PDF (${outDoc.getPageCount()} pages).${tailNote}`);
    } catch (e) {
      setError(errorText(e, "Failed to export organized PDF."));
    } finally {
      setLoading(false);
    }
  };

  // Password protect PDF via jsPDF. jsPDF can only encrypt a document it
  // creates, so pages are rasterized to JPEG first: the password is real,
  // but selectable text/links/form fields are lost. The UI discloses this
  // before export.
  const handleProtectPdf = async () => {
    if (!pdfBytes) return;
    if (!userPassword) {
      setError("Please enter a password to lock the PDF.");
      return;
    }
    setLoading(true);
    resetMessages();
    const pdfjs = await getPdfJs();
    const loadingTask = pdfjs.getDocument({ data: new Uint8Array(pdfBytes.slice(0)) });
    try {
      const { jsPDF } = await import("jspdf");
      const doc = await loadingTask.promise;
      const SCALE = 1.8;
      const firstCanvas = await renderPdfPageToCanvas(doc, 1, SCALE);
      const orientation = firstCanvas.width > firstCanvas.height ? "l" : "p";
      const outPdf = new jsPDF({
        orientation,
        unit: "pt",
        // Canvas pixels are page-points × SCALE; divide back so the output
        // page keeps the original physical size.
        format: [firstCanvas.width / SCALE, firstCanvas.height / SCALE],
        encryption: {
          // Do not trim: spaces may be part of the user's password.
          userPassword,
          ownerPassword: ownerPassword || userPassword,
          userPermissions: allowPrint ? ["print"] : [],
        },
      });
      for (let i = 1; i <= doc.numPages; i++) {
        const canvas = i === 1 ? firstCanvas : await renderPdfPageToCanvas(doc, i, SCALE);
        const w = canvas.width / SCALE;
        const h = canvas.height / SCALE;
        if (i > 1) outPdf.addPage([w, h], w > h ? "l" : "p");
        outPdf.addImage(canvas.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, w, h);
      }
      outPdf.save(`protected-${pdfFile?.name || "document.pdf"}`);
      setStatus(
        "Password-protected PDF downloaded. It will ask for the password when opened. Pages are images, so text is not selectable in the protected copy."
      );
    } catch (e) {
      setError(errorText(e, "Failed to protect PDF."));
    } finally {
      await loadingTask.destroy().catch(() => undefined);
      setLoading(false);
    }
  };

  // Header & Footer
  const handleHeaderFooter = async () => {
    if (!pdfBytes) return;
    if (!headerText.trim() && !footerText.trim()) {
      setError("Enter a header or footer text first.");
      return;
    }
    setLoading(true);
    resetMessages();
    try {
      const pdfDoc = await loadEditablePdf(pdfBytes);
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const pages = pdfDoc.getPages();
      const total = pages.length;
      const size = Math.min(24, Math.max(6, hfFontSize || 10));
      pages.forEach((p, idx) => {
        const crop = p.getCropBox();
        const hText = headerText.replace(/\{page\}/g, String(idx + 1)).replace(/\{total\}/g, String(total));
        const fText = footerText.replace(/\{page\}/g, String(idx + 1)).replace(/\{total\}/g, String(total));
        const fit = (text: string) => {
          let s = size;
          while (s > 5 && font.widthOfTextAtSize(text, s) > crop.width - 72) s -= 0.5;
          let shown = text;
          while (shown.length > 1 && font.widthOfTextAtSize(shown, s) > crop.width - 72) {
            shown = shown.slice(0, -1);
          }
          return { shown, s };
        };
        if (hText.trim()) {
          const { shown, s } = fit(hText);
          p.drawText(shown, { x: crop.x + 36, y: crop.y + crop.height - 28, size: s, font, color: rgb(0.25, 0.25, 0.25) });
        }
        if (fText.trim()) {
          const { shown, s } = fit(fText);
          p.drawText(shown, { x: crop.x + 36, y: crop.y + 18, size: s, font, color: rgb(0.25, 0.25, 0.25) });
        }
      });
      const out = await pdfDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), "header-footer.pdf");
      setStatus(`Added header & footer to ${total} page(s).`);
    } catch (e) {
      setError(errorText(e, "Failed to add header & footer."));
    } finally {
      setLoading(false);
    }
  };

  // Save Metadata
  const handleSaveMetadata = async () => {
    if (!pdfBytes) return;
    setLoading(true);
    resetMessages();
    try {
      const pdfDoc = await loadEditablePdf(pdfBytes);
      pdfDoc.setTitle(meta.title);
      pdfDoc.setAuthor(meta.author);
      pdfDoc.setSubject(meta.subject);
      pdfDoc.setKeywords(meta.keywords.split(",").map((k) => k.trim()).filter(Boolean));
      pdfDoc.setCreator(meta.creator);
      pdfDoc.setProducer(meta.producer);
      const out = await pdfDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), "updated-metadata.pdf");
      setStatus("Updated PDF metadata and downloaded. (The modification date is refreshed automatically.)");
    } catch (e) {
      setError(errorText(e, "Failed to update metadata."));
    } finally {
      setLoading(false);
    }
  };

  // Crop PDF (sets the CropBox; content outside is hidden, not deleted)
  const handleCropPdf = async () => {
    if (!pdfBytes) return;
    const values = [cropTop, cropBottom, cropLeft, cropRight];
    if (values.some((v) => Number.isNaN(v) || v < 0)) {
      setError("Crop values must be 0 or more (in mm).");
      return;
    }
    if (values.every((v) => v === 0)) {
      setError("All crop values are 0 — nothing to crop. Enter at least one value above 0.");
      return;
    }
    setLoading(true);
    resetMessages();
    try {
      const pdfDoc = await loadEditablePdf(pdfBytes);
      const mmToPt = 2.83465;
      for (const [idx, p] of pdfDoc.getPages().entries()) {
        const media = p.getMediaBox();
        const crop = p.getCropBox();
        const l = cropLeft * mmToPt;
        const b = cropBottom * mmToPt;
        const r = cropRight * mmToPt;
        const t = cropTop * mmToPt;
        const newW = crop.width - l - r;
        const newH = crop.height - t - b;
        if (newW < 36 || newH < 36) {
          throw new Error(
            `Crop is too large for page ${idx + 1} (${(crop.width / mmToPt).toFixed(0)} × ${(crop.height / mmToPt).toFixed(0)} mm) — it would leave almost nothing. Reduce the crop values.`
          );
        }
        p.setCropBox(
          Math.max(media.x, crop.x + l),
          Math.max(media.y, crop.y + b),
          newW,
          newH
        );
      }
      const out = await pdfDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), "cropped.pdf");
      setStatus(
        "Cropped all pages. Note: cropping hides the trimmed area — the content is still inside the file and can be recovered, so do not use this to hide sensitive information."
      );
    } catch (e) {
      setError(errorText(e, "Failed to crop PDF."));
    } finally {
      setLoading(false);
    }
  };

  // Repair PDF: rebuild by copying pages into a fresh document. This fixes
  // broken cross-reference/structure problems in files that can still be
  // opened; it cannot recover badly corrupted or encrypted files.
  const handleRepairPdf = async () => {
    if (!pdfBytes) return;
    setLoading(true);
    resetMessages();
    try {
      const src = await loadEditablePdf(pdfBytes);
      const rebuilt = await PDFDocument.create();
      const copied = await rebuilt.copyPages(src, src.getPageIndices());
      copied.forEach((p) => rebuilt.addPage(p));
      // Preserve basic metadata; bookmarks, form fields and attachments
      // cannot be carried into the rebuilt file.
      if (src.getTitle()) rebuilt.setTitle(src.getTitle() as string);
      if (src.getAuthor()) rebuilt.setAuthor(src.getAuthor() as string);
      if (src.getSubject()) rebuilt.setSubject(src.getSubject() as string);
      if (src.getKeywords()) {
        rebuilt.setKeywords(
          (src.getKeywords() as string).split(",").map((k) => k.trim()).filter(Boolean)
        );
      }
      const out = await rebuilt.save({ useObjectStreams: false });
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), `repaired-${pdfFile?.name || "doc.pdf"}`);
      setStatus(
        `Rebuilt PDF structure and re-saved ${copied.length} page(s). Bookmarks, fillable form fields and attachments are not carried over.`
      );
    } catch (e) {
      setError(
        errorText(
          e,
          "This PDF is too severely damaged to repair in the browser. Repair only re-saves files that can still be opened."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  // Sign / Edit PDF
  const handleApplySignOrEdit = async () => {
    if (!pdfBytes) return;
    if (signPage < 1 || signPage > pageCount) {
      setError(`Target page must be between 1 and ${pageCount}.`);
      return;
    }
    if (mode === "pdf-editor" && !editorText.trim()) {
      setError("Enter the text / stamp content first.");
      return;
    }
    if (mode === "pdf-sign-tool") {
      const canvas = signCanvasRef.current;
      if (!canvas) {
        setError("Signature pad is not ready. Please try again.");
        return;
      }
      const ctx = canvas.getContext("2d");
      const pixels = ctx?.getImageData(0, 0, canvas.width, canvas.height).data;
      let hasInk = false;
      if (pixels) {
        for (let i = 3; i < pixels.length; i += 4) {
          if (pixels[i] > 0) {
            hasInk = true;
            break;
          }
        }
      }
      if (!hasInk) {
        setError("Draw your signature on the pad first — it is currently blank.");
        return;
      }
    }
    setLoading(true);
    resetMessages();
    try {
      const pdfDoc = await loadEditablePdf(pdfBytes);
      const pages = pdfDoc.getPages();
      const page = pages[signPage - 1];
      const crop = page.getCropBox();
      const clampPct = (v: number) => Math.min(100, Math.max(0, Number.isNaN(v) ? 0 : v));

      if (mode === "pdf-sign-tool" && signCanvasRef.current) {
        const pngData = signCanvasRef.current.toDataURL("image/png");
        const img = await pdfDoc.embedPng(pngData);
        const aspect = img.height / img.width;
        const drawW = Math.min(signWidth, crop.width);
        const drawH = drawW * aspect;
        page.drawImage(img, {
          x: crop.x + (clampPct(signX) / 100) * Math.max(0, crop.width - drawW),
          y: crop.y + (clampPct(signY) / 100) * Math.max(0, crop.height - drawH),
          width: drawW,
          height: drawH,
        });
      } else {
        const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
        const hex = editorColor.replace("#", "");
        const r = parseInt(hex.slice(0, 2), 16) / 255;
        const g = parseInt(hex.slice(2, 4), 16) / 255;
        const b = parseInt(hex.slice(4, 6), 16) / 255;
        const size = Math.min(72, Math.max(8, editorFontSize || 18));
        page.drawText(editorText, {
          x: crop.x + (clampPct(editorX) / 100) * Math.max(0, crop.width - 80),
          y: crop.y + (clampPct(editorY) / 100) * Math.max(0, crop.height - 30),
          size,
          font,
          color: rgb(
            Number.isNaN(r) ? 0.86 : r,
            Number.isNaN(g) ? 0.15 : g,
            Number.isNaN(b) ? 0.15 : b
          ),
        });
      }

      const out = await pdfDoc.save();
      downloadBlob(
        new Blob([new Uint8Array(out)], { type: "application/pdf" }),
        mode === "pdf-sign-tool" ? "signed-document.pdf" : "edited-document.pdf"
      );
      setStatus(
        mode === "pdf-sign-tool"
          ? `Signature image placed on page ${signPage} and downloaded. This is a visual stamp, not a cryptographic digital signature.`
          : `Text stamp added on page ${signPage} and downloaded. Existing text in the PDF was not changed.`
      );
    } catch (e) {
      setError(errorText(e, "Failed to update PDF."));
    } finally {
      setLoading(false);
    }
  };

  // Grayscale PDF (pages are rasterized; text layer is lost)
  const handleGrayscalePdf = async () => {
    if (!pdfBytes) return;
    setLoading(true);
    resetMessages();
    const pdfjs = await getPdfJs();
    const loadingTask = pdfjs.getDocument({ data: new Uint8Array(pdfBytes.slice(0)) });
    try {
      const doc = await loadingTask.promise;
      const outDoc = await PDFDocument.create();
      const SCALE = 1.5;
      for (let i = 1; i <= doc.numPages; i++) {
        const canvas = await renderPdfPageToCanvas(doc, i, SCALE);
        const ctx = canvas.getContext("2d")!;
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = imgData.data;
        for (let k = 0; k < d.length; k += 4) {
          const lum = 0.299 * d[k] + 0.587 * d[k + 1] + 0.114 * d[k + 2];
          d[k] = d[k + 1] = d[k + 2] = lum;
        }
        ctx.putImageData(imgData, 0, 0);
        const jpgBlob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, "image/jpeg", 0.9)
        );
        if (!jpgBlob) throw new Error(`Could not render page ${i}.`);
        const embedded = await outDoc.embedJpg(await jpgBlob.arrayBuffer());
        const w = canvas.width / SCALE;
        const h = canvas.height / SCALE;
        const p = outDoc.addPage([w, h]);
        p.drawImage(embedded, { x: 0, y: 0, width: w, height: h });
      }
      const out = await outDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), "grayscale.pdf");
      setStatus(
        `Converted ${doc.numPages} page(s) to grayscale. Pages are images now, so selectable text and links are not preserved.`
      );
    } catch (e) {
      setError(errorText(e, "Failed to convert PDF to grayscale."));
    } finally {
      await loadingTask.destroy().catch(() => undefined);
      setLoading(false);
    }
  };

  // N-up Print Layout. pdf-lib's page embedder ignores CropBox and /Rotate,
  // so both are applied explicitly here or rotated/cropped pages would
  // print sideways with the trimmed area back in.
  const handlePrintLayout = async () => {
    if (!pdfBytes) return;
    setLoading(true);
    resetMessages();
    try {
      const src = await loadEditablePdf(pdfBytes);
      const outDoc = await PDFDocument.create();
      const indices = src.getPageIndices();
      const cols = nup === 2 ? 1 : 2;
      const rows = 2;
      const a4W = 595.28;
      const a4H = 841.89;
      const cellW = a4W / cols;
      const cellH = a4H / rows;
      const pad = 12;

      for (let i = 0; i < indices.length; i += nup) {
        const sheet = outDoc.addPage([a4W, a4H]);
        const slice = indices.slice(i, i + nup);
        const srcPages = slice.map((idx) => src.getPage(idx));
        const embeddedPages = await outDoc.embedPages(
          srcPages,
          srcPages.map((p) => {
            const c = p.getCropBox();
            return { left: c.x, bottom: c.y, right: c.x + c.width, top: c.y + c.height };
          })
        );
        embeddedPages.forEach((ep, slot) => {
          const rotation = ((srcPages[slot].getRotation().angle % 360) + 360) % 360;
          const sideways = rotation % 180 !== 0;
          const footW = sideways ? ep.height : ep.width;
          const footH = sideways ? ep.width : ep.height;
          const scaleFactor = Math.min((cellW - pad * 2) / footW, (cellH - pad * 2) / footH);
          const drawnW = ep.width * scaleFactor;
          const drawnH = ep.height * scaleFactor;
          const col = slot % cols;
          const row = Math.floor(slot / cols);
          // Bottom-left corner of the page's footprint inside its cell.
          const cx = col * cellW + (cellW - footW * scaleFactor) / 2;
          const cy = a4H - (row + 1) * cellH + (cellH - footH * scaleFactor) / 2;
          // drawPage rotates counter-clockwise about (x, y); a /Rotate of R
          // means "display rotated R° clockwise", hence rotate by -R and
          // offset the origin so the footprint lands in the cell.
          if (rotation === 90) {
            sheet.drawPage(ep, { x: cx, y: cy + drawnW, width: drawnW, height: drawnH, rotate: degrees(-90) });
          } else if (rotation === 180) {
            sheet.drawPage(ep, { x: cx + drawnW, y: cy + drawnH, width: drawnW, height: drawnH, rotate: degrees(180) });
          } else if (rotation === 270) {
            sheet.drawPage(ep, { x: cx + drawnH, y: cy, width: drawnW, height: drawnH, rotate: degrees(90) });
          } else {
            sheet.drawPage(ep, { x: cx, y: cy, width: drawnW, height: drawnH });
          }
        });
      }
      const out = await outDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), `print-${nup}up.pdf`);
      setStatus(`Created ${nup}-up A4 print layout (${outDoc.getPageCount()} sheet(s) from ${indices.length} page(s)).`);
    } catch (e) {
      setError(errorText(e, "Failed to build print layout."));
    } finally {
      setLoading(false);
    }
  };

  // Form Filler Save
  const handleSaveFilledForm = async () => {
    if (!pdfBytes) return;
    setLoading(true);
    resetMessages();
    try {
      const pdfDoc = await loadEditablePdf(pdfBytes);
      const form = pdfDoc.getForm();
      let saved = 0;
      const skipped: string[] = [];
      for (const f of formFields) {
        try {
          if (f.type === "checkbox") {
            const cb = form.getCheckBox(f.name);
            if (f.checked) cb.check();
            else cb.uncheck();
          } else if (f.type === "radio") {
            if (f.value) form.getRadioGroup(f.name).select(f.value);
          } else if (f.type === "select") {
            if (f.value) form.getDropdown(f.name).select(f.value);
          } else if (f.type === "optionlist") {
            if (f.value) form.getOptionList(f.name).select(f.value);
          } else if (f.type === "text") {
            form.getTextField(f.name).setText(f.value);
          } else {
            skipped.push(f.name);
            continue;
          }
          saved++;
        } catch {
          skipped.push(f.name);
        }
      }
      if (flattenForm) form.flatten();
      const out = await pdfDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), "filled-form.pdf");
      setStatus(
        skipped.length
          ? `Downloaded filled form. ${saved} field(s) saved; ${skipped.length} could not be filled here (${skipped.join(", ")}).`
          : `Downloaded filled form (${saved} field(s) saved${flattenForm ? ", flattened to read-only" : ""}).`
      );
    } catch (e) {
      setError(errorText(e, "Failed to save form."));
    } finally {
      setLoading(false);
    }
  };

  // Compare two PDFs (extracted-text comparison only)
  const handleCompareUpload = async (file: File, side: "A" | "B") => {
    resetMessages();
    if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
      setError(`PDF ${side}: "${file.name}" is not a PDF file.`);
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      setError(`PDF ${side} is over 100 MB and is not supported in the browser.`);
      return;
    }
    setLoading(true);
    const pdfjs = await getPdfJs();
    let loadingTask: ReturnType<typeof pdfjs.getDocument> | null = null;
    try {
      const buf = await file.arrayBuffer();
      if (!isPdfBytes(buf)) {
        throw new Error(`PDF ${side}: "${file.name}" is not a valid PDF file.`);
      }
      loadingTask = pdfjs.getDocument({ data: new Uint8Array(buf.slice(0)) });
      const doc = await loadingTask.promise;
      let txt = "";
      for (let i = 1; i <= doc.numPages; i++) {
        const p = await doc.getPage(i);
        const content = await p.getTextContent();
        let pageText = "";
        for (const item of content.items as any[]) {
          if (!("str" in item)) continue;
          pageText += item.str + (item.hasEOL ? "\n" : " ");
        }
        txt += `[Page ${i}] ${pageText.trim()}\n`;
      }
      if (side === "A") {
        setCompareTextA(txt.trim());
        setComparePagesA(doc.numPages);
      } else {
        setCompareTextB(txt.trim());
        setComparePagesB(doc.numPages);
      }
    } catch (e) {
      setError(errorText(e, `Could not read PDF ${side}. It may be corrupted or password-protected.`));
    } finally {
      await loadingTask?.destroy().catch(() => undefined);
      setLoading(false);
    }
  };

  // Pointer drawing handlers for Sign Tool (mouse + touch + pen).
  // Coordinates are scaled because the canvas is displayed at 100% width,
  // which is rarely its internal 360px width.
  const canvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = signCanvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };
  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = signCanvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    const ctx = canvas.getContext("2d")!;
    const pt = canvasPoint(e);
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.strokeStyle = "#0F172A";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    setIsDrawing(true);
  };
  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !signCanvasRef.current) return;
    const ctx = signCanvasRef.current.getContext("2d")!;
    const pt = canvasPoint(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold text-[#0F172A]">{title}</h2>
        {pageCount > 0 && (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#059669]">
            {pageCount} Page{pageCount > 1 ? "s" : ""} Loaded
          </span>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-[10px] bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#DC2626]">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {status && (
        <div className="flex items-center gap-2 p-3 rounded-[10px] bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#047857]">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{status}</span>
        </div>
      )}

      {/* Upload Box (for all single-PDF modes except png-to-pdf & pdf-compare-tool) */}
      {mode !== "png-to-pdf" && mode !== "pdf-compare-tool" && (
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#CBD5E1] hover:border-[#10B981] rounded-[14px] p-6 cursor-pointer bg-[#F8FAFC] transition-colors text-center">
          <Upload className="w-7 h-7 text-[#059669] mb-2" />
          <span className="text-sm font-bold text-[#0F172A]">
            {pdfFile ? `Selected: ${pdfFile.name}` : "Click or Drop PDF File Here"}
          </span>
          <span className="text-xs text-[#64748B] mt-1">Processed 100% locally in your browser</span>
          <input
            type="file"
            accept=".pdf,application/pdf"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (f) handleLoadPdf(f);
            }}
          />
        </label>
      )}

      {loading && (
        <div className="flex items-center justify-center gap-2 py-4 text-xs font-semibold text-[#059669]">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Processing PDF in browser...</span>
        </div>
      )}

      {/* PNG TO PDF */}
      {mode === "png-to-pdf" && (
        <div className="space-y-4">
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#CBD5E1] hover:border-[#10B981] rounded-[14px] p-6 cursor-pointer bg-[#F8FAFC] text-center">
            <Upload className="w-7 h-7 text-[#059669] mb-2" />
            <span className="text-sm font-bold text-[#0F172A]">Select PNG / JPG / WebP Images</span>
            <span className="text-xs text-[#64748B] mt-1">
              Each image becomes one page, in the order selected. HEIC photos must be converted to JPG first.
            </span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              className="hidden"
              onChange={(e) => {
                const files = Array.from(e.target.files || []);
                e.target.value = "";
                resetMessages();
                const problems: string[] = [];
                const valid = files.filter((file) => {
                  if (file.size === 0) {
                    problems.push(`"${file.name}" is empty and was skipped.`);
                    return false;
                  }
                  if (file.size > MAX_IMAGE_BYTES) {
                    problems.push(`"${file.name}" is over 50 MB and was skipped.`);
                    return false;
                  }
                  return true;
                });
                if (problems.length) setError(problems.join(" "));
                setImageFiles((prev) => [
                  ...prev,
                  ...valid.map((file) => ({ file, url: URL.createObjectURL(file) })),
                ]);
              }}
            />
          </label>
          {imageFiles.length > 0 && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {imageFiles.map((item, idx) => (
                  <div key={idx} className="relative border border-[#E2E8F0] rounded-[10px] p-2 bg-[#F8FAFC]">
                    <img src={item.url} alt="" className="w-full h-28 object-contain rounded" />
                    <button
                      type="button"
                      onClick={() =>
                        setImageFiles((prev) => {
                          const removed = prev[idx];
                          if (removed) URL.revokeObjectURL(removed.url);
                          return prev.filter((_, i) => i !== idx);
                        })
                      }
                      className="mt-1.5 w-full text-[11px] font-semibold text-[#DC2626] hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={pageSize}
                  onChange={(e) => setPageSize(e.target.value as "a4" | "fit")}
                  className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs font-semibold"
                >
                  <option value="a4">A4 Page (Centered)</option>
                  <option value="fit">Fit to Image Size</option>
                </select>
                <button
                  type="button"
                  disabled={loading}
                  onClick={handlePngToPdf}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold"
                >
                  <Download className="w-4 h-4" /> Convert to PDF
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* PDF TO JPG / PNG */}
      {(mode === "pdf-to-jpg" || mode === "pdf-to-png") && renderedPages.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <label className="text-xs font-semibold text-[#475569]">Download Quality:</label>
              <select
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                className="px-2.5 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs"
              >
                <option value={1}>Standard (1x)</option>
                <option value={1.5}>High (1.5x)</option>
                <option value={2}>Print HD (2x)</option>
              </select>
            </div>
            <button
              type="button"
              disabled={loading}
              onClick={downloadAllImagesZip}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
            >
              <Download className="w-4 h-4" /> Download All ({renderedPages.length}) as ZIP
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {renderedPages.map((p) => (
              <div key={p.pageNum} className="border border-[#E2E8F0] rounded-[10px] p-2 bg-[#F8FAFC] space-y-2">
                <img src={p.dataUrl} alt={`Page ${p.pageNum}`} className="w-full h-40 object-contain bg-white rounded" />
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#475569]">Page {p.pageNum}</span>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => downloadSinglePageImage(p.pageNum)}
                    className="font-bold text-[#059669] hover:underline disabled:opacity-50"
                  >
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PDF PAGE EXTRACTOR */}
      {mode === "pdf-page-extractor" && renderedPages.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={rangeText}
              onChange={(e) => {
                setRangeText(e.target.value);
                const nums = new Set<number>();
                e.target.value.split(",").forEach((part) => {
                  const range = part.trim().match(/^(\d+)\s*-\s*(\d+)$/);
                  const single = part.trim().match(/^(\d+)$/);
                  if (range) {
                    const a = Number(range[1]);
                    const b = Number(range[2]);
                    for (let i = Math.min(a, b); i <= Math.max(a, b); i++) nums.add(i);
                  } else if (single) nums.add(Number(single[1]));
                });
                setRenderedPages((prev) => prev.map((p) => ({ ...p, selected: nums.has(p.pageNum) })));
              }}
              placeholder="e.g. 1, 3-5"
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs w-48"
            />
            <button
              type="button"
              disabled={loading}
              onClick={handleExtractPages}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
            >
              <Download className="w-4 h-4" /> Extract Selected Pages
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {renderedPages.map((p) => (
              <button
                key={p.pageNum}
                type="button"
                onClick={() => {
                  const next = renderedPages.map((x) =>
                    x.pageNum === p.pageNum ? { ...x, selected: !x.selected } : x
                  );
                  setRenderedPages(next);
                  // Keep the range box (the extraction source of truth) in
                  // sync, preserving any pages beyond the preview limit
                  // that were typed manually.
                  const beyondPreview = (() => {
                    try {
                      return parsePageRange(rangeText, pageCount)
                        .map((i) => i + 1)
                        .filter((n) => n > PREVIEW_PAGE_LIMIT);
                    } catch {
                      return [];
                    }
                  })();
                  const selected = [
                    ...next.filter((x) => x.selected).map((x) => x.pageNum),
                    ...beyondPreview,
                  ];
                  setRangeText(selected.length ? pageNumbersToRangeText(selected) : "");
                }}
                className={`border-2 rounded-[10px] p-2 text-left transition-all ${
                  p.selected ? "border-[#059669] bg-[#ECFDF5]" : "border-[#E2E8F0] bg-white opacity-60"
                }`}
              >
                <img src={p.dataUrl} alt="" className="w-full h-32 object-contain bg-white rounded" />
                <div className="mt-1.5 text-xs font-bold text-center">
                  Page {p.pageNum} {p.selected ? "✓" : ""}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* PDF PAGE ORGANIZER */}
      {mode === "pdf-page-organizer" && pdfBytes && renderedPages.length === 0 && !loading && (
        <p className="text-xs text-[#C62F2F] font-medium">
          All pages were deleted. Re-upload the PDF to start again.
        </p>
      )}
      {mode === "pdf-page-organizer" &&
        (renderedPages.length > 0 || pageCount > ORGANIZER_PAGE_LIMIT) && (
        <div className="space-y-4">
          <button
            type="button"
            disabled={loading}
            onClick={handleExportOrganized}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Export Organized PDF (
            {renderedPages.length + Math.max(0, pageCount - ORGANIZER_PAGE_LIMIT)} Pages)
          </button>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {renderedPages.map((p, idx) => (
              <div key={`${p.pageNum}-${idx}`} className="border border-[#E2E8F0] rounded-[10px] p-2.5 bg-[#F8FAFC] space-y-2">
                <img
                  src={p.dataUrl}
                  alt=""
                  style={{ transform: `rotate(${p.rotation}deg)` }}
                  className="w-full h-32 object-contain bg-white rounded transition-transform"
                />
                <div className="text-xs font-bold text-center">Orig. Page {p.pageNum}</div>
                <div className="flex items-center justify-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => {
                      const copy = [...renderedPages];
                      [copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
                      setRenderedPages(copy);
                    }}
                    className="p-1.5 rounded bg-white border border-[#E2E8F0] disabled:opacity-40"
                    title="Move Up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === renderedPages.length - 1}
                    onClick={() => {
                      const copy = [...renderedPages];
                      [copy[idx + 1], copy[idx]] = [copy[idx], copy[idx + 1]];
                      setRenderedPages(copy);
                    }}
                    className="p-1.5 rounded bg-white border border-[#E2E8F0] disabled:opacity-40"
                    title="Move Down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setRenderedPages((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, rotation: (x.rotation + 90) % 360 } : x))
                      )
                    }
                    className="p-1.5 rounded bg-white border border-[#E2E8F0]"
                    title="Rotate 90°"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setRenderedPages((prev) => prev.filter((_, i) => i !== idx))}
                    className="p-1.5 rounded bg-white border border-[#FECACA] text-[#DC2626]"
                    title="Delete Page"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PASSWORD PROTECTOR */}
      {mode === "pdf-password-protector" && pdfBytes && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
          <div className="sm:col-span-2 p-3 rounded-[10px] bg-[#FFFBEB] border border-[#FDE68A] text-xs text-[#92400E]">
            <strong>Please note:</strong> the password is real — the protected PDF will not open
            without it. But to apply it, each page is converted to an image first, so selectable
            text, links and fillable form fields are lost in the protected copy, and the file
            size may increase. Keep your original PDF safe.
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Open Password (Required)</label>
            <input
              type="password"
              value={userPassword}
              onChange={(e) => setUserPassword(e.target.value)}
              placeholder="Enter PDF password"
              className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Owner Password (Optional)</label>
            <input
              type="password"
              value={ownerPassword}
              onChange={(e) => setOwnerPassword(e.target.value)}
              placeholder="Admin password"
              className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
          </div>
          <label className="flex items-center gap-2 text-xs font-medium sm:col-span-2">
            <input type="checkbox" checked={allowPrint} onChange={(e) => setAllowPrint(e.target.checked)} />
            Allow printing after unlocking
          </label>
          <div className="sm:col-span-2">
            <button
              type="button"
              disabled={loading}
              onClick={handleProtectPdf}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
            >
              <Lock className="w-4 h-4" /> Protect &amp; Download PDF
            </button>
          </div>
        </div>
      )}

      {/* HEADER & FOOTER */}
      {mode === "pdf-header-footer" && pdfBytes && (
        <div className="space-y-4 max-w-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Header Text</label>
              <input
                type="text"
                value={headerText}
                onChange={(e) => setHeaderText(e.target.value)}
                className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Footer Text (supports {"{page}"}, {"{total}"})</label>
              <input
                type="text"
                value={footerText}
                onChange={(e) => setFooterText(e.target.value)}
                className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
              />
            </div>
          </div>
          <div className="max-w-[180px]">
            <label className="block text-xs font-semibold mb-1">Font Size (6-24)</label>
            <input
              type="number"
              min={6}
              max={24}
              value={hfFontSize}
              onChange={(e) => setHfFontSize(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
          </div>
          <p className="text-xs text-[#475569]">
            English / Latin characters only. Long text is shrunk to fit the page width.
          </p>
          <button
            type="button"
            disabled={loading}
            onClick={handleHeaderFooter}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Apply Header &amp; Footer
          </button>
        </div>
      )}

      {/* PDF TO TEXT */}
      {mode === "pdf-to-text" && extractedText && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(extractedText);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1500);
                } catch {
                  setError("Copy failed — your browser blocked clipboard access. Select the text and copy manually, or download the .TXT file.");
                }
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#0F172A] text-white text-xs font-bold"
            >
              <Copy className="w-3.5 h-3.5" /> {copied ? "Copied!" : "Copy Text"}
            </button>
            <button
              type="button"
              onClick={() =>
                downloadBlob(new Blob([extractedText], { type: "text/plain;charset=utf-8" }), "extracted-text.txt")
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
            >
              <Download className="w-3.5 h-3.5" /> Download .TXT
            </button>
          </div>
          <textarea
            value={extractedText}
            onChange={(e) => setExtractedText(e.target.value)}
            rows={14}
            className="w-full p-3.5 rounded-[12px] border border-[#CBD5E1] text-xs font-mono bg-[#F8FAFC]"
          />
        </div>
      )}

      {/* METADATA VIEWER / EDITOR */}
      {(mode === "pdf-metadata-viewer" || mode === "pdf-metadata-editor") && pdfBytes && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(["title", "author", "subject", "keywords", "creator", "producer"] as const).map((field) => (
              <div key={field}>
                <label className="block text-xs font-semibold capitalize mb-1">{field}</label>
                <input
                  type="text"
                  readOnly={mode === "pdf-metadata-viewer"}
                  value={meta[field]}
                  placeholder="(empty)"
                  onChange={(e) => setMeta({ ...meta, [field]: e.target.value })}
                  className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs bg-white"
                />
              </div>
            ))}
          </div>
          {pageDims.length > 0 && (
            <div className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#475569] max-h-32 overflow-y-auto">
              <strong>Page Dimensions:</strong> {pageDims.slice(0, 12).join(" • ")}
              {pageDims.length > 12 ? ` • …and ${pageDims.length - 12} more page(s)` : ""}
            </div>
          )}
          {mode === "pdf-metadata-editor" && (
            <button
              type="button"
              disabled={loading}
              onClick={handleSaveMetadata}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
            >
              <Download className="w-4 h-4" /> Save Metadata &amp; Download PDF
            </button>
          )}
        </div>
      )}

      {/* CROP TOOL */}
      {mode === "pdf-crop-tool" && pdfBytes && (
        <div className="space-y-4 max-w-lg">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              ["Top (mm)", cropTop, setCropTop],
              ["Bottom (mm)", cropBottom, setCropBottom],
              ["Left (mm)", cropLeft, setCropLeft],
              ["Right (mm)", cropRight, setCropRight],
            ].map(([label, val, setter]: any) => (
              <div key={label}>
                <label className="block text-xs font-semibold mb-1">{label}</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={val}
                  onChange={(e) => setter(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
                />
              </div>
            ))}
          </div>
          <p className="text-xs text-[#475569]">
            Cropping is applied to all pages and only hides the trimmed area — the content stays
            inside the file and can be recovered. Do not use cropping to hide sensitive
            information.
          </p>
          <button
            type="button"
            disabled={loading}
            onClick={handleCropPdf}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Crop All Pages &amp; Download
          </button>
        </div>
      )}

      {/* REPAIR TOOL */}
      {mode === "pdf-repair-tool" && pdfBytes && (
        <div className="space-y-3">
          <p className="text-xs text-[#475569] max-w-xl">
            Repair rebuilds the PDF structure by re-saving its pages into a fresh file. This can
            fix files that open with errors or fail to upload on government portals. It cannot
            recover badly corrupted files that no longer open at all, and it cannot repair
            password-protected PDFs. Bookmarks, fillable form fields and attachments are not
            carried into the repaired copy.
          </p>
          <button
            type="button"
            disabled={loading}
            onClick={handleRepairPdf}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
        >
            <Sparkles className="w-4 h-4" /> Rebuild &amp; Download Repaired PDF
          </button>
        </div>
      )}

      {/* SIGN & EDITOR */}
      {(mode === "pdf-sign-tool" || mode === "pdf-editor") && pdfBytes && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            {mode === "pdf-sign-tool" ? (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold">Draw Your Signature Below</label>
                  <button
                    type="button"
                    onClick={() => {
                      const c = signCanvasRef.current;
                      if (c) c.getContext("2d")?.clearRect(0, 0, c.width, c.height);
                    }}
                    className="text-xs text-[#DC2626] font-semibold hover:underline"
                  >
                    Clear Pad
                  </button>
                </div>
                <canvas
                  ref={signCanvasRef}
                  width={360}
                  height={130}
                  onPointerDown={startDraw}
                  onPointerMove={moveDraw}
                  onPointerUp={() => setIsDrawing(false)}
                  onPointerLeave={() => setIsDrawing(false)}
                  className="w-full border border-[#CBD5E1] rounded-[10px] bg-white cursor-crosshair touch-none"
                />
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Text / Stamp Content</label>
                  <input
                    type="text"
                    value={editorText}
                    onChange={(e) => setEditorText(e.target.value)}
                    className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Color</label>
                    <input
                      type="color"
                      value={editorColor}
                      onChange={(e) => setEditorColor(e.target.value)}
                      className="w-full h-9 rounded-[8px] border border-[#CBD5E1]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Font Size</label>
                    <input
                      type="number"
                      min={8}
                      max={72}
                      value={editorFontSize}
                      onChange={(e) => setEditorFontSize(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
                    />
                  </div>
                </div>
              </div>
            )}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Target Page</label>
                <input
                  type="number"
                  min={1}
                  max={pageCount}
                  value={signPage}
                  onChange={(e) => setSignPage(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">X Position (%)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={mode === "pdf-sign-tool" ? signX : editorX}
                  onChange={(e) =>
                    mode === "pdf-sign-tool" ? setSignX(Number(e.target.value)) : setEditorX(Number(e.target.value))
                  }
                  className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Y from Bottom (%)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={mode === "pdf-sign-tool" ? signY : editorY}
                  onChange={(e) =>
                    mode === "pdf-sign-tool" ? setSignY(Number(e.target.value)) : setEditorY(Number(e.target.value))
                  }
                  className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
                />
              </div>
            </div>
            <p className="text-xs text-[#475569]">
              {mode === "pdf-sign-tool"
                ? "This places a picture of your signature on the page. It is not a cryptographic digital signature (DSC) and does not certify the document."
                : "This stamps new text on top of the page. It cannot change or remove text that is already in the PDF. English / Latin characters only."}
            </p>
            <button
              type="button"
              disabled={loading}
              onClick={handleApplySignOrEdit}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
            >
              <PenTool className="w-4 h-4" /> Apply &amp; Download PDF
            </button>
          </div>
          {pdfBytes && !renderedPages[signPage - 1] && signPage >= 1 && signPage <= pageCount && (
            <div className="border border-[#E2E8F0] rounded-[12px] p-3 bg-[#F8FAFC] text-xs text-[#64748B]">
              Preview is not available for page {signPage} (only the first {PREVIEW_PAGE_LIMIT}{" "}
              pages are previewed), but applying will still work on that page.
            </div>
          )}
          {renderedPages[signPage - 1] && (
            <div className="border border-[#E2E8F0] rounded-[12px] p-3 bg-[#F8FAFC]">
              <p className="text-xs font-semibold text-[#64748B] mb-2">Preview (Page {signPage})</p>
              <img src={renderedPages[signPage - 1].dataUrl} alt="" className="w-full max-h-80 object-contain bg-white rounded" />
            </div>
          )}
        </div>
      )}

      {/* PRINT LAYOUT */}
      {mode === "pdf-print-layout" && pdfBytes && (
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={nup}
            onChange={(e) => setNup(Number(e.target.value) as 2 | 4)}
            className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs font-semibold"
          >
            <option value={2}>2 Pages per A4 Sheet (2-Up)</option>
            <option value={4}>4 Pages per A4 Sheet (4-Up)</option>
          </select>
          <button
            type="button"
            disabled={loading}
            onClick={handlePrintLayout}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Layers className="w-4 h-4" /> Generate Print Layout PDF
          </button>
        </div>
      )}

      {/* GRAYSCALE CONVERTER */}
      {mode === "pdf-grayscale-converter" && pdfBytes && (
        <div className="space-y-3">
          <p className="text-xs text-[#475569] max-w-xl">
            Converts colour pages to grayscale (shades of gray, not pure black-and-white) for
            cheaper printing. Pages become images, so selectable text and links are not
            preserved.
          </p>
          <button
            type="button"
            disabled={loading}
            onClick={handleGrayscalePdf}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold disabled:opacity-60"
          >
            <Download className="w-4 h-4" /> Convert to Grayscale PDF
          </button>
        </div>
      )}

      {/* PDF VIEWER */}
      {mode === "pdf-viewer" && pdfBytes && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#F8FAFC] p-2.5 rounded-[10px] border border-[#E2E8F0]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={viewerPage <= 1}
                onClick={() => renderViewerPage(viewerPage - 1, viewerZoom)}
                className="px-3 py-1.5 rounded bg-white border border-[#CBD5E1] text-xs font-bold disabled:opacity-40"
              >
                Prev
              </button>
              <span className="text-xs font-semibold">
                Page {viewerPage} of {pageCount}
              </span>
              <button
                type="button"
                disabled={viewerPage >= pageCount}
                onClick={() => renderViewerPage(viewerPage + 1, viewerZoom)}
                className="px-3 py-1.5 rounded bg-white border border-[#CBD5E1] text-xs font-bold disabled:opacity-40"
              >
                Next
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => renderViewerPage(viewerPage, Math.max(0.6, viewerZoom - 0.25))}
                className="p-1.5 rounded bg-white border border-[#CBD5E1]"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-semibold">{Math.round(viewerZoom * 100)}%</span>
              <button
                type="button"
                onClick={() => renderViewerPage(viewerPage, Math.min(2.5, viewerZoom + 0.25))}
                className="p-1.5 rounded bg-white border border-[#CBD5E1]"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>
          {renderedPages[0] && (
            <div className="border border-[#E2E8F0] rounded-[12px] p-4 bg-[#F1F5F9] overflow-auto max-h-[600px] flex justify-center">
              <img src={renderedPages[0].dataUrl} alt={`Page ${viewerPage}`} className="shadow-md bg-white" />
            </div>
          )}
        </div>
      )}

      {/* FORM FILLER */}
      {mode === "pdf-form-filler" && formFields.length > 0 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {formFields.map((f, idx) => (
              <div key={`${f.name}-${idx}`} className="p-3 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC]">
                <label className="block text-xs font-bold text-[#0F172A] mb-1">{f.name}</label>
                {f.type === "checkbox" ? (
                  <input
                    type="checkbox"
                    checked={!!f.checked}
                    onChange={(e) =>
                      setFormFields((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, checked: e.target.checked } : x))
                      )
                    }
                  />
                ) : f.type === "unsupported" ? (
                  <p className="text-[11px] text-[#64748B]">
                    This field type (button/signature) cannot be filled here and will be left as-is.
                  </p>
                ) : (f.type === "select" || f.type === "radio" || f.type === "optionlist") &&
                  f.options?.length ? (
                  <select
                    value={f.value}
                    onChange={(e) =>
                      setFormFields((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, value: e.target.value } : x))
                      )
                    }
                    className="w-full px-3 py-2 rounded-[8px] border border-[#CBD5E1] text-xs bg-white"
                  >
                    <option value="">Select...</option>
                    {f.options.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={f.value}
                    onChange={(e) =>
                      setFormFields((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, value: e.target.value } : x))
                      )
                    }
                    className="w-full px-3 py-2 rounded-[8px] border border-[#CBD5E1] text-xs bg-white"
                  />
                )}
              </div>
            ))}
          </div>
          <label className="flex items-center gap-2 text-xs font-medium">
            <input type="checkbox" checked={flattenForm} onChange={(e) => setFlattenForm(e.target.checked)} />
            Flatten form fields (make read-only after saving)
          </label>
          <p className="text-xs text-[#475569]">
            Works with interactive AcroForm fields only. Flat/scanned forms and XFA forms have no
            fillable fields — use the PDF Editor tool to stamp text on those.
          </p>
          <button
            type="button"
            disabled={loading}
            onClick={handleSaveFilledForm}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Download Filled PDF
          </button>
        </div>
      )}

      {/* COMPARE TOOL */}
      {mode === "pdf-compare-tool" && (
        <div className="space-y-4">
          <p className="text-xs text-[#475569]">
            Compares the extracted text of two PDFs side by side. Images, formatting, stamps and
            signatures are not compared, and scanned PDFs without a text layer will show no text.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="border-2 border-dashed border-[#CBD5E1] rounded-[12px] p-4 text-center cursor-pointer bg-[#F8FAFC]">
              <GitCompare className="w-5 h-5 text-[#059669] mx-auto mb-1" />
              <div className="text-xs font-bold">Upload Original PDF (A)</div>
              {comparePagesA > 0 && <div className="text-[11px] text-[#059669] mt-1">{comparePagesA} pages</div>}
              <input
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  e.target.value = "";
                  if (f) handleCompareUpload(f, "A");
                }}
              />
            </label>
            <label className="border-2 border-dashed border-[#CBD5E1] rounded-[12px] p-4 text-center cursor-pointer bg-[#F8FAFC]">
              <FileText className="w-5 h-5 text-[#2563EB] mx-auto mb-1" />
              <div className="text-xs font-bold">Upload Modified PDF (B)</div>
              {comparePagesB > 0 && <div className="text-[11px] text-[#2563EB] mt-1">{comparePagesB} pages</div>}
              <input
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  e.target.value = "";
                  if (f) handleCompareUpload(f, "B");
                }}
              />
            </label>
          </div>
          {comparePagesA > 0 && comparePagesB > 0 && (
            <div className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#334155]">
              {(() => {
                const strip = (t: string) => t.replace(/\[Page \d+\]/g, "").replace(/\s+/g, " ").trim();
                const a = strip(compareTextA);
                const b = strip(compareTextB);
                const words = (t: string) => (t ? t.split(" ").length : 0);
                if (!a && !b)
                  return "Neither PDF has extractable text (both look scanned/image-only), so no text comparison is possible.";
                if (a === b)
                  return `Extracted text is identical in both PDFs (${words(a)} words). Page counts: A = ${comparePagesA}, B = ${comparePagesB}. Images and formatting were not compared.`;
                return `Extracted text differs: A has ${words(a)} words (${comparePagesA} page(s)), B has ${words(b)} words (${comparePagesB} page(s)). Read both sides below to spot the changes.`;
              })()}
            </div>
          )}
          {(compareTextA || compareTextB) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <textarea
                readOnly
                rows={12}
                value={compareTextA}
                placeholder="PDF A text..."
                className="w-full p-3 rounded-[10px] border border-[#E2E8F0] text-xs font-mono bg-[#F8FAFC]"
              />
              <textarea
                readOnly
                rows={12}
                value={compareTextB}
                placeholder="PDF B text..."
                className="w-full p-3 rounded-[10px] border border-[#E2E8F0] text-xs font-mono bg-[#F8FAFC]"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
