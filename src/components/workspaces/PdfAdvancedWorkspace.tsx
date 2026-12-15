"use client";

import { useState } from "react";
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";
import { Download, Upload } from "lucide-react";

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
  const [busy, setBusy] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    setFile(f);
    setDownloadUrl(null);
    setError(null);
    setInfoMsg(f ? `Loaded: ${f.name} (${Math.round(f.size / 1024)} KB)` : null);
  };

  const parsePages = (total: number, expr: string): number[] => {
    const indices = new Set<number>();
    for (const part of expr.split(",")) {
      const p = part.trim();
      if (!p) continue;
      if (p.includes("-")) {
        const [a, b] = p.split("-").map(Number);
        if (!Number.isNaN(a) && !Number.isNaN(b)) {
          for (let i = Math.max(1, a); i <= Math.min(total, b); i++) indices.add(i - 1);
        }
      } else {
        const n = Number(p);
        if (!Number.isNaN(n) && n >= 1 && n <= total) indices.add(n - 1);
      }
    }
    return indices.size > 0 ? Array.from(indices) : Array.from({ length: total }, (_, i) => i);
  };

  const processPdf = async () => {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const bytes = await file.arrayBuffer();
      const src = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const total = src.getPageCount();
      let outDoc = src;

      if (mode === "pdf-split-rotate") {
        outDoc = await PDFDocument.create();
        const keep = parsePages(total, pageRange);
        const copied = await outDoc.copyPages(src, keep);
        copied.forEach((p) => {
          if (rotateDeg !== 0) {
            p.setRotation(degrees((p.getRotation().angle + rotateDeg) % 360));
          }
          outDoc.addPage(p);
        });
      } else if (mode === "pdf-watermark") {
        const font = await src.embedFont(StandardFonts.HelveticaBold);
        src.getPages().forEach((page, idx) => {
          const { width } = page.getSize();
          page.drawText(`${stampText}  |  Page ${idx + 1} of ${total}`, {
            x: 24,
            y: 18,
            size: 9,
            font,
            color: rgb(0.25, 0.35, 0.35),
          });
        });
      }

      const outBytes = await outDoc.save({ useObjectStreams: true });
      const blob = new Blob([new Uint8Array(outBytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
      setInfoMsg(
        `Ready! ${outDoc.getPageCount()} page(s) • Output size: ${Math.round(outBytes.length / 1024)} KB`
      );
    } catch {
      setError("Could not process this PDF. If it uses strong AES encryption, unlock it in browser print first.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-6 max-w-2xl mx-auto space-y-5">
      <h2 className="text-base font-bold text-[#0F172A]">{title}</h2>

      <label className="block border-2 border-dashed border-[#CBD5E1] hover:border-[#10B981] rounded-[12px] p-7 text-center cursor-pointer">
        <Upload className="w-7 h-7 text-[#059669] mx-auto mb-2" />
        <span className="text-sm font-bold text-[#0F172A] block">Upload PDF Document</span>
        <span className="text-xs text-[#64748B]">100% private — processed locally in your browser</span>
        <input type="file" accept="application/pdf" onChange={onFile} className="hidden" />
      </label>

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
              <option value={270}>Rotate 270°</option>
            </select>
          </div>
        </div>
      )}

      {mode === "pdf-watermark" && (
        <div>
          <label className="block text-xs font-semibold text-[#0F172A] mb-1">
            Footer Stamp / Watermark Text
          </label>
          <input
            type="text"
            value={stampText}
            onChange={(e) => setStampText(e.target.value)}
            className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
          />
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
          {busy ? "Processing PDF..." : "Process PDF"}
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
