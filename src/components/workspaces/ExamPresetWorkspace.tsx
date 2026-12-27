"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, Upload } from "lucide-react";

// fit: photos are center-cropped to the preset ratio; signatures are
// fitted whole on a white background so strokes are never cut off.
const EXAM_PRESETS = [
  { id: "ssc-photo", label: "SSC Photo (3.5×4.5cm, max 45KB)", w: 413, h: 531, maxKb: 45, fit: "cover" as const },
  { id: "ssc-sign", label: "SSC Signature (4×2cm, max 18KB)", w: 472, h: 236, maxKb: 18, fit: "contain" as const },
  { id: "pan-photo", label: "PAN NSDL Photo (213×213, max 28KB)", w: 213, h: 213, maxKb: 28, fit: "cover" as const },
  { id: "pan-sign", label: "PAN NSDL Sign (400×200, max 45KB)", w: 400, h: 200, maxKb: 45, fit: "contain" as const },
  { id: "upsc-photo", label: "UPSC / IBPS Photo (350×350, max 50KB)", w: 350, h: 350, maxKb: 50, fit: "cover" as const },
  { id: "neet-photo", label: "NEET / JEE Photo (200×230, max 45KB)", w: 200, h: 230, maxKb: 45, fit: "cover" as const },
];

interface OutputMeta {
  url: string;
  bytes: number;
  presetId: string;
  w: number;
  h: number;
  withinLimit: boolean;
}

export function ExamPresetWorkspace({ title }: { title: string }) {
  const [selectedId, setSelectedId] = useState(EXAM_PRESETS[0].id);
  const [output, setOutput] = useState<OutputMeta | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const sourceImgRef = useRef<HTMLImageElement | null>(null);
  const [hasSource, setHasSource] = useState(false);

  const preset = EXAM_PRESETS.find((p) => p.id === selectedId) || EXAM_PRESETS[0];

  const process = useCallback((img: HTMLImageElement, p: (typeof EXAM_PRESETS)[number]) => {
    const canvas = document.createElement("canvas");
    canvas.width = p.w;
    canvas.height = p.h;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setErrorMsg("Could not process this image in your browser.");
      return;
    }
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, p.w, p.h);
    if (p.fit === "cover") {
      const scale = Math.max(p.w / img.width, p.h / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, (p.w - dw) / 2, (p.h - dh) / 2, dw, dh);
    } else {
      const scale = Math.min(p.w / img.width, p.h / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, (p.w - dw) / 2, (p.h - dh) / 2, dw, dh);
    }

    const maxBytes = p.maxKb * 1024;
    const encode = (q: number) =>
      new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", q));

    void (async () => {
      let best: Blob | null = null;
      let low = 0.02;
      let high = 0.95;
      for (let i = 0; i < 9; i++) {
        const mid = (low + high) / 2;
        const blob = await encode(mid);
        if (!blob) break;
        if (blob.size > maxBytes) {
          high = mid;
        } else {
          low = mid;
          best = blob;
        }
      }
      if (!best) {
        // Even the lowest quality is over the limit: return it but flag it.
        best = await encode(0.02);
      }
      if (!best) {
        setErrorMsg("Could not create the JPG. Try another image.");
        return;
      }
      setOutput((prev) => {
        if (prev) URL.revokeObjectURL(prev.url);
        return {
          url: URL.createObjectURL(best as Blob),
          bytes: (best as Blob).size,
          presetId: p.id,
          w: p.w,
          h: p.h,
          withinLimit: (best as Blob).size <= maxBytes,
        };
      });
    })();
  }, []);

  // Re-process the same upload when the preset changes.
  useEffect(() => {
    if (sourceImgRef.current) process(sourceImgRef.current, preset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  const outputRef = useRef<OutputMeta | null>(null);
  outputRef.current = output;
  useEffect(
    () => () => {
      if (outputRef.current) URL.revokeObjectURL(outputRef.current.url);
    },
    []
  );

  const acceptFile = (file: File) => {
    setErrorMsg("");
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setErrorMsg("Unsupported file. Upload a JPG, PNG, or WEBP image.");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg("File exceeds 15 MB. Choose a smaller image.");
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      sourceImgRef.current = img;
      setHasSource(true);
      process(img, preset);
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setErrorMsg("Could not read that image. Try another JPG or PNG.");
    };
    img.src = url;
  };

  const outputKb = output ? (output.bytes / 1024).toFixed(1) : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 space-y-4">
        <h2 className="text-sm font-bold text-[#0F172A]">{title}</h2>
        <div className="space-y-1.5">
          {EXAM_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={selectedId === p.id}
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

        <label
          className="block border-2 border-dashed border-[#CBD5E1] hover:border-[#10B981] rounded-[12px] p-5 text-center cursor-pointer"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const f = e.dataTransfer.files?.[0];
            if (f) acceptFile(f);
          }}
        >
          <Upload className="w-6 h-6 text-[#059669] mx-auto mb-2" aria-hidden="true" />
          <span className="text-xs font-bold text-[#0F172A] block">
            {hasSource ? "Change Photo / Signature" : "Upload Photo / Signature"}
          </span>
          <span className="text-[11px] text-[#64748B]">
            Output {preset.w}×{preset.h}px, max {preset.maxKb}KB. Always confirm the current
            notification&apos;s size limits (some portals also have a minimum KB).
          </span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label="Upload photo or signature"
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (f) acceptFile(f);
            }}
            className="sr-only"
          />
        </label>

        {errorMsg && (
          <p role="alert" className="text-xs font-semibold text-[#DC2626]">
            {errorMsg}
          </p>
        )}

        {output && (
          <a
            href={output.url}
            download={`${output.presetId}.jpg`}
            className="w-full py-2.5 rounded-[10px] bg-gradient-to-br from-[#10B981] to-[#059669] text-white text-xs font-bold flex items-center justify-center gap-1.5"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Download JPG ({outputKb} KB)
          </a>
        )}
      </div>

      <div className="lg:col-span-2 bg-white border border-[#E2E8F0] rounded-[16px] p-6 flex flex-col items-center justify-center min-h-[340px]">
        {!output ? (
          <p className="text-xs text-[#64748B] text-center">
            Select an exam preset on the left and upload a photo or signature.
          </p>
        ) : (
          <div className="text-center space-y-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={output.url}
              alt="Exam preset preview"
              className="border border-[#E2E8F0] rounded-lg mx-auto max-h-[360px]"
            />
            <div
              className={`text-xs font-semibold ${output.withinLimit ? "text-[#059669]" : "text-[#DC2626]"}`}
            >
              {output.withinLimit ? "Ready" : "Warning: still over the KB limit"}: {output.w}×
              {output.h}px • {outputKb} KB
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
