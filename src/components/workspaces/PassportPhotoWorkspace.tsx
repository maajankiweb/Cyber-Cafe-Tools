"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Camera,
  Download,
  Loader2,
  Printer,
  RotateCcw,
  ShieldCheck,
  Upload,
} from "lucide-react";

export function PassportPhotoWorkspace({ title }: { title: string }) {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [paper, setPaper] = useState<"4x6" | "a4">("4x6");
  const [copies, setCopies] = useState<number>(8);
  const [addBorder, setAddBorder] = useState(true);
  const [nameDate, setNameDate] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isRendering, setIsRendering] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setShowCamera(false);
  };

  const startCamera = async () => {
    setErrorMsg(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      streamRef.current = stream;
      setShowCamera(true);
      setTimeout(() => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      }, 50);
    } catch {
      setErrorMsg("Camera access denied or unavailable. Please upload a portrait photo instead.");
    }
  };

  useEffect(
    () => () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    },
    []
  );

  const capturePhoto = () => {
    if (!videoRef.current || !videoRef.current.videoWidth) {
      setErrorMsg("Camera is not ready yet. Wait a moment and capture again.");
      return;
    }
    const v = videoRef.current;
    const c = document.createElement("canvas");
    c.width = v.videoWidth || 640;
    c.height = v.videoHeight || 480;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.drawImage(v, 0, 0, c.width, c.height);
      setImageSrc(c.toDataURL("image/jpeg", 0.95));
      setFileName("webcam-portrait.jpg");
    }
    stopCamera();
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) acceptFile(file);
  };

  const acceptFile = (file: File) => {
    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setErrorMsg("Unsupported format. Upload a JPG, PNG, or WEBP portrait under 15 MB.");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg("File exceeds 15 MB. Choose a smaller image.");
      return;
    }
    setErrorMsg(null);
    setFileName(file.name);
    const url = URL.createObjectURL(file);
    setImageSrc((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
  };

  const resetAll = () => {
    if (imageSrc) URL.revokeObjectURL(imageSrc);
    setImageSrc(null);
    setFileName("");
    setPaper("4x6");
    setCopies(8);
    setAddBorder(true);
    setNameDate("");
    setErrorMsg(null);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imageSrc) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Print sheet is always white with black text, regardless of app theme.
    const paperColor = "#ffffff";
    const textColor = "#111111";

    setIsRendering(true);
    const img = new Image();
    img.onload = () => {
      const sheetW = paper === "4x6" ? 1800 : 2480;
      const sheetH = paper === "4x6" ? 1200 : 3508;
      canvas.width = sheetW;
      canvas.height = sheetH;

      ctx.fillStyle = paperColor;
      ctx.fillRect(0, 0, sheetW, sheetH);

      // Exact 35 x 45 mm photo at 300 DPI = 413 x 531 px on both papers.
      const photoW = 413;
      const photoH = 531;
      const gap = 14;
      const cols = Math.floor((sheetW + gap) / (photoW + gap));
      const maxRows = Math.floor((sheetH + gap) / (photoH + gap));
      const total = Math.min(copies, cols * maxRows);
      const padX = Math.round((sheetW - (cols * photoW + (cols - 1) * gap)) / 2);
      const padY = Math.round((sheetH - (maxRows * photoH + (maxRows - 1) * gap)) / 2);

      for (let i = 0; i < total; i++) {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const x = padX + c * (photoW + gap);
        const y = padY + r * (photoH + gap);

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
          ctx.fillStyle = paperColor;
          ctx.fillRect(x, y + targetH, photoW, 42);
          ctx.fillStyle = textColor;
          ctx.font = "bold 22px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(nameDate, x + photoW / 2, y + targetH + 28, photoW - 12);
        }

        if (addBorder) {
          ctx.strokeStyle = textColor;
          ctx.lineWidth = 3;
          ctx.strokeRect(x, y, photoW, photoH);
        }
      }
      setIsRendering(false);
    };
    img.onerror = () => {
      setErrorMsg("Unable to load portrait image. Try another JPG or PNG.");
      setIsRendering(false);
    };
    img.src = imageSrc;
  }, [imageSrc, paper, copies, addBorder, nameDate]);

  const downloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) {
        setErrorMsg("Could not create the PNG. Try fewer copies or a smaller photo.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.download = `passport-photos-${paper}-300dpi.png`;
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
      const isA4 = paper === "a4";
      const doc = new jsPDF({
        orientation: isA4 ? "portrait" : "landscape",
        unit: "mm",
        format: isA4 ? "a4" : [152.4, 101.6],
      });
      doc.addImage(
        canvas.toDataURL("image/jpeg", 0.95),
        "JPEG",
        0,
        0,
        isA4 ? 210 : 152.4,
        isA4 ? 297 : 101.6
      );
      doc.autoPrint();
      const win = window.open(doc.output("bloburl"), "_blank", "noopener,noreferrer");
      if (!win) setErrorMsg("Print window was blocked. Allow pop-ups, or download the PNG and print it at 100% scale.");
    } catch {
      setErrorMsg("Could not prepare the print sheet. Download the PNG instead.");
    }
  };

  // Screenshot 3: Centered Upload Dropzone when empty
  if (!imageSrc) {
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
            <Camera className="w-6 h-6" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2 className="text-[16px] font-extrabold text-[var(--color-text-primary)]">
              Upload Portrait Photo for {title}
            </h2>
            <p className="text-[12px] text-[var(--color-text-secondary)] max-w-md mx-auto">
              Create 35×45 mm Indian passport, visa, or exam photos arranged cleanly on 4×6 or A4
              glossy sheets at 300 DPI.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-xs)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] focus-within:outline-2 focus-within:outline-[var(--color-accent)] focus-within:outline-offset-2 active:scale-[0.98] text-[var(--color-on-accent)] text-[12.5px] font-bold cursor-pointer shadow-[var(--shadow-2)] transition-all">
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>Select Portrait Photo</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFile}
                aria-label="Select Portrait Photo"
                className="sr-only"
              />
            </label>
            <button
              type="button"
              onClick={startCamera}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-xs)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-surface-strong)] border border-[var(--color-border-strong)] text-[var(--color-text-primary)] text-[12.5px] font-bold transition-all"
            >
              <Camera className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
              <span>Take Photo with Camera</span>
            </button>
          </div>

          {showCamera && (
            <div className="mx-auto max-w-sm rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] p-3 space-y-2.5">
              <video ref={videoRef} autoPlay playsInline className="w-full rounded-[var(--radius-md)] bg-[var(--color-surface-base)]" />
              <div className="flex justify-center gap-2">
                <button
                  type="button"
                  onClick={capturePhoto}
                  className="px-4 py-1.5 rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-on-accent)] text-xs font-bold"
                >
                  Capture Portrait
                </button>
                <button
                  type="button"
                  onClick={stopCamera}
                  className="px-4 py-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-default)] text-xs font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <p className="text-[11px] font-medium text-[var(--color-text-muted)]">
            Supports JPG, PNG, WEBP • Exact 35×45 mm photos • 4×6 fits 8, A4 fits 30 • Processed on this device
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {errorMsg && (
        <div
          role="alert"
          className="m-4 mb-0 p-3 rounded-[var(--radius-sm)] bg-[var(--color-error-bg)] border border-[var(--color-error-border)] text-[var(--color-error-text)] text-xs font-semibold flex items-center justify-between gap-2 no-print"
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
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-bold text-[var(--color-text-primary)] truncate">
            {fileName}
          </span>
          <label className="text-[11px] font-bold text-[var(--color-accent)] hover:underline cursor-pointer shrink-0">
            Change Photo
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFile}
              className="sr-only"
            />
          </label>
        </div>

        <div className="space-y-1.5">
          <span className="block text-[11.5px] font-bold text-[var(--color-text-primary)]">
            Paper Size
          </span>
          <div className="grid grid-cols-2 gap-2">
            {(["4x6", "a4"] as const).map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={paper === p}
                onClick={() => {
                  setPaper(p);
                  setCopies(p === "4x6" ? 8 : 20);
                }}
                className={`py-2 rounded-[var(--radius-xs)] text-[11.5px] font-bold border transition-colors ${
                  paper === p
                    ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                    : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)] hover:border-[var(--color-accent)]"
                }`}
              >
                {p === "4x6" ? "4×6 Sheet" : "A4 Sheet"}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[11.5px] font-bold text-[var(--color-text-primary)] mb-1">
            <label htmlFor="passport-copies">Photos on Sheet</label>
            <span>{copies} copies</span>
          </div>
          <input
            id="passport-copies"
            type="range"
            min={2}
            max={paper === "4x6" ? 8 : 30}
            value={copies}
            onChange={(e) => setCopies(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </div>

        <div>
          <label
            htmlFor="passport-name-date"
            className="block text-[11.5px] font-bold text-[var(--color-text-primary)] mb-1"
          >
            Name &amp; Date Stamp (Optional)
          </label>
          <input
            id="passport-name-date"
            type="text"
            value={nameDate}
            onChange={(e) => setNameDate(e.target.value)}
            placeholder="e.g. RAHUL KUMAR 15/12/2026"
            className="w-full px-3 py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[12px] text-[var(--color-text-primary)]"
          />
        </div>

        <label className="flex items-center gap-2 text-[12px] font-semibold text-[var(--color-text-primary)] cursor-pointer">
          <input
            type="checkbox"
            checked={addBorder}
            onChange={(e) => setAddBorder(e.target.checked)}
            className="w-4 h-4 accent-[var(--color-accent)] rounded"
          />
          <span>Show Cut Borders</span>
        </label>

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
        <div className="flex items-center justify-between text-[11.5px] font-semibold text-[var(--color-text-muted)] no-print">
          <span className="inline-flex items-center gap-1.5">
            {isRendering && (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--color-accent)]" aria-hidden="true" />
            )}
            <span>{isRendering ? "Rendering 300 DPI sheet..." : "Live 300 DPI Photo Sheet"}</span>
          </span>
          <span>{paper === "4x6" ? "4×6 • 300 DPI" : "A4 • 300 DPI"}</span>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <canvas
            ref={canvasRef}
            className="max-w-full max-h-[480px] bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-xs)] shadow-[var(--shadow-sheet)]"
          />
        </div>

        <div className="pt-3 border-t border-[var(--color-border-default)] flex flex-wrap items-center justify-between gap-3 no-print">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--color-text-secondary)]">
            <ShieldCheck className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
            Processed locally in browser RAM
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={isRendering}
              onClick={downloadPng}
              className="px-4 py-2 rounded-[var(--radius-xs)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] disabled:opacity-50 text-[var(--color-on-accent)] text-[12px] font-bold inline-flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download PNG (300 DPI)
            </button>
            <button
              type="button"
              disabled={isRendering}
              onClick={() => void printSheet()}
              className="px-4 py-2 rounded-[var(--radius-xs)] bg-[var(--color-text-primary)] hover:bg-[var(--color-text-tertiary)] disabled:opacity-50 text-[var(--color-on-accent)] text-[12px] font-bold inline-flex items-center gap-1.5"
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
