"use client";

import { useState, useRef } from "react";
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
import { getPdfJs, renderPdfPageToCanvas, downloadBlob } from "@/lib/pdfjs";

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
    setLoading(true);
    try {
      const buf = await file.arrayBuffer();
      setPdfFile(file);
      setPdfBytes(buf);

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
        const doc = await pdfjs.getDocument({ data: new Uint8Array(buf.slice(0)) }).promise;
        setPageCount(doc.numPages);
        setViewerPage(1);
        const renderLimit = mode === "pdf-viewer" ? 1 : Math.min(doc.numPages, 40);
        const pages: RenderedPage[] = [];
        const renderScale =
          mode === "pdf-to-jpg" || mode === "pdf-to-png" ? scale : mode === "pdf-viewer" ? viewerZoom : 0.6;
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
        setStatus(`Loaded "${file.name}" (${doc.numPages} page${doc.numPages > 1 ? "s" : ""}).`);
      } else if (mode === "pdf-to-text") {
        const pdfjs = await getPdfJs();
        const doc = await pdfjs.getDocument({ data: new Uint8Array(buf.slice(0)) }).promise;
        setPageCount(doc.numPages);
        let fullText = "";
        for (let i = 1; i <= doc.numPages; i++) {
          const page = await doc.getPage(i);
          const content = await page.getTextContent();
          const strings = content.items.map((item: any) => ("str" in item ? item.str : ""));
          fullText += `--- Page ${i} ---\n${strings.join(" ")}\n\n`;
        }
        setExtractedText(fullText.trim());
        setStatus(`Extracted text from ${doc.numPages} pages.`);
      } else if (mode === "pdf-metadata-viewer" || mode === "pdf-metadata-editor") {
        const pdfDoc = await PDFDocument.load(buf.slice(0), { ignoreEncryption: true });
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
          const { width, height } = p.getSize();
          return `Page ${idx + 1}: ${(width * 0.352778).toFixed(1)} × ${(height * 0.352778).toFixed(1)} mm`;
        });
        setPageDims(dims);
        setStatus(`Read metadata for "${file.name}".`);
      } else if (mode === "pdf-form-filler") {
        const pdfDoc = await PDFDocument.load(buf.slice(0), { ignoreEncryption: true });
        setPageCount(pdfDoc.getPageCount());
        const form = pdfDoc.getForm();
        const fields = form.getFields();
        const parsed = fields.map((f) => {
          const name = f.getName();
          const ctor = f.constructor.name;
          if (ctor.includes("CheckBox")) {
            return { name, type: "checkbox", value: "", checked: (f as any).isChecked?.() ?? false };
          }
          if (ctor.includes("Dropdown") || ctor.includes("OptionList")) {
            return {
              name,
              type: "select",
              value: (f as any).getSelected?.()?.[0] || "",
              options: (f as any).getOptions?.() || [],
            };
          }
          return { name, type: "text", value: (f as any).getText?.() || "" };
        });
        setFormFields(parsed);
        setStatus(
          parsed.length > 0
            ? `Detected ${parsed.length} fillable form field(s).`
            : "No interactive AcroForm fields found in this PDF. You can still use the PDF Editor tool to add text."
        );
      } else {
        const pdfDoc = await PDFDocument.load(buf.slice(0), { ignoreEncryption: true });
        setPageCount(pdfDoc.getPageCount());
        setStatus(`Loaded "${file.name}" (${pdfDoc.getPageCount()} pages).`);
      }
    } catch (err: any) {
      setError(err?.message || "Failed to read PDF. Please ensure the file is not corrupted or password-locked.");
    } finally {
      setLoading(false);
    }
  };

  // Render single viewer page on demand
  const renderViewerPage = async (pageNum: number, zoom: number) => {
    if (!pdfBytes) return;
    setLoading(true);
    try {
      const pdfjs = await getPdfJs();
      const doc = await pdfjs.getDocument({ data: new Uint8Array(pdfBytes.slice(0)) }).promise;
      const clamped = Math.max(1, Math.min(pageNum, doc.numPages));
      const canvas = await renderPdfPageToCanvas(doc, clamped, zoom);
      setViewerPage(clamped);
      setViewerZoom(zoom);
      setRenderedPages([{ pageNum: clamped, dataUrl: canvas.toDataURL("image/png"), selected: true, rotation: 0 }]);
    } catch (e: any) {
      setError(e?.message || "Could not render page.");
    } finally {
      setLoading(false);
    }
  };

  // Download all rendered images as ZIP
  const downloadAllImagesZip = async () => {
    if (!renderedPages.length) return;
    setLoading(true);
    try {
      const zip = new JSZip();
      const ext = mode === "pdf-to-png" ? "png" : "jpg";
      renderedPages.forEach((p) => {
        const base64 = p.dataUrl.split(",")[1];
        zip.file(`page-${p.pageNum}.${ext}`, base64, { base64: true });
      });
      const blob = await zip.generateAsync({ type: "blob" });
      downloadBlob(blob, `${pdfFile?.name.replace(/\.pdf$/i, "") || "pages"}-${ext}.zip`);
      setStatus(`Downloaded ${renderedPages.length} ${ext.toUpperCase()} images as ZIP.`);
    } catch {
      setError("Failed to create ZIP archive.");
    } finally {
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
        const bytes = await item.file.arrayBuffer();
        const isPng = item.file.type === "image/png" || item.file.name.toLowerCase().endsWith(".png");
        const img = isPng ? await pdfDoc.embedPng(bytes) : await pdfDoc.embedJpg(bytes);
        if (pageSize === "fit") {
          const page = pdfDoc.addPage([img.width, img.height]);
          page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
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
      setStatus("Created PDF from images successfully!");
    } catch (e: any) {
      setError(e?.message || "Failed to convert images to PDF.");
    } finally {
      setLoading(false);
    }
  };

  // Extract selected pages
  const handleExtractPages = async () => {
    if (!pdfBytes) return;
    setLoading(true);
    resetMessages();
    try {
      const src = await PDFDocument.load(pdfBytes.slice(0), { ignoreEncryption: true });
      const total = src.getPageCount();
      const selectedIndices = renderedPages
        .filter((p) => p.selected)
        .map((p) => p.pageNum - 1)
        .filter((i) => i >= 0 && i < total);

      if (!selectedIndices.length) {
        setError("Select at least one page to extract.");
        setLoading(false);
        return;
      }
      const outDoc = await PDFDocument.create();
      const copied = await outDoc.copyPages(src, selectedIndices);
      copied.forEach((p) => outDoc.addPage(p));
      const out = await outDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), "extracted-pages.pdf");
      setStatus(`Extracted ${selectedIndices.length} page(s) into a new PDF.`);
    } catch (e: any) {
      setError(e?.message || "Failed to extract pages.");
    } finally {
      setLoading(false);
    }
  };

  // Export organized pages
  const handleExportOrganized = async () => {
    if (!pdfBytes || !renderedPages.length) return;
    setLoading(true);
    resetMessages();
    try {
      const src = await PDFDocument.load(pdfBytes.slice(0), { ignoreEncryption: true });
      const outDoc = await PDFDocument.create();
      for (const item of renderedPages) {
        const [p] = await outDoc.copyPages(src, [item.pageNum - 1]);
        if (item.rotation !== 0) {
          const cur = p.getRotation().angle;
          p.setRotation(degrees((cur + item.rotation) % 360));
        }
        outDoc.addPage(p);
      }
      const out = await outDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), "organized.pdf");
      setStatus(`Exported organized PDF (${renderedPages.length} pages).`);
    } catch (e: any) {
      setError(e?.message || "Failed to export organized PDF.");
    } finally {
      setLoading(false);
    }
  };

  // Password protect PDF via jsPDF
  const handleProtectPdf = async () => {
    if (!pdfBytes) return;
    if (!userPassword.trim()) {
      setError("Please enter a password to lock the PDF.");
      return;
    }
    setLoading(true);
    resetMessages();
    try {
      const { jsPDF } = await import("jspdf");
      const pdfjs = await getPdfJs();
      const doc = await pdfjs.getDocument({ data: new Uint8Array(pdfBytes.slice(0)) }).promise;
      const firstCanvas = await renderPdfPageToCanvas(doc, 1, 1.8);
      const orientation = firstCanvas.width > firstCanvas.height ? "l" : "p";
      const outPdf = new jsPDF({
        orientation,
        unit: "pt",
        format: [firstCanvas.width * 0.75, firstCanvas.height * 0.75],
        encryption: {
          userPassword: userPassword.trim(),
          ownerPassword: ownerPassword.trim() || userPassword.trim(),
          userPermissions: allowPrint ? ["print"] : [],
        },
      });
      for (let i = 1; i <= doc.numPages; i++) {
        const canvas = i === 1 ? firstCanvas : await renderPdfPageToCanvas(doc, i, 1.8);
        const w = canvas.width * 0.75;
        const h = canvas.height * 0.75;
        if (i > 1) outPdf.addPage([w, h], w > h ? "l" : "p");
        outPdf.addImage(canvas.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, w, h);
      }
      outPdf.save(`protected-${pdfFile?.name || "document.pdf"}`);
      setStatus("Password-protected PDF created and downloaded!");
    } catch (e: any) {
      setError(e?.message || "Failed to protect PDF.");
    } finally {
      setLoading(false);
    }
  };

  // Header & Footer
  const handleHeaderFooter = async () => {
    if (!pdfBytes) return;
    setLoading(true);
    resetMessages();
    try {
      const pdfDoc = await PDFDocument.load(pdfBytes.slice(0), { ignoreEncryption: true });
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const pages = pdfDoc.getPages();
      const total = pages.length;
      pages.forEach((p, idx) => {
        const { width, height } = p.getSize();
        const hText = headerText.replace(/\{page\}/g, String(idx + 1)).replace(/\{total\}/g, String(total));
        const fText = footerText.replace(/\{page\}/g, String(idx + 1)).replace(/\{total\}/g, String(total));
        if (hText.trim()) {
          p.drawText(hText, { x: 36, y: height - 28, size: hfFontSize, font, color: rgb(0.25, 0.25, 0.25) });
        }
        if (fText.trim()) {
          p.drawText(fText, { x: 36, y: 18, size: hfFontSize, font, color: rgb(0.25, 0.25, 0.25) });
        }
      });
      const out = await pdfDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), "header-footer.pdf");
      setStatus("Added header & footer to all pages!");
    } catch (e: any) {
      setError(e?.message || "Failed to add header & footer.");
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
      const pdfDoc = await PDFDocument.load(pdfBytes.slice(0), { ignoreEncryption: true });
      pdfDoc.setTitle(meta.title);
      pdfDoc.setAuthor(meta.author);
      pdfDoc.setSubject(meta.subject);
      pdfDoc.setKeywords(meta.keywords.split(",").map((k) => k.trim()).filter(Boolean));
      pdfDoc.setCreator(meta.creator);
      pdfDoc.setProducer(meta.producer);
      const out = await pdfDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), "updated-metadata.pdf");
      setStatus("Updated PDF metadata and downloaded!");
    } catch (e: any) {
      setError(e?.message || "Failed to update metadata.");
    } finally {
      setLoading(false);
    }
  };

  // Crop PDF
  const handleCropPdf = async () => {
    if (!pdfBytes) return;
    setLoading(true);
    resetMessages();
    try {
      const pdfDoc = await PDFDocument.load(pdfBytes.slice(0), { ignoreEncryption: true });
      const mmToPt = 2.83465;
      pdfDoc.getPages().forEach((p) => {
        const { width, height } = p.getSize();
        const l = cropLeft * mmToPt;
        const b = cropBottom * mmToPt;
        const r = cropRight * mmToPt;
        const t = cropTop * mmToPt;
        const newW = Math.max(50, width - l - r);
        const newH = Math.max(50, height - t - b);
        p.setCropBox(l, b, newW, newH);
      });
      const out = await pdfDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), "cropped.pdf");
      setStatus("Cropped all PDF pages successfully!");
    } catch (e: any) {
      setError(e?.message || "Failed to crop PDF.");
    } finally {
      setLoading(false);
    }
  };

  // Repair PDF
  const handleRepairPdf = async () => {
    if (!pdfBytes) return;
    setLoading(true);
    resetMessages();
    try {
      const src = await PDFDocument.load(pdfBytes.slice(0), {
        ignoreEncryption: true,
        updateMetadata: false,
      });
      const rebuilt = await PDFDocument.create();
      const copied = await rebuilt.copyPages(src, src.getPageIndices());
      copied.forEach((p) => rebuilt.addPage(p));
      const out = await rebuilt.save({ useObjectStreams: false });
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), `repaired-${pdfFile?.name || "doc.pdf"}`);
      setStatus(`Rebuilt cross-reference table & recovered ${copied.length} pages!`);
    } catch (e: any) {
      setError(e?.message || "PDF structure is too severely damaged to repair in-browser.");
    } finally {
      setLoading(false);
    }
  };

  // Sign / Edit PDF
  const handleApplySignOrEdit = async () => {
    if (!pdfBytes) return;
    setLoading(true);
    resetMessages();
    try {
      const pdfDoc = await PDFDocument.load(pdfBytes.slice(0), { ignoreEncryption: true });
      const pages = pdfDoc.getPages();
      const targetIdx = Math.max(0, Math.min(signPage - 1, pages.length - 1));
      const page = pages[targetIdx];
      const { width, height } = page.getSize();

      if (mode === "pdf-sign-tool" && signCanvasRef.current) {
        const pngData = signCanvasRef.current.toDataURL("image/png");
        const img = await pdfDoc.embedPng(pngData);
        const aspect = img.height / img.width;
        const drawW = signWidth;
        const drawH = drawW * aspect;
        page.drawImage(img, {
          x: (signX / 100) * (width - drawW),
          y: (signY / 100) * (height - drawH),
          width: drawW,
          height: drawH,
        });
      } else {
        const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
        const hex = editorColor.replace("#", "");
        const r = parseInt(hex.slice(0, 2), 16) / 255;
        const g = parseInt(hex.slice(2, 4), 16) / 255;
        const b = parseInt(hex.slice(4, 6), 16) / 255;
        page.drawText(editorText, {
          x: (editorX / 100) * (width - 80),
          y: (editorY / 100) * (height - 30),
          size: editorFontSize,
          font,
          color: rgb(r, g, b),
        });
      }

      const out = await pdfDoc.save();
      downloadBlob(
        new Blob([new Uint8Array(out)], { type: "application/pdf" }),
        mode === "pdf-sign-tool" ? "signed-document.pdf" : "edited-document.pdf"
      );
      setStatus("Saved and downloaded updated PDF!");
    } catch (e: any) {
      setError(e?.message || "Failed to update PDF.");
    } finally {
      setLoading(false);
    }
  };

  // Grayscale PDF
  const handleGrayscalePdf = async () => {
    if (!pdfBytes) return;
    setLoading(true);
    resetMessages();
    try {
      const pdfjs = await getPdfJs();
      const doc = await pdfjs.getDocument({ data: new Uint8Array(pdfBytes.slice(0)) }).promise;
      const outDoc = await PDFDocument.create();
      for (let i = 1; i <= doc.numPages; i++) {
        const canvas = await renderPdfPageToCanvas(doc, i, 1.5);
        const ctx = canvas.getContext("2d")!;
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = imgData.data;
        for (let k = 0; k < d.length; k += 4) {
          const lum = 0.299 * d[k] + 0.587 * d[k + 1] + 0.114 * d[k + 2];
          d[k] = d[k + 1] = d[k + 2] = lum;
        }
        ctx.putImageData(imgData, 0, 0);
        const jpgUrl = canvas.toDataURL("image/jpeg", 0.9);
        const jpgBytes = await fetch(jpgUrl).then((r) => r.arrayBuffer());
        const embedded = await outDoc.embedJpg(jpgBytes);
        const p = outDoc.addPage([canvas.width * 0.75, canvas.height * 0.75]);
        p.drawImage(embedded, { x: 0, y: 0, width: canvas.width * 0.75, height: canvas.height * 0.75 });
      }
      const out = await outDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), "grayscale.pdf");
      setStatus(`Converted ${doc.numPages} pages to Grayscale B/W PDF!`);
    } catch (e: any) {
      setError(e?.message || "Failed to convert PDF to grayscale.");
    } finally {
      setLoading(false);
    }
  };

  // N-up Print Layout
  const handlePrintLayout = async () => {
    if (!pdfBytes) return;
    setLoading(true);
    resetMessages();
    try {
      const src = await PDFDocument.load(pdfBytes.slice(0), { ignoreEncryption: true });
      const outDoc = await PDFDocument.create();
      const indices = src.getPageIndices();
      const cols = nup === 2 ? 1 : 2;
      const rows = 2;
      const a4W = 595.28;
      const a4H = 841.89;
      const cellW = a4W / cols;
      const cellH = a4H / rows;

      for (let i = 0; i < indices.length; i += nup) {
        const sheet = outDoc.addPage([a4W, a4H]);
        const slice = indices.slice(i, i + nup);
        const embeddedPages = await outDoc.embedPages(slice.map((idx) => src.getPage(idx)));
        embeddedPages.forEach((ep, slot) => {
          const col = slot % cols;
          const row = Math.floor(slot / cols);
          const pad = 12;
          const scaleFactor = Math.min((cellW - pad * 2) / ep.width, (cellH - pad * 2) / ep.height);
          const w = ep.width * scaleFactor;
          const h = ep.height * scaleFactor;
          const x = col * cellW + (cellW - w) / 2;
          const y = a4H - (row + 1) * cellH + (cellH - h) / 2;
          sheet.drawPage(ep, { x, y, width: w, height: h });
        });
      }
      const out = await outDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), `print-${nup}up.pdf`);
      setStatus(`Created ${nup}-up A4 print layout PDF!`);
    } catch (e: any) {
      setError(e?.message || "Failed to build print layout.");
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
      const pdfDoc = await PDFDocument.load(pdfBytes.slice(0), { ignoreEncryption: true });
      const form = pdfDoc.getForm();
      for (const f of formFields) {
        try {
          if (f.type === "checkbox") {
            const cb = form.getCheckBox(f.name);
            if (f.checked) cb.check();
            else cb.uncheck();
          } else if (f.type === "select") {
            const dd = form.getDropdown(f.name);
            if (f.value) dd.select(f.value);
          } else {
            const tf = form.getTextField(f.name);
            tf.setText(f.value);
          }
        } catch {
          // skip unsupported field
        }
      }
      if (flattenForm) form.flatten();
      const out = await pdfDoc.save();
      downloadBlob(new Blob([new Uint8Array(out)], { type: "application/pdf" }), "filled-form.pdf");
      setStatus("Saved filled PDF form!");
    } catch (e: any) {
      setError(e?.message || "Failed to save form.");
    } finally {
      setLoading(false);
    }
  };

  // Compare two PDFs
  const handleCompareUpload = async (file: File, side: "A" | "B") => {
    setLoading(true);
    resetMessages();
    try {
      const buf = await file.arrayBuffer();
      const pdfjs = await getPdfJs();
      const doc = await pdfjs.getDocument({ data: new Uint8Array(buf) }).promise;
      let txt = "";
      for (let i = 1; i <= doc.numPages; i++) {
        const p = await doc.getPage(i);
        const content = await p.getTextContent();
        txt += `[Page ${i}] ` + content.items.map((it: any) => ("str" in it ? it.str : "")).join(" ") + "\n";
      }
      if (side === "A") {
        setCompareTextA(txt.trim());
        setComparePagesA(doc.numPages);
      } else {
        setCompareTextB(txt.trim());
        setComparePagesB(doc.numPages);
      }
    } catch {
      setError(`Could not read PDF ${side}.`);
    } finally {
      setLoading(false);
    }
  };

  // Canvas drawing handlers for Sign Tool
  const startDraw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = signCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.strokeStyle = "#0F172A";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    setIsDrawing(true);
  };
  const moveDraw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !signCanvasRef.current) return;
    const ctx = signCanvasRef.current.getContext("2d")!;
    const rect = signCanvasRef.current.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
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
            <span className="text-sm font-bold text-[#0F172A]">Select PNG / JPG Images</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              className="hidden"
              onChange={(e) => {
                const files = Array.from(e.target.files || []);
                setImageFiles((prev) => [
                  ...prev,
                  ...files.map((file) => ({ file, url: URL.createObjectURL(file) })),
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
                      onClick={() => setImageFiles((prev) => prev.filter((_, i) => i !== idx))}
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
              <label className="text-xs font-semibold text-[#475569]">Quality Scale:</label>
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
                  <a
                    href={p.dataUrl}
                    download={`page-${p.pageNum}.${mode === "pdf-to-png" ? "png" : "jpg"}`}
                    className="font-bold text-[#059669] hover:underline"
                  >
                    Download
                  </a>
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
                  const [a, b] = part.trim().split("-").map(Number);
                  if (a && b) {
                    for (let i = Math.min(a, b); i <= Math.max(a, b); i++) nums.add(i);
                  } else if (a) nums.add(a);
                });
                setRenderedPages((prev) => prev.map((p) => ({ ...p, selected: nums.has(p.pageNum) })));
              }}
              placeholder="e.g. 1, 3-5"
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs w-48"
            />
            <button
              type="button"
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
                onClick={() =>
                  setRenderedPages((prev) =>
                    prev.map((x) => (x.pageNum === p.pageNum ? { ...x, selected: !x.selected } : x))
                  )
                }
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
      {mode === "pdf-page-organizer" && renderedPages.length > 0 && (
        <div className="space-y-4">
          <button
            type="button"
            onClick={handleExportOrganized}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Export Organized PDF ({renderedPages.length} Pages)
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
          <button
            type="button"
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
              onClick={() => {
                navigator.clipboard.writeText(extractedText);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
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
                  onChange={(e) => setMeta({ ...meta, [field]: e.target.value })}
                  className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs bg-white"
                />
              </div>
            ))}
          </div>
          {pageDims.length > 0 && (
            <div className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#475569] max-h-32 overflow-y-auto">
              <strong>Page Dimensions:</strong> {pageDims.slice(0, 12).join(" • ")}
            </div>
          )}
          {mode === "pdf-metadata-editor" && (
            <button
              type="button"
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
          <button
            type="button"
            onClick={handleCropPdf}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Crop All Pages &amp; Download
          </button>
        </div>
      )}

      {/* REPAIR TOOL */}
      {mode === "pdf-repair-tool" && pdfBytes && (
        <button
          type="button"
          onClick={handleRepairPdf}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
        >
          <Sparkles className="w-4 h-4" /> Rebuild &amp; Download Repaired PDF
        </button>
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
                  onMouseDown={startDraw}
                  onMouseMove={moveDraw}
                  onMouseUp={() => setIsDrawing(false)}
                  onMouseLeave={() => setIsDrawing(false)}
                  className="w-full border border-[#CBD5E1] rounded-[10px] bg-white cursor-crosshair"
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
                <label className="block text-xs font-semibold mb-1">Y Position (%)</label>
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
            <button
              type="button"
              onClick={handleApplySignOrEdit}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
            >
              <PenTool className="w-4 h-4" /> Apply &amp; Download PDF
            </button>
          </div>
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
            onClick={handlePrintLayout}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Layers className="w-4 h-4" /> Generate Print Layout PDF
          </button>
        </div>
      )}

      {/* GRAYSCALE CONVERTER */}
      {mode === "pdf-grayscale-converter" && pdfBytes && (
        <button
          type="button"
          onClick={handleGrayscalePdf}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
        >
          <Download className="w-4 h-4" /> Convert to Black &amp; White PDF
        </button>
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
              <div key={f.name} className="p-3 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC]">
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
                ) : f.type === "select" && f.options?.length ? (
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
          <button
            type="button"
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="border-2 border-dashed border-[#CBD5E1] rounded-[12px] p-4 text-center cursor-pointer bg-[#F8FAFC]">
              <GitCompare className="w-5 h-5 text-[#059669] mx-auto mb-1" />
              <div className="text-xs font-bold">Upload Original PDF (A)</div>
              {comparePagesA > 0 && <div className="text-[11px] text-[#059669] mt-1">{comparePagesA} pages</div>}
              <input
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleCompareUpload(e.target.files[0], "A")}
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
                onChange={(e) => e.target.files?.[0] && handleCompareUpload(e.target.files[0], "B")}
              />
            </label>
          </div>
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
