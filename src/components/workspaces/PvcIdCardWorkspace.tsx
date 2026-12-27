"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CreditCard,
  Download,
  FileImage,
  Loader2,
  Printer,
  RotateCcw,
  Scissors,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";

type SheetPreset = "a4" | "4x6";

export function PvcIdCardWorkspace({
  title,
  variant = "layout",
}: {
  title: string;
  variant?: "layout" | "autocrop";
}) {
  const [frontSrc, setFrontSrc] = useState<string | null>(null);
  const [backSrc, setBackSrc] = useState<string | null>(null);
  const [frontName, setFrontName] = useState("");
  const [backName, setBackName] = useState("");
  const [sheet, setSheet] = useState<SheetPreset>("a4");
  const [showCutMarks, setShowCutMarks] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isRendering, setIsRendering] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const acceptFile = (side: "front" | "back", file: File) => {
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
    if (side === "front") {
      setFrontSrc((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setFrontName(file.name);
    } else {
      setBackSrc((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setBackName(file.name);
    }
  };

  const onFile =
    (side: "front" | "back") => (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (file) acceptFile(side, file);
    };

  const clearSide = (side: "front" | "back") => {
    if (side === "front") {
      if (frontSrc) URL.revokeObjectURL(frontSrc);
      setFrontSrc(null);
      setFrontName("");
    } else {
      if (backSrc) URL.revokeObjectURL(backSrc);
      setBackSrc(null);
      setBackName("");
    }
    setErrorMsg(null);
  };

  const resetAll = () => {
    clearSide("front");
    clearSide("back");
    setSheet("a4");
    setShowCutMarks(true);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || (!frontSrc && !backSrc)) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const paperColor = "#ffffff";
    const strokeColor = "#94a3b8";
    const labelColor = "#475569";

    // A4 landscape at 300 DPI = 3508 x 2480. 4x6 portrait = 1200 x 1800,
    // with the two CR80 cards stacked (side-by-side cannot fit at true size).
    canvas.width = sheet === "a4" ? 3508 : 1200;
    canvas.height = sheet === "a4" ? 2480 : 1800;
    ctx.fillStyle = paperColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const cardW = 1011; // 85.6 mm @ 300 DPI
    const cardH = 638; // 54.0 mm @ 300 DPI
    const gap = 120;
    const frontPos =
      sheet === "a4"
        ? { x: Math.round((canvas.width - (cardW * 2 + gap)) / 2), y: Math.round((canvas.height - cardH) / 2) }
        : { x: Math.round((canvas.width - cardW) / 2), y: Math.round((canvas.height - (cardH * 2 + gap)) / 2) };
    const backPos =
      sheet === "a4"
        ? { x: frontPos.x + cardW + gap, y: frontPos.y }
        : { x: frontPos.x, y: frontPos.y + cardH + gap };

    const loadImg = (src: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });

    let cancelled = false;
    setIsRendering(true);

    (async () => {
      try {
        const [fImg, bImg] = await Promise.all([
          frontSrc ? loadImg(frontSrc) : Promise.resolve(null),
          backSrc ? loadImg(backSrc) : Promise.resolve(null),
        ]);
        if (cancelled) return;

        const drawSlot = (
          img: HTMLImageElement | null,
          pos: { x: number; y: number },
          label: string
        ) => {
          if (!img) return;
          const { x, y } = pos;
          // Center-crop to CR80 ratio instead of stretching the scan.
          const targetRatio = cardW / cardH;
          const srcRatio = img.width / img.height;
          let sw = img.width;
          let sh = img.height;
          let sx = 0;
          let sy = 0;
          if (srcRatio > targetRatio) {
            sw = img.height * targetRatio;
            sx = (img.width - sw) / 2;
          } else {
            sh = img.width / targetRatio;
            sy = (img.height - sh) / 2;
          }
          ctx.drawImage(img, sx, sy, sw, sh, x, y, cardW, cardH);
          if (showCutMarks) {
            ctx.save();
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = 3;
            ctx.setLineDash([12, 8]);
            ctx.strokeRect(x, y, cardW, cardH);
            ctx.fillStyle = labelColor;
            ctx.font = "bold 24px sans-serif";
            ctx.fillText(label, x, y - 16);
            ctx.restore();
          }
        };

        drawSlot(fImg, frontPos, "FRONT (CR80 85.6 × 54 mm)");
        drawSlot(bImg, backPos, "BACK (CR80 85.6 × 54 mm)");
      } catch {
        if (!cancelled) {
          setErrorMsg("Could not render image. Try uploading another JPG or PNG.");
        }
      } finally {
        if (!cancelled) setIsRendering(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [frontSrc, backSrc, sheet, showCutMarks]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) {
        setErrorMsg("Could not create the PNG. Try smaller images.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.download = `pvc-id-${sheet}-300dpi.png`;
      a.href = url;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  };

  const printSheet = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const { jsPDF } = await import("jspdf");
      const isA4 = sheet === "a4";
      const doc = new jsPDF({
        orientation: isA4 ? "landscape" : "portrait",
        unit: "mm",
        format: isA4 ? "a4" : [101.6, 152.4],
      });
      doc.addImage(canvas.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, isA4 ? 297 : 101.6, isA4 ? 210 : 152.4);
      doc.autoPrint();
      const win = window.open(doc.output("bloburl"), "_blank", "noopener,noreferrer");
      if (!win) setErrorMsg("Print window was blocked. Allow pop-ups, or download the PNG and print at 100% scale.");
    } catch {
      setErrorMsg("Could not prepare the print sheet. Download the PNG instead.");
    }
  };

  const hasImage = Boolean(frontSrc || backSrc);

  const srcRef = useRef<{ front: string | null; back: string | null }>({ front: null, back: null });
  srcRef.current = { front: frontSrc, back: backSrc };
  useEffect(
    () => () => {
      if (srcRef.current.front) URL.revokeObjectURL(srcRef.current.front);
      if (srcRef.current.back) URL.revokeObjectURL(srcRef.current.back);
    },
    []
  );

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of Array.from(items)) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) acceptFile(!frontSrc ? "front" : "back", file);
        break;
      }
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files || []);
    if (files.length === 0) return;
    if (!frontSrc) {
      acceptFile("front", files[0]);
      if (files[1]) acceptFile("back", files[1]);
    } else {
      acceptFile("back", files[0]);
    }
  };

  // Cloned Dropzone State for PVC Auto Crop (matching mycafetools.com/tool/pvc-auto-crop/)
  if (variant === "autocrop" && !hasImage) {
    return (
      <div
        className="p-5 sm:p-6 space-y-4"
        onPaste={handlePaste}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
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
          role="region"
          aria-label="Document Upload Area"
          className="bg-[var(--color-surface-strong)] border-2 border-dashed border-[var(--color-border-accent)] rounded-[var(--radius-lg)] py-14 px-6 text-center space-y-4"
        >
          <span className="w-12 h-12 rounded-full bg-[var(--color-surface-muted)] text-[var(--color-accent)] border border-[var(--color-border-accent)] flex items-center justify-center mx-auto shadow-[var(--shadow-3)]">
            <CreditCard className="w-6 h-6" aria-hidden="true" />
          </span>

          <div className="space-y-1.5">
            <h2 className="text-[17px] sm:text-[18px] font-extrabold text-[var(--color-text-primary)]">
              Select or Drop ID Card Images
            </h2>
            <p className="text-[12px] text-[var(--color-text-secondary)] max-w-xl mx-auto leading-relaxed">
              Upload front and back photos/scans or paste from clipboard (Ctrl+V). Images are
              center-cropped and arranged at exact 85.6 × 54.0 mm CR-80 scale. For manual
              cropping of an e-Aadhaar PDF, use the PVC Auto Crop tool.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-xs)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] focus-within:outline-2 focus-within:outline-[var(--color-accent)] focus-within:outline-offset-2 active:scale-[0.98] text-[var(--color-on-accent)] text-[12.5px] font-bold cursor-pointer shadow-[var(--shadow-2)] transition-all">
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>Choose Aadhaar or ID Image</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={onFile("front")}
                aria-label="Choose Aadhaar or ID Image"
                className="sr-only"
              />
            </label>

            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[var(--radius-xs)] bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] hover:border-[var(--color-accent)] focus-within:outline-2 focus-within:outline-[var(--color-accent)] focus-within:outline-offset-2 text-[var(--color-text-primary)] text-[12px] font-bold cursor-pointer transition-all">
              <Upload className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
              <span>Add Back Side</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={onFile("back")}
                aria-label="Add Back Side"
                className="sr-only"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-2 text-[11px] font-semibold text-[var(--color-text-secondary)]">
            <span>✦ Front &amp; Back CR-80 Layout</span>
            <span>✦ Clipboard Paste (Ctrl+V)</span>
            <span>✦ 300 DPI True Scale Printing</span>
            <span>✦ Center-Crop, No Stretch</span>
          </div>
        </div>
      </div>
    );
  }

  // Screenshot 1 (and uploaded state for Screenshot 2): Two-Column Split Workspace
  return (
    <div
      className="space-y-4"
      onPaste={handlePaste}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      {errorMsg && (
        <div
          role="alert"
          className="p-3 rounded-[var(--radius-sm)] bg-[var(--color-error-bg)] border border-[var(--color-error-border)] text-[var(--color-error-text)] text-xs font-semibold flex items-center justify-between gap-2 no-print"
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

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] bg-[var(--color-surface-muted)] p-4 space-y-4 no-print">
          <div className="space-y-2">
            <h2 className="text-[12.8px] font-bold text-[var(--color-text-primary)] flex items-center gap-1.5">
              <Upload className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
              <span>1. Upload ID Card Sides</span>
            </h2>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1.5">
                <label className="block border-[1.5px] border-dashed border-[var(--color-border-strong)] hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-strong)] focus-within:outline-2 focus-within:outline-[var(--color-accent)] focus-within:outline-offset-2 rounded-[var(--radius-sm)] p-3 text-center cursor-pointer transition-all">
                  <FileImage className="w-5 h-5 text-[var(--color-accent)] mx-auto mb-1" aria-hidden="true" />
                  <span className="block text-[11.5px] font-bold text-[var(--color-text-primary)]">
                    {frontSrc ? "Replace Front" : "Front Side"}
                  </span>
                  <span className="block text-[10.5px] text-[var(--color-text-muted)] truncate mt-0.5">
                    {frontName || "Select photo"}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={onFile("front")}
                    aria-label="Upload Front Side"
                    className="sr-only"
                  />
                </label>
                {frontSrc && (
                  <button
                    type="button"
                    onClick={() => clearSide("front")}
                    className="w-full py-1 rounded-[var(--radius-xs)] text-[10.5px] font-semibold text-[var(--color-error-text)] bg-[var(--color-error-bg)] hover:bg-[var(--color-error-hover)] inline-flex items-center justify-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" aria-hidden="true" />
                    Clear
                  </button>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block border-[1.5px] border-dashed border-[var(--color-border-strong)] hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-strong)] focus-within:outline-2 focus-within:outline-[var(--color-accent)] focus-within:outline-offset-2 rounded-[var(--radius-sm)] p-3 text-center cursor-pointer transition-all">
                  <FileImage className="w-5 h-5 text-[var(--color-accent)] mx-auto mb-1" aria-hidden="true" />
                  <span className="block text-[11.5px] font-bold text-[var(--color-text-primary)]">
                    {backSrc ? "Replace Back" : "Back Side"}
                  </span>
                  <span className="block text-[10.5px] text-[var(--color-text-muted)] truncate mt-0.5">
                    {backName || "Select photo"}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={onFile("back")}
                    aria-label="Upload Back Side"
                    className="sr-only"
                  />
                </label>
                {backSrc && (
                  <button
                    type="button"
                    onClick={() => clearSide("back")}
                    className="w-full py-1 rounded-[var(--radius-xs)] text-[10.5px] font-semibold text-[var(--color-error-text)] bg-[var(--color-error-bg)] hover:bg-[var(--color-error-hover)] inline-flex items-center justify-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" aria-hidden="true" />
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-[var(--color-border-default)]">
            <h2 className="text-[12.8px] font-bold text-[var(--color-text-primary)] flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
              <span>2. Print Sheet Size</span>
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: "a4", label: "A4 Landscape" },
                  { id: "4x6", label: "4×6 Photo (Stacked)" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={sheet === opt.id}
                  onClick={() => setSheet(opt.id)}
                  className={`py-2 px-3 rounded-[var(--radius-xs)] text-[11.5px] font-bold border transition-colors ${
                    sheet === opt.id
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)] hover:border-[var(--color-accent)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[var(--color-border-default)] space-y-3">
            <label className="flex items-center gap-2 text-[12px] font-semibold text-[var(--color-text-primary)] cursor-pointer">
              <input
                type="checkbox"
                checked={showCutMarks}
                onChange={(e) => setShowCutMarks(e.target.checked)}
                className="w-4 h-4 accent-[var(--color-accent)] rounded"
              />
              <Scissors className="w-3.5 h-3.5 text-[var(--color-text-muted)]" aria-hidden="true" />
              <span>Show Dashed Cut Guides</span>
            </label>

            <button
              type="button"
              onClick={resetAll}
              className="w-full py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-surface-subtle)] text-[11.5px] font-bold text-[var(--color-text-secondary)] inline-flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset Workspace
            </button>
          </div>
        </div>

        {/* Right Live Preview */}
        <div className="lg:col-span-8 bg-[var(--color-surface-subtle)] p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between text-[11.5px] font-semibold text-[var(--color-text-muted)] no-print">
            <span className="inline-flex items-center gap-1.5">
              {isRendering && (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--color-accent)]" aria-hidden="true" />
              )}
              <span>{isRendering ? "Rendering 300 DPI sheet..." : "Live CR80 Print Preview"}</span>
            </span>
            <span>{sheet === "a4" ? "A4 • 300 DPI" : "4×6 • 300 DPI"}</span>
          </div>

          <div className="flex-1 flex items-center justify-center min-h-[320px]">
            {!hasImage ? (
              <div className="w-full max-w-[460px] aspect-[297/210] bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-xs)] shadow-[var(--shadow-sheet)] p-6 flex flex-col items-center justify-center text-center gap-4">
                <div className="grid grid-cols-2 gap-3 w-full max-w-[300px]">
                  <div className="border-2 border-dashed border-[var(--color-border-strong)] rounded-[var(--radius-xs)] py-6 px-2 text-[11px] font-semibold text-[var(--color-text-muted)]">
                    Front CR80
                    <span className="block text-[10px] font-normal mt-0.5">85.6 × 54 mm</span>
                  </div>
                  <div className="border-2 border-dashed border-[var(--color-border-strong)] rounded-[var(--radius-xs)] py-6 px-2 text-[11px] font-semibold text-[var(--color-text-muted)]">
                    Back CR80
                    <span className="block text-[10px] font-normal mt-0.5">85.6 × 54 mm</span>
                  </div>
                </div>
                <p className="text-[12px] text-[var(--color-text-secondary)]">
                  Upload Front &amp; Back ID card scans on the left to arrange at exact CR80 print size.
                </p>
              </div>
            ) : (
              <canvas
                ref={canvasRef}
                className="max-w-full max-h-[460px] bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-xs)] shadow-[var(--shadow-sheet)]"
              />
            )}
          </div>

          <div className="pt-3 border-t border-[var(--color-border-default)] flex flex-wrap items-center justify-between gap-3 no-print">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--color-text-secondary)]">
              <ShieldCheck className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
              Calibrated for PVC Lamination
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={!hasImage || isRendering}
                onClick={download}
                className="px-4 py-2 rounded-[var(--radius-xs)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] disabled:opacity-50 disabled:pointer-events-none text-[var(--color-on-accent)] text-[12px] font-bold inline-flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download PNG (300 DPI)
              </button>
              <button
                type="button"
                disabled={!hasImage || isRendering}
                onClick={() => void printSheet()}
                className="px-4 py-2 rounded-[var(--radius-xs)] bg-[var(--color-text-primary)] hover:bg-[var(--color-text-tertiary)] disabled:opacity-50 disabled:pointer-events-none text-[var(--color-on-accent)] text-[12px] font-bold inline-flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                Print Sheet
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
