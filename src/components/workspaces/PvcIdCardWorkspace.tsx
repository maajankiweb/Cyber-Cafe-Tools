"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Printer, Upload } from "lucide-react";

export function PvcIdCardWorkspace({ title }: { title: string }) {
  const [frontSrc, setFrontSrc] = useState<string | null>(null);
  const [backSrc, setBackSrc] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const onFile = (setter: React.Dispatch<React.SetStateAction<string | null>>) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setter((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || (!frontSrc && !backSrc)) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 2480;
    canvas.height = 1754;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Standard CR80 card at 300 DPI: 1011 x 638 px
    const cardW = 1011;
    const cardH = 638;
    const y = 200;

    const drawCard = (src: string, x: number, label: string) => {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, x, y, cardW, cardH);
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, cardW, cardH);
        ctx.fillStyle = "#475569";
        ctx.font = "bold 28px Inter, sans-serif";
        ctx.fillText(label, x, y - 20);
      };
      img.src = src;
    };

    if (frontSrc) drawCard(frontSrc, 150, "FRONT SIDE (CR80 85.6 × 54mm)");
    if (backSrc) drawCard(backSrc, 1319, "BACK SIDE (CR80 85.6 × 54mm)");
  }, [frontSrc, backSrc]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement("a");
    a.download = "cyber-cafe-pvc-id-layout.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-4 no-print">
        <h2 className="text-sm font-bold text-[#0F172A]">{title}</h2>

        <label className="block border-2 border-dashed border-[#CBD5E1] hover:border-[#047857] rounded-xl p-4 text-center cursor-pointer">
          <Upload className="w-5 h-5 text-[#047857] mx-auto mb-1" />
          <span className="text-xs font-semibold text-[#0F172A] block">Upload Front Side</span>
          <input type="file" accept="image/*" onChange={onFile(setFrontSrc)} className="hidden" />
        </label>

        <label className="block border-2 border-dashed border-[#CBD5E1] hover:border-[#047857] rounded-xl p-4 text-center cursor-pointer">
          <Upload className="w-5 h-5 text-[#047857] mx-auto mb-1" />
          <span className="text-xs font-semibold text-[#0F172A] block">Upload Back Side</span>
          <input type="file" accept="image/*" onChange={onFile(setBackSrc)} className="hidden" />
        </label>

        {(frontSrc || backSrc) && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={download}
              className="flex-1 py-2.5 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              Download Sheet
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-[#0F172A] text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>
          </div>
        )}
      </div>

      <div className="lg:col-span-2 bg-white border border-[#E2E8F0] rounded-2xl p-5 flex items-center justify-center min-h-[360px]">
        {!frontSrc && !backSrc ? (
          <p className="text-xs text-[#475569]">
            Upload front &amp; back ID card scans to arrange them at exact CR80 print size.
          </p>
        ) : (
          <canvas
            ref={canvasRef}
            className="max-w-full max-h-[500px] border border-[#E2E8F0] rounded-lg"
          />
        )}
      </div>
    </div>
  );
}
