"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Download, FileText, Upload } from "lucide-react";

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
  const [error, setError] = useState<string | null>(null);

  const onSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    setFiles(selected);
    setDownloadUrl(null);
    setError(null);
  };

  const buildPdf = async () => {
    if (files.length === 0) return;
    setBusy(true);
    setError(null);
    try {
      const pdfDoc = await PDFDocument.create();

      if (mode === "jpg-to-pdf") {
        for (const f of files) {
          const bytes = await f.arrayBuffer();
          const isPng = f.type.includes("png");
          const img = isPng ? await pdfDoc.embedPng(bytes) : await pdfDoc.embedJpg(bytes);
          const page = pdfDoc.addPage([img.width, img.height]);
          page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
        }
      } else {
        for (const f of files) {
          const bytes = await f.arrayBuffer();
          const srcDoc = await PDFDocument.load(bytes);
          const copied = await pdfDoc.copyPages(srcDoc, srcDoc.getPageIndices());
          copied.forEach((p) => pdfDoc.addPage(p));
        }
      }

      const outBytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(outBytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch {
      setError("Could not process one of the files. Please ensure valid JPG/PNG or PDF files.");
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
          accept={mode === "jpg-to-pdf" ? "image/jpeg,image/png" : "application/pdf"}
          onChange={onSelect}
          className="hidden"
        />
      </label>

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
                <span className="text-[#475569] shrink-0">{Math.round(f.size / 1024)} KB</span>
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
