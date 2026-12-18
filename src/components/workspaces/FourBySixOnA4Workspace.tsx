"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Upload,
  ArrowLeftRight,
  Copy,
  RotateCcw,
  Download,
  Printer,
  Maximize2,
  Minimize2,
  Clipboard,
  FileImage,
} from "lucide-react";
import { jsPDF } from "jspdf";

type Arrangement = "top-saving" | "spread-2" | "grid-4";
type Orientation = "portrait" | "landscape";
type FitMode = "cover" | "contain";
type CutGuide = "dashed" | "solid" | "ticks" | "none";
type MarginMode = "2mm" | "5mm" | "borderless";
type ColorTone = "original" | "vivid" | "warm" | "bw";

export function FourBySixOnA4Workspace() {
  const [img1, setImg1] = useState<HTMLImageElement | null>(null);
  const [img2, setImg2] = useState<HTMLImageElement | null>(null);
  const [arrangement, setArrangement] = useState<Arrangement>("top-saving");
  const [orientation, setOrientation] = useState<Orientation>("portrait");
  const [fitMode, setFitMode] = useState<FitMode>("cover");
  const [cutGuide, setCutGuide] = useState<CutGuide>("dashed");
  const [marginMode, setMarginMode] = useState<MarginMode>("2mm");
  const [tone, setTone] = useState<ColorTone>("original");
  const [zoom, setZoom] = useState<number>(100);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const file1Ref = useRef<HTMLInputElement | null>(null);
  const file2Ref = useRef<HTMLInputElement | null>(null);

  const loadSlot = (file: File, slot: 1 | 2) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setStatusMsg("Unsupported file. Upload a JPG, PNG, or WEBP photo.");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setStatusMsg("File exceeds 15 MB. Choose a smaller photo.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        if (slot === 1) setImg1(img);
        else setImg2(img);
        setStatusMsg(`Photo ${slot} loaded.`);
      };
      img.onerror = () => setStatusMsg("Could not read that image. Try another JPG or PNG.");
      img.src = reader.result as string;
    };
    reader.onerror = () => setStatusMsg("Could not read that file.");
    reader.readAsDataURL(file);
  };

  const handlePaste = useCallback(async () => {
    try {
      const items = await navigator.clipboard.read();
      for (const item of items) {
        const imgType = item.types.find((t) => t.startsWith("image/"));
        if (imgType) {
          const blob = await item.getType(imgType);
          const file = new File([blob], "clipboard.png", { type: imgType });
          loadSlot(file, img1 ? 2 : 1);
          return;
        }
      }
    } catch {
      setStatusMsg("Press Ctrl+V to paste an image from clipboard.");
    }
  }, [img1]);

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith("image/")) {
          const f = items[i].getAsFile();
          if (f) {
            loadSlot(f, img1 ? 2 : 1);
            break;
          }
        }
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [img1]);

  const drawA4 = useCallback((forExport = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const W = orientation === "portrait" ? 2480 : 3508;
    const H = orientation === "portrait" ? 3508 : 2480;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "rgb(255, 255, 255)";
    ctx.fillRect(0, 0, W, H);

    const pxPerMm = 300 / 25.4;
    const pad = marginMode === "borderless" ? 0 : marginMode === "5mm" ? Math.round(5 * pxPerMm) : Math.round(2 * pxPerMm);

    // 4x6 inch in px @ 300 DPI = 1200 x 1800. Dual layout uses exact
    // 1800 x 1200 (landscape photo) on portrait A4, and exact 1200 x 1800
    // (portrait photo) side-by-side on landscape A4. Four true 4x6 prints
    // cannot fit on one A4, so grid-4 cells are smaller (noted in the UI).
    const landscape = orientation === "landscape";
    const slotW = arrangement === "grid-4" ? (landscape ? 1660 : 1140) : landscape ? 1200 : 1800;
    const slotH = arrangement === "grid-4" ? (landscape ? 1140 : 1660) : landscape ? 1800 : 1200;

    const slots: { x: number; y: number; w: number; h: number; img: HTMLImageElement | null; label: string }[] = [];

    if (arrangement === "grid-4") {
      const gap = Math.round(6 * pxPerMm);
      const startX = (W - (slotW * 2 + gap)) / 2;
      const startY = Math.max(0, (H - (slotH * 2 + gap)) / 2);
      const imgs = [img1, img2 || img1, img1, img2 || img1];
      for (let i = 0; i < 4; i++) {
        const c = i % 2;
        const r = Math.floor(i / 2);
        slots.push({
          x: startX + c * (slotW + gap),
          y: startY + r * (slotH + gap),
          w: slotW,
          h: slotH,
          img: imgs[i],
          label: `Photo ${i + 1}`,
        });
      }
    } else if (landscape) {
      const gap = Math.round(6 * pxPerMm);
      const y = Math.round((H - slotH) / 2);
      const firstX =
        arrangement === "top-saving" ? Math.round(8 * pxPerMm) : Math.round((W - (slotW * 2 + gap)) / 2);
      const secondX =
        arrangement === "top-saving" ? firstX + slotW + gap : W - slotW - Math.round(8 * pxPerMm);
      slots.push({ x: firstX, y, w: slotW, h: slotH, img: img1, label: "Photo 1 (Left)" });
      slots.push({ x: secondX, y, w: slotW, h: slotH, img: img2, label: "Photo 2 (Right)" });
    } else {
      const startX = (W - slotW) / 2;
      const topY = Math.round(8 * pxPerMm);
      const secondY =
        arrangement === "top-saving" ? topY + slotH + Math.round(6 * pxPerMm) : H - slotH - Math.round(10 * pxPerMm);
      slots.push({ x: startX, y: topY, w: slotW, h: slotH, img: img1, label: "Photo 1 (Top)" });
      slots.push({ x: startX, y: secondY, w: slotW, h: slotH, img: img2, label: "Photo 2 (Bottom)" });
    }

    const filterStr =
      tone === "vivid"
        ? "contrast(1.12) saturate(1.18)"
        : tone === "warm"
        ? "sepia(0.15) saturate(1.1) brightness(1.03)"
        : tone === "bw"
        ? "grayscale(1) contrast(1.08)"
        : "none";

    slots.forEach((s) => {
      const ix = s.x + pad;
      const iy = s.y + pad;
      const iw = s.w - pad * 2;
      const ih = s.h - pad * 2;

      if (s.img) {
        ctx.save();
        ctx.filter = filterStr;
        ctx.beginPath();
        ctx.rect(ix, iy, iw, ih);
        ctx.clip();
        const scale =
          fitMode === "cover"
            ? Math.max(iw / s.img.width, ih / s.img.height)
            : Math.min(iw / s.img.width, ih / s.img.height);
        const dw = s.img.width * scale;
        const dh = s.img.height * scale;
        ctx.drawImage(s.img, ix + (iw - dw) / 2, iy + (ih - dh) / 2, dw, dh);
        ctx.restore();
      } else if (!forExport) {
        ctx.fillStyle = "rgb(248, 250, 252)";
        ctx.fillRect(ix, iy, iw, ih);
        ctx.fillStyle = "rgb(148, 163, 184)";
        ctx.font = "600 42px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(s.label, s.x + s.w / 2, s.y + s.h / 2);
      }

      if (cutGuide === "ticks") {
        ctx.strokeStyle = "rgb(100, 116, 139)";
        ctx.lineWidth = 3;
        const t = 42;
        const corners: [number, number, number, number][] = [
          [s.x, s.y, 1, 1],
          [s.x + s.w, s.y, -1, 1],
          [s.x, s.y + s.h, 1, -1],
          [s.x + s.w, s.y + s.h, -1, -1],
        ];
        ctx.beginPath();
        corners.forEach(([cx, cy, dx, dy]) => {
          ctx.moveTo(cx + dx * t, cy);
          ctx.lineTo(cx, cy);
          ctx.lineTo(cx, cy + dy * t);
        });
        ctx.stroke();
      } else if (cutGuide !== "none") {
        ctx.strokeStyle = "rgb(148, 163, 184)";
        ctx.lineWidth = 3;
        if (cutGuide === "dashed") ctx.setLineDash([16, 12]);
        else ctx.setLineDash([]);
        ctx.strokeRect(s.x, s.y, s.w, s.h);
        ctx.setLineDash([]);
      }
    });
  }, [img1, img2, arrangement, orientation, fitMode, cutGuide, marginMode, tone]);

  useEffect(() => {
    drawA4();
  }, [drawA4]);

  const loadedCount = (img1 ? 1 : 0) + (img2 ? 1 : 0);

  const captureSheet = (): string | null => {
    if (!canvasRef.current || loadedCount === 0) {
      setStatusMsg("Upload at least one photo first.");
      return null;
    }
    drawA4(true);
    try {
      return canvasRef.current.toDataURL("image/jpeg", 0.95);
    } catch {
      setStatusMsg("Could not create the sheet image. Try smaller photos.");
      return null;
    } finally {
      drawA4(false);
    }
  };

  const exportJpg = () => {
    const dataUrl = captureSheet();
    if (!dataUrl) return;
    const link = document.createElement("a");
    link.download = "4x6-on-a4-300dpi.jpg";
    link.href = dataUrl;
    link.click();
    setStatusMsg("Downloaded 300 DPI JPG sheet.");
  };

  const exportPdf = (printNow: boolean) => {
    const dataUrl = captureSheet();
    if (!dataUrl) return;
    try {
      const pdf = new jsPDF({ orientation, unit: "mm", format: "a4" });
      const wMm = orientation === "portrait" ? 210 : 297;
      const hMm = orientation === "portrait" ? 297 : 210;
      pdf.addImage(dataUrl, "JPEG", 0, 0, wMm, hMm);
      if (printNow) {
        pdf.autoPrint();
        const win = window.open(pdf.output("bloburl"), "_blank", "noopener,noreferrer");
        setStatusMsg(
          win ? "Opened A4 print preview. Print at 100% scale." : "Print window was blocked. Allow pop-ups or download the PDF."
        );
      } else {
        pdf.save("4x6-photos-on-a4.pdf");
        setStatusMsg("Downloaded true-scale A4 PDF.");
      }
    } catch {
      setStatusMsg("Could not create the PDF. Try downloading the JPG instead.");
    }
  };

  return (
    <div
      className={
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col bg-[var(--color-surface-muted)] overflow-y-auto"
          : "w-full bg-[var(--color-surface-muted)]"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-4 py-2.5">
        <span className="text-xs font-semibold text-[var(--color-text-primary)]">
          1. Upload 4×6 Photos ({loadedCount} / 2 Loaded)
        </span>
        <button
          type="button"
          onClick={() => setIsFullscreen((v) => !v)}
          className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--color-text-secondary)]"
        >
          {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          {isFullscreen ? "Exit" : "Full Screen Studio"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] p-4 space-y-4 max-h-[760px] overflow-y-auto">
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) loadSlot(f, 1); }}
                onClick={() => file1Ref.current?.click()}
                className="flex items-center justify-center gap-1.5 rounded-[var(--radius-md)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] py-2.5 text-xs font-semibold text-[var(--color-text-primary)] hover:border-[var(--color-accent)]"
              >
                <Upload className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                Choose Top Photo
              </button>
              <button
                type="button"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) loadSlot(f, 2); }}
                onClick={() => file2Ref.current?.click()}
                className="flex items-center justify-center gap-1.5 rounded-[var(--radius-md)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] py-2.5 text-xs font-semibold text-[var(--color-text-primary)] hover:border-[var(--color-accent)]"
              >
                <Upload className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                Choose Bottom Photo
              </button>
              <input
                ref={file1Ref}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) loadSlot(f, 1); }}
              />
              <input
                ref={file2Ref}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) loadSlot(f, 2); }}
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                disabled={!img1 && !img2}
                onClick={() => {
                  const a = img1;
                  setImg1(img2);
                  setImg2(a);
                }}
                className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2 py-1 text-xs text-[var(--color-text-secondary)]"
              >
                <ArrowLeftRight className="h-3 w-3" /> Swap Slots
              </button>
              <button
                type="button"
                disabled={!img1}
                onClick={() => img1 && setImg2(img1)}
                className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2 py-1 text-xs text-[var(--color-text-secondary)]"
              >
                <Copy className="h-3 w-3" /> Copy Photo 1 to Both
              </button>
              <button
                type="button"
                onClick={handlePaste}
                className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2 py-1 text-xs text-[var(--color-text-secondary)]"
              >
                <Clipboard className="h-3 w-3" /> Paste (Ctrl+V)
              </button>
              <button
                type="button"
                onClick={() => {
                  setImg1(null);
                  setImg2(null);
                }}
                className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2 py-1 text-xs text-[var(--color-text-secondary)]"
              >
                <RotateCcw className="h-3 w-3" /> Reset Both
              </button>
            </div>
          </div>

          {/* 2. A4 Sheet Arrangement */}
          <div className="space-y-2 border-t border-[var(--color-border-default)] pt-3">
            <span className="block text-xs font-semibold text-[var(--color-text-primary)]">
              2. A4 Sheet Arrangement
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: "top-saving", label: "Top-Saving" },
                { id: "spread-2", label: "2 Spread" },
                { id: "grid-4", label: "4 (2×2 Grid)" },
              ].map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setArrangement(a.id as Arrangement)}
                  className={`rounded-[var(--radius-md)] py-1.5 text-xs font-medium border ${
                    arrangement === a.id
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>

            {arrangement === "grid-4" && (
              <p className="text-[11px] text-[var(--color-text-muted)]">
                Note: four true 4×6 prints cannot fit on one A4 sheet, so grid cells are
                slightly smaller than 4×6. Use Top-Saving / 2 Spread for exact 4×6 size.
              </p>
            )}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setOrientation("portrait")}
                className={`rounded-[var(--radius-md)] py-1.5 text-xs font-medium border ${
                  orientation === "portrait"
                    ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                    : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                }`}
              >
                Portrait (210×297)
              </button>
              <button
                type="button"
                onClick={() => setOrientation("landscape")}
                className={`rounded-[var(--radius-md)] py-1.5 text-xs font-medium border ${
                  orientation === "landscape"
                    ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                    : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                }`}
              >
                Landscape (297×210)
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setFitMode("cover")}
                className={`rounded-[var(--radius-md)] py-1.5 text-xs font-medium border ${
                  fitMode === "cover"
                    ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                    : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                }`}
              >
                Fill Frame (Crop)
              </button>
              <button
                type="button"
                onClick={() => setFitMode("contain")}
                className={`rounded-[var(--radius-md)] py-1.5 text-xs font-medium border ${
                  fitMode === "contain"
                    ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                    : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                }`}
              >
                Fit Entire Image
              </button>
            </div>
          </div>

          {/* 3. Cut Guides & Margins */}
          <div className="space-y-2 border-t border-[var(--color-border-default)] pt-3">
            <span className="block text-xs font-semibold text-[var(--color-text-primary)]">
              3. Cut Guides & Frame Margins
            </span>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={cutGuide}
                onChange={(e) => setCutGuide(e.target.value as CutGuide)}
                aria-label="Center cut line"
                className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2 py-1.5 text-xs text-[var(--color-text-primary)]"
              >
                <option value="dashed">Scissor Cut Line (Dashed)</option>
                <option value="solid">Thin Solid Line</option>
                <option value="ticks">Corner Ticks Only</option>
                <option value="none">None (Clean Gap)</option>
              </select>
              <select
                value={marginMode}
                onChange={(e) => setMarginMode(e.target.value as MarginMode)}
                aria-label="Photo margin"
                className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2 py-1.5 text-xs text-[var(--color-text-primary)]"
              >
                <option value="2mm">Thin Studio Margin (2mm)</option>
                <option value="5mm">Polaroid Border (5mm)</option>
                <option value="borderless">Borderless Full Bleed</option>
              </select>
            </div>
          </div>

          {/* 4. Color Tone */}
          <div className="space-y-2 border-t border-[var(--color-border-default)] pt-3">
            <span className="block text-xs font-semibold text-[var(--color-text-primary)]">
              4. Color Tone & Clarity
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { id: "original", label: "Original" },
                { id: "vivid", label: "Vivid" },
                { id: "warm", label: "Warm" },
                { id: "bw", label: "B&W" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTone(t.id as ColorTone)}
                  className={`rounded-[var(--radius-md)] py-1.5 text-xs font-medium border ${
                    tone === t.id
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Platen */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-[var(--color-surface-subtle)] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold text-[var(--color-text-primary)]">
              A4 {orientation === "portrait" ? "Portrait (210 × 297 mm)" : "Landscape (297 × 210 mm)"} • Dual 4×6 Prints
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => setZoom((z) => Math.max(60, z - 15))}
                className="rounded border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2 py-0.5 text-xs"
              >
                −
              </button>
              <span className="text-xs font-medium">{zoom}%</span>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => setZoom((z) => Math.min(130, z + 15))}
                className="rounded border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2 py-0.5 text-xs"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex justify-center overflow-auto py-2">
            <canvas
              ref={canvasRef}
              style={{ maxHeight: `${Math.round(4.4 * zoom)}px` }}
              className="w-auto rounded-[var(--radius-lg)] border border-[var(--color-border-default)] shadow-[var(--shadow-1)] bg-[var(--color-surface-muted)]"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-default)] pt-4">
            <span className="text-xs text-[var(--color-text-muted)]">
              {statusMsg || "Ready • Top-Aligned 300 DPI"}
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={exportJpg}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)]"
              >
                <FileImage className="h-4 w-4" /> Download 300 DPI JPG
              </button>
              <button
                type="button"
                onClick={() => exportPdf(false)}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)]"
              >
                <Download className="h-4 w-4" /> Download True-Scale PDF
              </button>
              <button
                type="button"
                onClick={() => exportPdf(true)}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-[var(--color-on-accent)] shadow-[var(--shadow-2)] hover:bg-[var(--color-accent-hover)]"
              >
                <Printer className="h-4 w-4" /> Print Calibrated Sheet
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
