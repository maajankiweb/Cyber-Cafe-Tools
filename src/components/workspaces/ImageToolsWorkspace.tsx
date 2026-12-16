"use client";

import { useCallback, useEffect, useState } from "react";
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

  const processFile = useCallback(
    async (file: File) => {
      setIsProcessing(true);
      setErrorMsg(null);
      const srcUrl = URL.createObjectURL(file);
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return srcUrl;
      });

      const rootStyles = getComputedStyle(document.documentElement);
      const paperColor = rootStyles.getPropertyValue("--color-surface-muted").trim() || "white";

      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          const targetW = mode === "image-resizer" ? Math.max(10, width) : img.width;
          const targetH = mode === "image-resizer" ? Math.max(10, height) : img.height;
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext("2d");
          if (!ctx) return;

          ctx.fillStyle = paperColor;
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

          let dataUrl = canvas.toDataURL("image/jpeg", 0.92);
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
        } catch {
          setErrorMsg("Unable to process this image. Please try another JPG or PNG.");
        } finally {
          setIsProcessing(false);
        }
      };
      img.onerror = () => {
        setErrorMsg("Invalid image file. Upload a JPG, PNG, or WEBP file.");
        setIsProcessing(false);
      };
      img.src = srcUrl;
    },
    [mode, width, height, targetKb, threshold]
  );

  useEffect(() => {
    if (sourceFile) {
      void processFile(sourceFile);
    }
  }, [sourceFile, processFile]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setErrorMsg("Unsupported file format. Upload a JPG, PNG, or WEBP image under 15 MB.");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg("File exceeds 15 MB. Choose a smaller image.");
      return;
    }
    setSourceFile(file);
  };

  const resetAll = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSourceFile(null);
    setPreviewUrl(null);
    setOutputUrl(null);
    setOutputSizeKb(null);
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

        <div className="bg-[var(--color-surface-subtle)] border-2 border-dashed border-[var(--color-border-strong)] rounded-[var(--radius-lg)] py-12 px-6 text-center space-y-4">
          <span className="w-12 h-12 rounded-[var(--radius-md)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] flex items-center justify-center mx-auto">
            <Scissors className="w-6 h-6" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2 className="text-[16px] font-extrabold text-[var(--color-text-primary)]">
              Upload Photo for {title}
            </h2>
            <p className="text-[12px] text-[var(--color-text-secondary)] max-w-md mx-auto">
              Resize, crop, or compress applicant photos &amp; signatures to exact SSC, PAN, UPSC,
              and BPSC portal requirements.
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
            <span>
              {mode === "image-resizer" ? `${width} × ${height} px • ` : ""}
              {outputSizeKb} KB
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
