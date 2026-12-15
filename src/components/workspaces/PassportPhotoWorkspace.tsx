"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Printer, Upload } from "lucide-react";

export function PassportPhotoWorkspace({ title }: { title: string }) {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [paper, setPaper] = useState<"4x6" | "a4">("4x6");
  const [copies, setCopies] = useState<number>(8);
  const [addBorder, setAddBorder] = useState(true);
  const [nameDate, setNameDate] = useState("");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImageSrc((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imageSrc) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      const sheetW = paper === "4x6" ? 1800 : 2480;
      const sheetH = paper === "4x6" ? 1200 : 3508;
      canvas.width = sheetW;
      canvas.height = sheetH;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, sheetW, sheetH);

      const cols = paper === "4x6" ? 4 : 5;
      const padX = 48;
      const padY = 48;
      const gap = 26;
      const photoW = Math.floor((sheetW - padX * 2 - gap * (cols - 1)) / cols);
      const photoH = Math.floor(photoW * 1.28);

      const maxRows = Math.floor((sheetH - padY * 2 + gap) / (photoH + gap));
      const total = Math.min(copies, cols * maxRows);

      for (let i = 0; i < total; i++) {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const x = padX + c * (photoW + gap);
        const y = padY + r * (photoH + gap);

        // Cover crop center
        const imgAspect = img.width / img.height;
        const targetH = nameDate ? photoH - 42 : photoH;
        const boxAspect = photoW / targetH;
        let sx = 0,
          sy = 0,
          sw = img.width,
          sh = img.height;
        if (imgAspect > boxAspect) {
          sw = img.height * boxAspect;
          sx = (img.width - sw) / 2;
        } else {
          sh = img.width / boxAspect;
          sy = (img.height - sh) / 2;
        }
        ctx.drawImage(img, sx, sy, sw, sh, x, y, photoW, targetH);

        if (nameDate) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(x, y + targetH, photoW, 42);
          ctx.fillStyle = "#0f172a";
          ctx.font = "bold 22px Inter, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(nameDate, x + photoW / 2, y + targetH + 28, photoW - 12);
        }

        if (addBorder) {
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 3;
          ctx.strokeRect(x, y, photoW, photoH);
        }
      }
    };
    img.src = imageSrc;
  }, [imageSrc, paper, copies, addBorder, nameDate]);

  const downloadSheet = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `cyber-cafe-passport-${paper}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-4 no-print">
        <h2 className="text-sm font-bold text-[#0F172A]">{title} Settings</h2>

        <label className="block border-2 border-dashed border-[#CBD5E1] hover:border-[#047857] rounded-xl p-5 text-center cursor-pointer transition-colors">
          <Upload className="w-6 h-6 text-[#047857] mx-auto mb-2" />
          <span className="text-xs font-semibold text-[#0F172A] block">
            Click to upload customer photo
          </span>
          <span className="text-[11px] text-[#475569]">JPG, PNG or WEBP (100% local)</span>
          <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
        </label>

        <div>
          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Paper Size</label>
          <div className="grid grid-cols-2 gap-2">
            {(["4x6", "a4"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setPaper(p);
                  setCopies(p === "4x6" ? 8 : 30);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  paper === p
                    ? "bg-[#047857] text-white border-[#047857]"
                    : "bg-white text-[#475569] border-[#E2E8F0]"
                }`}
              >
                {p === "4x6" ? "4x6 Inch Photo" : "A4 Sheet"}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
            Number of Photos: {copies}
          </label>
          <input
            type="range"
            min={1}
            max={paper === "4x6" ? 8 : 35}
            value={copies}
            onChange={(e) => setCopies(Number(e.target.value))}
            className="w-full accent-[#047857]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
            Name &amp; Date Strip (Optional for SSC/Police)
          </label>
          <input
            type="text"
            value={nameDate}
            onChange={(e) => setNameDate(e.target.value)}
            placeholder="e.g. RAHUL KUMAR 14-12-2026"
            className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] text-xs outline-none focus:border-[#047857]"
          />
        </div>

        <label className="flex items-center gap-2 text-xs text-[#0F172A] cursor-pointer">
          <input
            type="checkbox"
            checked={addBorder}
            onChange={(e) => setAddBorder(e.target.checked)}
            className="accent-[#047857]"
          />
          Add crisp cutting border
        </label>

        {imageSrc && (
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={downloadSheet}
              className="flex-1 py-2.5 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              Download PNG
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2.5 rounded-xl border border-[#E2E8F0] hover:border-[#047857] text-[#0F172A] text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>
          </div>
        )}
      </div>

      <div className="lg:col-span-2 bg-white border border-[#E2E8F0] rounded-2xl p-5 flex items-center justify-center min-h-[380px]">
        {!imageSrc ? (
          <div className="text-center text-xs text-[#475569]">
            Upload a customer photo on the left to generate a 300 DPI print sheet.
          </div>
        ) : (
          <canvas
            ref={canvasRef}
            className="max-w-full max-h-[540px] border border-[#E2E8F0] rounded-lg shadow-xs"
          />
        )}
      </div>
    </div>
  );
}
