"use client";

import { useState } from "react";
import { Download, Upload } from "lucide-react";

export function ImageToolsWorkspace({
  mode,
  title,
}: {
  mode: "image-compressor" | "image-resizer" | "signature-cleaner";
  title: string;
}) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [outputSizeKb, setOutputSizeKb] = useState<number | null>(null);
  const [targetKb, setTargetKb] = useState<number>(50);
  const [width, setWidth] = useState<number>(213);
  const [height, setHeight] = useState<number>(213);
  const [threshold, setThreshold] = useState<number>(175);

  const processFile = async (file: File) => {
    const srcUrl = URL.createObjectURL(file);
    setPreviewUrl(srcUrl);

    const img = new Image();
    img.onload = async () => {
      const canvas = document.createElement("canvas");
      const targetW = mode === "image-resizer" ? width : img.width;
      const targetH = mode === "image-resizer" ? height : img.height;
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, targetW, targetH);
      ctx.drawImage(img, 0, 0, targetW, targetH);

      if (mode === "signature-cleaner") {
        const imgData = ctx.getImageData(0, 0, targetW, targetH);
        const d = imgData.data;
        for (let i = 0; i < d.length; i += 4) {
          const avg = (d[i] + d[i + 1] + d[i + 2]) / 3;
          if (avg > threshold) {
            d[i] = 255;
            d[i + 1] = 255;
            d[i + 2] = 255;
          } else {
            d[i] = Math.max(0, d[i] - 30);
            d[i + 1] = Math.max(0, d[i + 1] - 30);
            d[i + 2] = Math.max(0, d[i + 2] - 30);
          }
        }
        ctx.putImageData(imgData, 0, 0);
      }

      // Binary search JPEG quality for target KB in compressor mode
      let quality = 0.92;
      let dataUrl = canvas.toDataURL("image/jpeg", quality);
      if (mode === "image-compressor") {
        let low = 0.05;
        let high = 0.95;
        for (let step = 0; step < 8; step++) {
          const mid = (low + high) / 2;
          const candidate = canvas.toDataURL("image/jpeg", mid);
          const kb = Math.round((candidate.length * 3) / 4 / 1024);
          if (kb > targetKb) {
            high = mid;
          } else {
            low = mid;
            dataUrl = candidate;
          }
        }
      }

      const finalKb = Math.round((dataUrl.length * 3) / 4 / 1024);
      setOutputUrl(dataUrl);
      setOutputSizeKb(finalKb);
    };
    img.src = srcUrl;
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void processFile(file);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-4">
        <h2 className="text-sm font-bold text-[#0F172A]">{title}</h2>

        {mode === "image-compressor" && (
          <div>
            <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
              Target Max Size: {targetKb} KB
            </label>
            <div className="flex gap-2 mb-2">
              {[20, 50, 100, 200].map((kb) => (
                <button
                  key={kb}
                  type="button"
                  onClick={() => setTargetKb(kb)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border ${
                    targetKb === kb
                      ? "bg-[#047857] text-white border-[#047857]"
                      : "bg-white text-[#475569] border-[#E2E8F0]"
                  }`}
                >
                  {kb}KB
                </button>
              ))}
            </div>
          </div>
        )}

        {mode === "image-resizer" && (
          <div className="space-y-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setWidth(213);
                  setHeight(213);
                }}
                className="flex-1 py-1.5 rounded-lg text-[11px] font-semibold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]"
              >
                PAN Photo (213×213)
              </button>
              <button
                type="button"
                onClick={() => {
                  setWidth(413);
                  setHeight(531);
                }}
                className="flex-1 py-1.5 rounded-lg text-[11px] font-semibold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]"
              >
                SSC Photo (413×531)
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] text-[#475569]">Width (px)</label>
                <input
                  type="number"
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#CBD5E1] text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] text-[#475569]">Height (px)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#CBD5E1] text-xs"
                />
              </div>
            </div>
          </div>
        )}

        {mode === "signature-cleaner" && (
          <div>
            <label className="block text-xs font-semibold text-[#0F172A] mb-1">
              Whiten Threshold: {threshold}
            </label>
            <input
              type="range"
              min={100}
              max={240}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full accent-[#047857]"
            />
          </div>
        )}

        <label className="block border-2 border-dashed border-[#CBD5E1] hover:border-[#047857] rounded-xl p-5 text-center cursor-pointer">
          <Upload className="w-6 h-6 text-[#047857] mx-auto mb-2" />
          <span className="text-xs font-semibold text-[#0F172A] block">
            Upload Image to Process
          </span>
          <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
        </label>

        {outputUrl && (
          <a
            href={outputUrl}
            download={`cyber-cafe-${mode}.jpg`}
            className="w-full py-2.5 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-xs font-bold flex items-center justify-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            Download Result ({outputSizeKb} KB)
          </a>
        )}
      </div>

      <div className="lg:col-span-2 bg-white border border-[#E2E8F0] rounded-2xl p-5 flex items-center justify-center min-h-[340px]">
        {!outputUrl && !previewUrl ? (
          <p className="text-xs text-[#475569]">
            Select preset options and upload an image to process instantly in your browser.
          </p>
        ) : (
          <img
            src={outputUrl || previewUrl || ""}
            alt="Processed preview"
            className="max-h-[420px] rounded-lg border border-[#E2E8F0]"
          />
        )}
      </div>
    </div>
  );
}
