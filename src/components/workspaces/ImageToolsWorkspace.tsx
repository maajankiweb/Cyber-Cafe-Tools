"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Download,
  Loader2,
  RotateCcw,
  Scissors,
  ShieldCheck,
  Upload,
} from "lucide-react";

export function ImageToolsWorkspace({
  mode,
  title,
}: {
  mode: "image-compressor" | "image-resizer" | "signature-cleaner";
  title: string;
}) {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [outputSizeKb, setOutputSizeKb] = useState<number | null>(null);
  const [targetKb, setTargetKb] = useState<number>(50);
  const [width, setWidth] = useState<number>(213);
  const [height, setHeight] = useState<number>(213);
  const [threshold, setThreshold] = useState<number>(175);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [outputDims, setOutputDims] = useState<string>("");
  const [withinTarget, setWithinTarget] = useState(true);
  const sourceImgRef = useRef<HTMLImageElement | null>(null);
  const [sourceReady, setSourceReady] = useState(0);

  const processImage = useCallback(() => {
    const img = sourceImgRef.current;
    if (!img) return;
    setIsProcessing(true);
    try {
      const clampDim = (n: number) => Math.min(4000, Math.max(10, Math.round(n) || 10));
      let targetW = mode === "image-resizer" ? clampDim(width) : img.width;
      let targetH = mode === "image-resizer" ? clampDim(height) : img.height;

      const render = (w: number, h: number) => {
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return null;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        if (mode === "image-resizer") {
          // Center-crop to the target ratio instead of stretching.
          const scale = Math.max(w / img.width, h / img.height);
          const dw = img.width * scale;
          const dh = img.height * scale;
          ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
        } else {
          ctx.drawImage(img, 0, 0, w, h);
        }
        if (mode === "signature-cleaner") {
          const imgData = ctx.getImageData(0, 0, w, h);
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
        return canvas;
      };

      const encode = (canvas: HTMLCanvasElement, q: number) =>
        new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", q));

      void (async () => {
        let blob: Blob | null = null;
        if (mode === "image-compressor") {
          const maxBytes = targetKb * 1024;
          // Try quality first; if that cannot reach the target, shrink
          // dimensions progressively (a full-size photo often cannot fit
          // in 20 KB at any quality).
          for (let attempt = 0; attempt < 6 && !blob; attempt++) {
            const canvas = render(targetW, targetH);
            if (!canvas) break;
            let low = 0.05;
            let high = 0.95;
            let best: Blob | null = null;
            for (let step = 0; step < 8; step++) {
              const mid = (low + high) / 2;
              const cand = await encode(canvas, mid);
              if (!cand) break;
              if (cand.size > maxBytes) high = mid;
              else {
                low = mid;
                best = cand;
              }
            }
            if (best) {
              blob = best;
            } else if (targetW > 200 && targetH > 200) {
              targetW = Math.round(targetW * 0.75);
              targetH = Math.round(targetH * 0.75);
            } else {
              blob = await encode(canvas, 0.05);
            }
          }
        } else {
          const canvas = render(targetW, targetH);
          if (canvas) blob = await encode(canvas, 0.92);
        }
        if (!blob) {
          setErrorMsg("Unable to process this image. Please try another JPG or PNG.");
          setIsProcessing(false);
          return;
        }
        setOutputUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return URL.createObjectURL(blob as Blob);
        });
        setOutputSizeKb(Math.round(((blob.size / 1024) * 10)) / 10);
        setOutputDims(`${targetW} × ${targetH} px`);
        setWithinTarget(mode !== "image-compressor" || blob.size <= targetKb * 1024);
        setIsProcessing(false);
      })();
    } catch {
      setErrorMsg("Unable to process this image. Please try another JPG or PNG.");
      setIsProcessing(false);
    }
  }, [mode, width, height, targetKb, threshold]);

  useEffect(() => {
    if (sourceReady > 0) processImage();
  }, [sourceReady, processImage]);

  const acceptFile = (file: File) => {
    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setErrorMsg("Unsupported file format. Upload a JPG, PNG, or WEBP image under 15 MB.");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg("File exceeds 15 MB. Choose a smaller image.");
      return;
    }
    setErrorMsg(null);
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      sourceImgRef.current = img;
      setSourceFile(file);
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setSourceReady((n) => n + 1);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setErrorMsg("Invalid image file. Upload a JPG, PNG, or WEBP file.");
    };
    img.src = url;
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) acceptFile(file);
  };

  const resetAll = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (outputUrl) URL.revokeObjectURL(outputUrl);
    sourceImgRef.current = null;
    setSourceFile(null);
    setPreviewUrl(null);
    setOutputUrl(null);
    setOutputSizeKb(null);
    setOutputDims("");
    setErrorMsg(null);
  };

  // Screenshot 4: Centered Upload Dropzone when empty
  if (!sourceFile) {
    return (
      <div className="p-5 sm:p-6 space-y-4">
        {errorMsg && (
          <div
            role="alert"
            className="p-3 rounded-[var(--radius-sm)] bg-[var(--color-error-bg)] border border-[var(--color-error-border)] text-[var(--color-error-text)] text-xs font-semibold flex items-center justify-between gap-2"
          >
            <span className="inline-flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              {errorMsg}
            </span>
            <button type="button" onClick={() => setErrorMsg(null)} className="underline text-[11px]">
              Dismiss
            </button>
          </div>
        )}

        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const f = e.dataTransfer.files?.[0];
            if (f) acceptFile(f);
          }}
          className="bg-[var(--color-surface-subtle)] border-2 border-dashed border-[var(--color-border-strong)] rounded-[var(--radius-lg)] py-12 px-6 text-center space-y-4">
          <span className="w-12 h-12 rounded-[var(--radius-md)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] flex items-center justify-center mx-auto">
            <Scissors className="w-6 h-6" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2 className="text-[16px] font-extrabold text-[var(--color-text-primary)]">
              Upload Photo for {title}
            </h2>
            <p className="text-[12px] text-[var(--color-text-secondary)] max-w-md mx-auto">
              {mode === "signature-cleaner"
                ? "Whiten the paper background of a signature scan by threshold. Works best on plain light paper; it is not background removal and output is a JPG."
                : mode === "image-compressor"
                ? "Compress a photo to a target KB size. If quality alone cannot reach the target, dimensions are reduced and shown."
                : "Resize a photo to exact pixels. The image is center-cropped to the target ratio, not stretched."}
            </p>
          </div>

          <div className="flex justify-center">
            <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-xs)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] focus-within:outline-2 focus-within:outline-[var(--color-accent)] focus-within:outline-offset-2 active:scale-[0.98] text-[var(--color-on-accent)] text-[12.5px] font-bold cursor-pointer shadow-[var(--shadow-2)] transition-all">
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>Select Photo to Process</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFile}
                aria-label="Select Photo to Process"
                className="sr-only"
              />
            </label>
          </div>

          <p className="text-[11px] font-medium text-[var(--color-text-muted)]">
            Supports JPG, PNG, WEBP • Exact Pixel &amp; KB Output • 100% Private
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12">
      {/* Left Controls */}
      <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] bg-[var(--color-surface-muted)] p-4 space-y-4 no-print">
        {errorMsg && (
          <div role="alert" className="p-3 rounded-[var(--radius-sm)] bg-[var(--color-error-bg)] border border-[var(--color-error-border)] text-[var(--color-error-text)] text-xs font-semibold">
            {errorMsg}
          </div>
        )}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12px] font-bold text-[var(--color-text-primary)] truncate">
            {sourceFile.name}
          </span>
          <label className="text-[11px] font-bold text-[var(--color-accent)] hover:underline cursor-pointer shrink-0">
            Change
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFile}
              className="sr-only"
            />
          </label>
        </div>

        {mode === "image-compressor" && (
          <div>
            <label className="block text-[11.5px] font-bold text-[var(--color-text-primary)] mb-1.5">
              Target Max Size: {targetKb} KB
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {[20, 50, 100, 200].map((kb) => (
                <button
                  key={kb}
                  type="button"
                  aria-pressed={targetKb === kb}
                  onClick={() => setTargetKb(kb)}
                  className={`py-1.5 rounded-[var(--radius-xs)] text-[11px] font-bold border ${
                    targetKb === kb
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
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
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setWidth(213);
                  setHeight(213);
                }}
                className="py-1.5 px-2 rounded-[var(--radius-xs)] text-[11px] font-bold bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)]"
              >
                PAN (213×213)
              </button>
              <button
                type="button"
                onClick={() => {
                  setWidth(413);
                  setHeight(531);
                }}
                className="py-1.5 px-2 rounded-[var(--radius-xs)] text-[11px] font-bold bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)]"
              >
                SSC (413×531)
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  htmlFor="resize-w"
                  className="block text-[11px] font-semibold text-[var(--color-text-secondary)] mb-1"
                >
                  Width (px)
                </label>
                <input
                  id="resize-w"
                  type="number"
                  min={10}
                  max={4000}
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[12px] text-[var(--color-text-primary)]"
                />
              </div>
              <div>
                <label
                  htmlFor="resize-h"
                  className="block text-[11px] font-semibold text-[var(--color-text-secondary)] mb-1"
                >
                  Height (px)
                </label>
                <input
                  id="resize-h"
                  type="number"
                  min={10}
                  max={4000}
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[12px] text-[var(--color-text-primary)]"
                />
              </div>
            </div>
          </div>
        )}

        {mode === "signature-cleaner" && (
          <div>
            <label
              htmlFor="sig-threshold"
              className="block text-[11.5px] font-bold text-[var(--color-text-primary)] mb-1"
            >
              Whiten Threshold: {threshold}
            </label>
            <input
              id="sig-threshold"
              type="range"
              min={100}
              max={240}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full accent-[var(--color-accent)]"
            />
          </div>
        )}

        <button
          type="button"
          onClick={resetAll}
          className="w-full py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-surface-subtle)] text-[11.5px] font-bold text-[var(--color-text-secondary)] inline-flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Reset Photo
        </button>
      </div>

      {/* Right Preview */}
      <div className="lg:col-span-8 bg-[var(--color-surface-subtle)] p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between text-[11.5px] font-semibold text-[var(--color-text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            {isProcessing && (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--color-accent)]" aria-hidden="true" />
            )}
            <span>{isProcessing ? "Processing..." : "Live Output Preview"}</span>
          </span>
          {outputSizeKb !== null && (
            <span className={withinTarget ? "" : "text-[var(--color-error-text)] font-bold"}>
              {outputDims ? `${outputDims} • ` : ""}
              {outputSizeKb} KB
              {!withinTarget && ` (over ${targetKb} KB target)`}
            </span>
          )}
        </div>

        <div className="flex-1 flex items-center justify-center min-h-[280px]">
          {outputUrl || previewUrl ? (
            <img
              src={outputUrl || previewUrl || ""}
              alt="Processed output preview"
              className="max-h-[400px] bg-[var(--color-surface-muted)] rounded-[var(--radius-xs)] border border-[var(--color-border-default)] shadow-[var(--shadow-sheet)]"
            />
          ) : null}
        </div>

        <div className="pt-3 border-t border-[var(--color-border-default)] flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--color-text-secondary)]">
            <ShieldCheck className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
            Processed locally in browser RAM
          </span>
          {outputUrl && (
            <a
              href={outputUrl}
              download={`cyber-cafe-${mode}.jpg`}
              className="px-4 py-2 rounded-[var(--radius-xs)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] text-[12px] font-bold inline-flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download Result ({outputSizeKb} KB)
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
