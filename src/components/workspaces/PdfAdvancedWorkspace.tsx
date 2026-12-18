"use client";

import { useEffect, useRef, useState } from "react";
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";
import { Download, Upload } from "lucide-react";
import { friendlyPdfError, getPdfJs, isPdfBytes, renderPdfPageToCanvas } from "@/lib/pdfjs";

const MAX_FILE_BYTES = 100 * 1024 * 1024;

function formatKb(bytes: number): string {
  return bytes >= 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(2)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function PdfAdvancedWorkspace({
  mode,
  title,
}: {
  mode: "pdf-compress" | "pdf-split-rotate" | "pdf-unlock" | "pdf-watermark";
  title: string;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [pageRange, setPageRange] = useState("1");
  const [rotateDeg, setRotateDeg] = useState<number>(0);
  const [stampText, setStampText] = useState("Cyber Cafe Tools • Verified Copy");
  const [unlockPassword, setUnlockPassword] = useState("");
  const [compressMode, setCompressMode] = useState<"basic" | "strong">("basic");
  const [busy, setBusy] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const downloadUrlRef = useRef<string | null>(null);

  const replaceDownloadUrl = (url: string | null) => {
    if (downloadUrlRef.current) URL.revokeObjectURL(downloadUrlRef.current);
    downloadUrlRef.current = url;
    setDownloadUrl(url);
  };

  useEffect(
    () => () => {
      if (downloadUrlRef.current) URL.revokeObjectURL(downloadUrlRef.current);
    },
    []
  );

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    e.target.value = ""; // allow re-selecting the same file later
    replaceDownloadUrl(null);
    setError(null);
    if (!f) {
      setFile(null);
      setInfoMsg(null);
      return;
    }
    if (f.size === 0) {
      setFile(null);
      setInfoMsg(null);
      setError(`"${f.name}" is empty (0 bytes). Please select a valid PDF.`);
      return;
    }
    if (f.size > MAX_FILE_BYTES) {
      setFile(null);
      setInfoMsg(null);
      setError(
        `"${f.name}" is ${formatKb(f.size)} — files over 100 MB are not supported in the browser.`
      );
      return;
    }
    if (!/\.pdf$/i.test(f.name) && f.type !== "application/pdf") {
      setFile(null);
      setInfoMsg(null);
      setError(`"${f.name}" is not a PDF file. Please select a PDF.`);
      return;
    }
    setFile(f);
    setInfoMsg(`Loaded: ${f.name} (${formatKb(f.size)})`);
  };

  /**
   * Strict page-range parser. The old version silently fell back to ALL
   * pages on any invalid input, so a typo produced the whole document
   * instead of an error.
   */
  const parsePages = (total: number, expr: string): number[] => {
    const trimmed = expr.trim();
    if (!trimmed) {
      throw new Error(`Enter the pages to keep, e.g. "1-3, 5". This PDF has ${total} page(s).`);
    }
    const indices: number[] = [];
    const seen = new Set<number>();
    for (const part of trimmed.split(",")) {
      const p = part.trim();
      if (!p) continue;
      const rangeMatch = p.match(/^(\d+)\s*-\s*(\d+)$/);
      const singleMatch = p.match(/^(\d+)$/);
      if (rangeMatch) {
        const a = Number(rangeMatch[1]);
        const b = Number(rangeMatch[2]);
        if (a > b) {
          throw new Error(`Page range "${p}" is reversed. Write it as "${b}-${a}".`);
        }
        if (a < 1 || b > total) {
          throw new Error(
            `Page range "${p}" is outside this PDF, which has ${total} page(s).`
          );
        }
        for (let i = a; i <= b; i++) {
          if (!seen.has(i - 1)) {
            seen.add(i - 1);
            indices.push(i - 1);
          }
        }
      } else if (singleMatch) {
        const n = Number(singleMatch[1]);
        if (n < 1 || n > total) {
          throw new Error(`Page ${n} does not exist — this PDF has ${total} page(s).`);
        }
        if (!seen.has(n - 1)) {
          seen.add(n - 1);
          indices.push(n - 1);
        }
      } else {
        throw new Error(
          `"${p}" is not a valid page or range. Use numbers and ranges like "1-3, 5".`
        );
      }
    }
    if (indices.length === 0) {
      throw new Error(`Enter the pages to keep, e.g. "1-3, 5". This PDF has ${total} page(s).`);
    }
    return indices;
  };

  const loadSource = async (bytes: ArrayBuffer) => {
    if (!isPdfBytes(bytes)) {
      throw new Error("This file is not a valid PDF. Please select a real PDF file.");
    }
    try {
      return await PDFDocument.load(bytes.slice(0), { ignoreEncryption: true });
    } catch (err) {
      throw new Error(
        friendlyPdfError(
          err,
          "Could not read this PDF — it may be corrupted. Try the PDF Repair tool, or use a fresh copy."
        )
      );
    }
  };

  const assertNotEncrypted = (doc: PDFDocument) => {
    if (doc.isEncrypted) {
      throw new Error(
        "This PDF is password-protected / encrypted, so it cannot be edited directly. Unlock it first with the PDF Unlock tool (you need its password), then try again."
      );
    }
  };

  /**
   * Render every page to a JPEG and build a new PDF from the images.
   * Used for unlock (pdf-lib cannot decrypt) and strong compression.
   * Selectable text, links and form fields do not survive this — the UI
   * says so before the user runs it.
   */
  const rasterizePdf = async (
    bytes: ArrayBuffer,
    opts: { password?: string; scale: number; jpegQuality: number }
  ): Promise<Uint8Array> => {
    const pdfjs = await getPdfJs();
    const loadingTask = pdfjs.getDocument({
      data: new Uint8Array(bytes.slice(0)),
      password: opts.password || undefined,
    });
    let doc;
    try {
      doc = await loadingTask.promise;
    } catch (err) {
      throw new Error(friendlyPdfError(err, "Could not open this PDF."));
    }
    try {
      const outDoc = await PDFDocument.create();
      for (let i = 1; i <= doc.numPages; i++) {
        const canvas = await renderPdfPageToCanvas(doc, i, opts.scale);
        const jpgBlob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, "image/jpeg", opts.jpegQuality)
        );
        if (!jpgBlob) throw new Error(`Could not render page ${i}.`);
        const embedded = await outDoc.embedJpg(await jpgBlob.arrayBuffer());
        // Canvas pixels are page-points × scale; divide back so the output
        // page has the same physical size as the original.
        const w = canvas.width / opts.scale;
        const h = canvas.height / opts.scale;
        const page = outDoc.addPage([w, h]);
        page.drawImage(embedded, { x: 0, y: 0, width: w, height: h });
      }
      return outDoc.save({ useObjectStreams: true });
    } finally {
      await loadingTask.destroy().catch(() => undefined);
    }
  };

  const processPdf = async () => {
    if (!file) return;
    setBusy(true);
    setError(null);
    replaceDownloadUrl(null);
    try {
      const bytes = await file.arrayBuffer();
      const src = await loadSource(bytes);
      const total = src.getPageCount();
      let outBytes: Uint8Array;
      let outPages = total;
      let note = "";

      if (mode === "pdf-unlock") {
        if (!src.isEncrypted) {
          outBytes = await src.save({ useObjectStreams: true });
          note = "This PDF was not password-protected. A clean copy is ready to download.";
        } else {
          // Real unlock: open with the user's password and rebuild an
          // unencrypted PDF from rendered pages. (pdf-lib's
          // ignoreEncryption re-save does NOT decrypt — it produced a file
          // that stayed locked and rejected the original password.)
          try {
            outBytes = await rasterizePdf(bytes, {
              password: unlockPassword || undefined,
              scale: 2,
              jpegQuality: 0.9,
            });
          } catch (err) {
            if (err instanceof Error && /password-protected/.test(err.message)) {
              throw new Error(
                "This PDF needs a password to open. Enter its correct password above and try again — this tool cannot bypass an unknown password."
              );
            }
            throw err;
          }
          note =
            "Unlocked PDF ready — it opens without a password. Pages were converted to images, so selectable text, links and form fields are not preserved.";
        }
      } else if (mode === "pdf-compress") {
        assertNotEncrypted(src);
        if (compressMode === "strong") {
          outBytes = await rasterizePdf(bytes, { scale: 1.5, jpegQuality: 0.72 });
        } else {
          outBytes = await src.save({ useObjectStreams: true });
        }
        const before = file.size;
        const after = outBytes.length;
        if (after < before) {
          const pct = Math.round((1 - after / before) * 100);
          note = `Compressed: ${formatKb(before)} → ${formatKb(after)} (${pct}% smaller).`;
        } else {
          note = `Result: ${formatKb(before)} → ${formatKb(after)}. This PDF did not get smaller${
            compressMode === "basic"
              ? " with basic compression — try Strong compression for scanned/image PDFs."
              : " even with strong compression (it is probably already optimized or mostly text)."
          } You can still download the result.`;
        }
      } else if (mode === "pdf-split-rotate") {
        assertNotEncrypted(src);
        const keep = parsePages(total, pageRange);
        const outDoc = await PDFDocument.create();
        const copied = await outDoc.copyPages(src, keep);
        copied.forEach((p) => {
          if (rotateDeg !== 0) {
            p.setRotation(degrees(((p.getRotation().angle + rotateDeg) % 360 + 360) % 360));
          }
          outDoc.addPage(p);
        });
        outBytes = await outDoc.save({ useObjectStreams: true });
        outPages = outDoc.getPageCount();
        note = `Ready: ${outPages} page(s) kept from ${total} • Output size: ${formatKb(outBytes.length)}`;
      } else {
        // pdf-watermark: footer stamp on every page
        assertNotEncrypted(src);
        const font = await src.embedFont(StandardFonts.HelveticaBold);
        const stamp = stampText.trim();
        src.getPages().forEach((page, idx) => {
          const crop = page.getCropBox();
          const text = stamp ? `${stamp}  |  Page ${idx + 1} of ${total}` : `Page ${idx + 1} of ${total}`;
          // Shrink the font so long stamps fit the page instead of running off it.
          let size = 9;
          const maxWidth = crop.width - 48;
          const widthAt = (s: number) => font.widthOfTextAtSize(text, s);
          while (size > 5 && widthAt(size) > maxWidth) size -= 0.5;
          let shown = text;
          while (shown.length > 1 && font.widthOfTextAtSize(shown, size) > maxWidth) {
            shown = shown.slice(0, -1);
          }
          if (shown !== text) shown = `${shown.slice(0, -1)}…`;
          page.drawText(shown, {
            x: crop.x + 24,
            y: crop.y + 18,
            size,
            font,
            color: rgb(0.25, 0.35, 0.35),
          });
        });
        outBytes = await src.save({ useObjectStreams: true });
        note = `Footer stamp added to ${total} page(s) • Output size: ${formatKb(outBytes.length)}`;
      }

      const blob = new Blob([new Uint8Array(outBytes)], { type: "application/pdf" });
      replaceDownloadUrl(URL.createObjectURL(blob));
      setInfoMsg(note || `Ready! ${outPages} page(s) • Output size: ${formatKb(outBytes.length)}`);
    } catch (err) {
      setError(
        err instanceof Error
          ? friendlyPdfError(err, err.message)
          : "Could not process this PDF. It may be corrupted or password-protected."
      );
    } finally {
      setBusy(false);
    }
  };

  const buttonLabel =
    mode === "pdf-compress"
      ? "Compress PDF"
      : mode === "pdf-unlock"
        ? "Unlock PDF"
        : mode === "pdf-split-rotate"
          ? "Split / Rotate PDF"
          : "Add Footer Stamp";

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-6 max-w-2xl mx-auto space-y-5">
      <h2 className="text-base font-bold text-[#0F172A]">{title}</h2>

      <label className="block border-2 border-dashed border-[#CBD5E1] hover:border-[#10B981] rounded-[12px] p-7 text-center cursor-pointer">
        <Upload className="w-7 h-7 text-[#059669] mx-auto mb-2" />
        <span className="text-sm font-bold text-[#0F172A] block">Upload PDF Document</span>
        <span className="text-xs text-[#64748B]">100% private — processed locally in your browser</span>
        <input type="file" accept="application/pdf,.pdf" onChange={onFile} className="hidden" />
      </label>

      {mode === "pdf-compress" && (
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-[#0F172A]">
            Compression Type
          </label>
          <select
            value={compressMode}
            onChange={(e) => setCompressMode(e.target.value as "basic" | "strong")}
            className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs bg-white"
          >
            <option value="basic">Basic — keep text &amp; quality (small size reduction)</option>
            <option value="strong">Strong — best for scanned PDFs (pages become images)</option>
          </select>
          <p className="text-xs text-[#475569]">
            {compressMode === "basic"
              ? "Basic compression only optimizes the PDF structure; images inside are not recompressed, so the saving is usually small and some files will not shrink at all. Text, links and quality are fully preserved."
              : "Strong compression converts each page to a compressed image. It can shrink scanned PDFs a lot, but selectable text, links and form fields are lost and fine print may look softer. A text-heavy PDF may even become bigger — the before/after size is shown after processing."}
          </p>
        </div>
      )}

      {mode === "pdf-unlock" && (
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-[#0F172A]">
            PDF Password (if it has one)
          </label>
          <input
            type="password"
            value={unlockPassword}
            onChange={(e) => setUnlockPassword(e.target.value)}
            placeholder="Enter the password that opens this PDF"
            className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
          />
          <p className="text-xs text-[#475569]">
            This tool can only remove a password you already know — it cannot crack or bypass an
            unknown password. Leave the field empty if the PDF opens without a password but has
            print/copy restrictions. The unlocked copy is rebuilt from page images, so selectable
            text, links and form fields are not preserved, and the file size may increase.
          </p>
        </div>
      )}

      {mode === "pdf-split-rotate" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#0F172A] mb-1">
              Pages to Keep (e.g. 1-3, 5)
            </label>
            <input
              type="text"
              value={pageRange}
              onChange={(e) => setPageRange(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0F172A] mb-1">
              Rotate Pages
            </label>
            <select
              value={rotateDeg}
              onChange={(e) => setRotateDeg(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs bg-white"
            >
              <option value={0}>No Rotation (0°)</option>
              <option value={90}>Rotate 90° Clockwise</option>
              <option value={180}>Rotate 180° (Flip Upside Down)</option>
              <option value={270}>Rotate 270° Clockwise</option>
            </select>
          </div>
        </div>
      )}

      {mode === "pdf-watermark" && (
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-[#0F172A]">
            Footer Stamp Text (added at the bottom of every page, with page number)
          </label>
          <input
            type="text"
            value={stampText}
            onChange={(e) => setStampText(e.target.value)}
            className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
          />
          <p className="text-xs text-[#475569]">
            This adds a footer stamp, not a diagonal watermark across the page. English / Latin
            characters only. Leave it empty to add only page numbers.
          </p>
        </div>
      )}

      {infoMsg && <div className="text-xs font-medium text-[#059669]">{infoMsg}</div>}
      {error && <div className="text-xs font-medium text-[#C62F2F]">{error}</div>}

      {file && (
        <button
          type="button"
          disabled={busy}
          onClick={processPdf}
          className="w-full py-3 rounded-[10px] bg-gradient-to-br from-[#10B981] to-[#059669] text-white text-xs font-bold disabled:opacity-60"
        >
          {busy ? "Processing PDF..." : buttonLabel}
        </button>
      )}

      {downloadUrl && (
        <a
          href={downloadUrl}
          download={`cyber-cafe-${mode}.pdf`}
          className="w-full py-3 rounded-[10px] bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-bold flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          Download Processed PDF
        </a>
      )}
    </div>
  );
}
