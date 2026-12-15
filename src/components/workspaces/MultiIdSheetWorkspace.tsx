"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Printer, Upload } from "lucide-react";

export function MultiIdSheetWorkspace({ title }: { title: string }) {
  const [images, setImages] = useState<string[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const onFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []).slice(0, 4);
    const urls = selected.map((f) => URL.createObjectURL(f));
    setImages(urls);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 2480;
    canvas.height = 3508;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const cardW = 1011;
    const cardH = 638;
    const startX = 160;
    const startY = 180;
    const gapX = 138;
    const gapY = 140;

    images.forEach((src, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = startX + col * (cardW + gapX);
      const y = startY + row * (cardH + gapY);

      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, x, y, cardW, cardH);
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, cardW, cardH);
      };
      img.src = src;
    });
  }, [images]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement("a");
    a.download = "cyber-cafe-multi-id-a4.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 space-y-4 no-print">
        <h2 className="text-sm font-bold text-[#0F172A]">{title}</h2>
        <label className="block border-2 border-dashed border-[#CBD5E1] hover:border-[#10B981] rounded-[12px] p-6 text-center cursor-pointer">
          <Upload className="w-6 h-6 text-[#059669] mx-auto mb-2" />
          <span className="text-xs font-bold text-[#0F172A] block">
            Select up to 4 ID Card Images
          </span>
          <span className="text-[11px] text-[#64748B]">
            Arranges cards at CR80 size on one A4 sheet
          </span>
          <input type="file" multiple accept="image/*" onChange={onFiles} className="hidden" />
        </label>

        {images.length > 0 && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={download}
              className="flex-1 py-2.5 rounded-[10px] bg-gradient-to-br from-[#10B981] to-[#059669] text-white text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              Download A4 PNG
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2.5 rounded-[10px] border border-[#E2E8F0] text-xs font-bold flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>
          </div>
        )}
      </div>

      <div className="lg:col-span-2 bg-white border border-[#E2E8F0] rounded-[16px] p-5 flex items-center justify-center min-h-[380px]">
        {images.length === 0 ? (
          <p className="text-xs text-[#64748B]">
            Upload 2 to 4 ID card images to fit them cleanly onto a single A4 print sheet.
          </p>
        ) : (
          <canvas
            ref={canvasRef}
            className="max-w-full max-h-[520px] border border-[#E2E8F0] rounded-lg"
          />
        )}
      </div>
    </div>
  );
}
