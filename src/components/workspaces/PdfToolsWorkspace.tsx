"use client";

import { useEffect, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Download, FileText, Upload, X } from "lucide-react";
import { friendlyPdfError, imageFileToPdfBytes, isPdfBytes } from "@/lib/pdfjs";

const MAX_FILE_BYTES = 50 * 1024 * 1024;
const MAX_TOTAL_BYTES = 150 * 1024 * 1024;
// A4 in points; image pages are scaled down to fit so a 4000px phone photo
// does not become a 55-inch-wide page.
const MAX_PAGE_W = 595.28;
const MAX_PAGE_H = 841.89;

export function PdfToolsWorkspace({
  mode,
  title,
}: {
  mode: "jpg-to-pdf" | "merge-pdf";
  title: string;
}) {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [resultInfo, setResultInfo] = useState<string | null>(null);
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

  const onSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    e.target.value = ""; // allow re-selecting the same files later
    replaceDownloadUrl(null);
    setResultInfo(null);

    const problems: string[] = [];
    const valid: File[] = [];
    let total = 0;
    for (const f of selected) {
      if (f.size === 0) {
        problems.push(`"${f.name}" is empty (0 bytes) and was skipped.`);
        continue;
      }
      if (f.size > MAX_FILE_BYTES) {
        problems.push(
          `"${f.name}" is ${Math.round(f.size / 1024 / 1024)} MB — files over 50 MB are not supported in the browser and it was skipped.`
        );
        continue;
      }
      if (mode === "merge-pdf" && !/\.pdf$/i.test(f.name) && f.type !== "application/pdf") {
        problems.push(`"${f.name}" is not a PDF and was skipped.`);
        continue;
      }
      total += f.size;
      valid.push(f);
    }
    if (total > MAX_TOTAL_BYTES) {
      setFiles([]);
      setError(
        "Total size is over 150 MB, which is too much to process safely in the browser. Please split the job into smaller batches."
      );
      return;
    }
    setFiles(valid);
    setError(problems.length ? problems.join(" ") : null);
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
    replaceDownloadUrl(null);
    setResultInfo(null);
  };

  const buildPdf = async () => {
    if (files.length === 0) return;
    setBusy(true);
    setError(null);
    setResultInfo(null);
    replaceDownloadUrl(null);
    try {
      const pdfDoc = await PDFDocument.create();

      if (mode === "jpg-to-pdf") {
        for (const f of files) {
          let prepared;
          try {
            prepared = await imageFileToPdfBytes(f);
          } catch (err) {
            throw new Error(
              err instanceof Error ? err.message : `"${f.name}" could not be read as an image.`
            );
          }
          const img =
            prepared.format === "png"
              ? await pdfDoc.embedPng(prepared.bytes)
              : await pdfDoc.embedJpg(prepared.bytes);
          // Fit within A4 (keeping orientation), never upscale small images.
          const landscape = img.width > img.height;
          const scale = Math.min(
            1,
            (landscape ? MAX_PAGE_H : MAX_PAGE_W) / img.width,
            (landscape ? MAX_PAGE_W : MAX_PAGE_H) / img.height
          );
          const w = img.width * scale;
          const h = img.height * scale;
          const page = pdfDoc.addPage([w, h]);
          page.drawImage(img, { x: 0, y: 0, width: w, height: h });
        }
      } else {
        for (const f of files) {
          const bytes = await f.arrayBuffer();
          if (!isPdfBytes(bytes)) {
            throw new Error(`"${f.name}" is not a valid PDF file. Remove it and try again.`);
          }
          let srcDoc;
          try {
            srcDoc = await PDFDocument.load(bytes);
          } catch (err) {
            throw new Error(
              friendlyPdfError(
                err,
                `"${f.name}" could not be read — it may be corrupted. Try the PDF Repair tool on it first.`
              ).replace("This PDF", `"${f.name}"`)
            );
          }
          const copied = await pdfDoc.copyPages(srcDoc, srcDoc.getPageIndices());
          copied.forEach((p) => pdfDoc.addPage(p));
        }
      }

      if (pdfDoc.getPageCount() === 0) {
        throw new Error("No pages could be added. Please check the selected files.");
      }
      const outBytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(outBytes)], { type: "application/pdf" });
      replaceDownloadUrl(URL.createObjectURL(blob));
      setResultInfo(
        `Ready: ${pdfDoc.getPageCount()} page(s), ${Math.max(1, Math.round(outBytes.length / 1024))} KB.`
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not process one of the files. Please try again."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 max-w-2xl mx-auto space-y-5">
      <h2 className="text-base font-bold text-[#0F172A]">{title}</h2>

      <label className="block border-2 border-dashed border-[#CBD5E1] hover:border-[#047857] rounded-xl p-8 text-center cursor-pointer transition-colors">
        <Upload className="w-7 h-7 text-[#047857] mx-auto mb-2" />
        <span className="text-sm font-semibold text-[#0F172A] block">
          {mode === "jpg-to-pdf"
            ? "Select JPG / PNG Images (Multiple allowed)"
            : "Select PDF Files to Merge (Multiple allowed)"}
        </span>
        <span className="text-xs text-[#475569]">100% private — processed in your browser</span>
        <input
          type="file"
          multiple
          accept={
            mode === "jpg-to-pdf"
              ? "image/jpeg,image/png,.jpg,.jpeg,.png"
              : "application/pdf,.pdf"
          }
          onChange={onSelect}
          className="hidden"
        />
      </label>

      {mode === "merge-pdf" && (
        <p className="text-xs text-[#475569]">
          Files are merged in the order listed below. Password-protected PDFs must be unlocked
          first with the PDF Unlock tool.
        </p>
      )}

      {files.length > 0 && (
        <div className="space-y-2">
          <div className="text-xs font-semibold text-[#0F172A]">
            Selected Files ({files.length}):
          </div>
          <ul className="space-y-1.5 max-h-40 overflow-y-auto">
            {files.map((f, i) => (
              <li
                key={`${f.name}-${i}`}
                className="flex items-center justify-between text-xs bg-[#FAFBFD] border border-[#E2E8F0] rounded-lg px-3 py-2"
              >
                <span className="flex items-center gap-2 truncate">
                  <FileText className="w-3.5 h-3.5 text-[#047857]" />
                  {f.name}
                </span>
                <span className="flex items-center gap-2 shrink-0">
                  <span className="text-[#475569]">{Math.round(f.size / 1024)} KB</span>
                  <button
                    type="button"
                    aria-label={`Remove ${f.name}`}
                    onClick={() => removeFile(i)}
                    className="text-[#C62F2F] hover:opacity-70"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            disabled={busy}
            onClick={buildPdf}
            className="w-full py-3 rounded-xl bg-[#047857] hover:bg-[#065F46] disabled:opacity-60 text-white text-xs font-bold"
          >
            {busy ? "Processing..." : mode === "jpg-to-pdf" ? "Create PDF" : "Merge PDFs"}
          </button>
        </div>
      )}

      {error && <p className="text-xs text-[#C62F2F] font-medium">{error}</p>}
      {resultInfo && <p className="text-xs text-[#047857] font-medium">{resultInfo}</p>}

      {downloadUrl && (
        <a
          href={downloadUrl}
          download={`cyber-cafe-${mode}.pdf`}
          className="w-full py-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-bold flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          Download Generated PDF
        </a>
      )}
    </div>
  );
}
