"use client";

import { useState } from "react";
import { Download, Upload } from "lucide-react";

const EXAM_PRESETS = [
  { id: "ssc-photo", label: "SSC Photo (3.5×4.5cm, 45KB)", w: 413, h: 531, maxKb: 45 },
  { id: "ssc-sign", label: "SSC Signature (4×2cm, 18KB)", w: 472, h: 236, maxKb: 18 },
  { id: "pan-photo", label: "PAN NSDL Photo (213×213, 28KB)", w: 213, h: 213, maxKb: 28 },
  { id: "pan-sign", label: "PAN NSDL Sign (400×200, 45KB)", w: 400, h: 200, maxKb: 45 },
  { id: "upsc-photo", label: "UPSC / IBPS Photo (350×350, 50KB)", w: 350, h: 350, maxKb: 50 },
  { id: "neet-photo", label: "NEET / JEE Photo (200×230, 45KB)", w: 200, h: 230, maxKb: 45 },
];

export function ExamPresetWorkspace({ title }: { title: string }) {
  const [selectedId, setSelectedId] = useState(EXAM_PRESETS[0].id);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [outputKb, setOutputKb] = useState<number | null>(null);

  const preset = EXAM_PRESETS.find((p) => p.id === selectedId) || EXAM_PRESETS[0];

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = preset.w;
      canvas.height = preset.h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, preset.w, preset.h);
      ctx.drawImage(img, 0, 0, preset.w, preset.h);

      let low = 0.05;
      let high = 0.95;
      let bestUrl = canvas.toDataURL("image/jpeg", 0.85);
      for (let i = 0; i < 8; i++) {
        const mid = (low + high) / 2;
        const cand = canvas.toDataURL("image/jpeg", mid);
        const kb = Math.round((cand.length * 3) / 4 / 1024);
        if (kb > preset.maxKb) {
          high = mid;
        } else {
          low = mid;
          bestUrl = cand;
        }
      }
      setOutputUrl(bestUrl);
      setOutputKb(Math.round((bestUrl.length * 3) / 4 / 1024));
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 space-y-4">
        <h2 className="text-sm font-bold text-[#0F172A]">{title}</h2>
        <div className="space-y-1.5">
          {EXAM_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className={`w-full text-left px-3 py-2 rounded-[10px] text-xs font-semibold border transition-colors ${
                selectedId === p.id
                  ? "bg-[#10B981] text-white border-[#10B981]"
                  : "bg-[#FAFBFD] text-[#0F172A] border-[#E2E8F0] hover:border-[#10B981]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <label className="block border-2 border-dashed border-[#CBD5E1] hover:border-[#10B981] rounded-[12px] p-5 text-center cursor-pointer">
          <Upload className="w-6 h-6 text-[#059669] mx-auto mb-2" />
          <span className="text-xs font-bold text-[#0F172A] block">Upload Photo / Signature</span>
          <span className="text-[11px] text-[#64748B]">
            Auto-scales to {preset.w}×{preset.h}px under {preset.maxKb}KB
          </span>
          <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
        </label>

        {outputUrl && (
          <a
            href={outputUrl}
            download={`${preset.id}.jpg`}
            className="w-full py-2.5 rounded-[10px] bg-gradient-to-br from-[#10B981] to-[#059669] text-white text-xs font-bold flex items-center justify-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            Download JPG ({outputKb} KB)
          </a>
        )}
      </div>

      <div className="lg:col-span-2 bg-white border border-[#E2E8F0] rounded-[16px] p-6 flex flex-col items-center justify-center min-h-[340px]">
        {!outputUrl ? (
          <p className="text-xs text-[#64748B] text-center">
            Select an exam preset on the left and upload a photo or signature.
          </p>
        ) : (
          <div className="text-center space-y-2">
            <img
              src={outputUrl}
              alt="Exam preset preview"
              className="border border-[#E2E8F0] rounded-lg mx-auto max-h-[360px]"
            />
            <div className="text-xs font-semibold text-[#059669]">
              Ready: {preset.w}×{preset.h}px • {outputKb} KB
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
