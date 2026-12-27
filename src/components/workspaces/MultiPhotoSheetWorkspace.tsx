"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Upload,
  Download,
  Printer,
  RotateCcw,
  Maximize2,
  Minimize2,
  Trash2,
  Image as ImageIcon,
  Grid,
  Plus,
} from "lucide-react";
import { jsPDF } from "jspdf";

type SheetMode = "4x6" | "a4";

interface UploadedPhoto {
  id: string;
  name: string;
  img: HTMLImageElement;
  src: string;
}

export function MultiPhotoSheetWorkspace({ mode = "4x6" }: { mode?: SheetMode }) {
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [layout, setLayout] = useState<string>(mode === "4x6" ? "1-full" : "4-grid");
  const [borderMm, setBorderMm] = useState<number>(3);
  const [fitMode, setFitMode] = useState<"cover" | "contain">("cover");
  const [topAligned, setTopAligned] = useState<boolean>(true);
  const [showCutLines, setShowCutLines] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string>("");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const presets =
    mode === "4x6"
      ? [
          { id: "1-full", label: "1 Full (4×6)" },
          { id: "2-split", label: "2 Split" },
          { id: "4-wallet", label: "4 Wallets" },
          { id: "6-mini", label: "6 Mini Prints" },
        ]
      : [
          { id: "1-full", label: "1 Full A4" },
          { id: "2-a5", label: "2 A5 Prints" },
          { id: "4-grid", label: "4 Grid" },
          { id: "6-grid", label: "6 Multi-Grid" },
          { id: "9-grid", label: "9 Wallet Grid" },
        ];

  const loadFiles = useCallback(
    (files: FileList | File[]) => {
      const maxPhotos = mode === "4x6" ? 6 : 9;
      const incoming = Array.from(files);
      const room = Math.max(0, maxPhotos - photos.length);
      if (room === 0) {
        setStatusMsg(`Sheet is full (${maxPhotos} photos max). Remove a photo first.`);
        return;
      }
      let rejected = 0;
      let accepted = 0;
      incoming.forEach((file) => {
        const okType = ["image/jpeg", "image/png", "image/webp"].includes(file.type);
        if (!okType || file.size > 15 * 1024 * 1024 || accepted >= room) {
          rejected++;
          return;
        }
        accepted++;
        const reader = new FileReader();
        reader.onload = () => {
          const src = reader.result as string;
          const img = new Image();
          img.onload = () =>
            setPhotos((prev) =>
              prev.length >= maxPhotos
                ? prev
                : [...prev, { id: `${Date.now()}-${Math.random()}`, name: file.name, img, src }]
            );
          img.onerror = () =>
            setStatusMsg(`Could not read "${file.name}". Use a JPG, PNG, or WEBP photo.`);
          img.src = src;
        };
        reader.onerror = () => setStatusMsg(`Could not read "${file.name}".`);
        reader.readAsDataURL(file);
      });
      if (rejected > 0) {
        setStatusMsg(
          `${rejected} file(s) skipped: only JPG/PNG/WEBP under 15 MB, up to ${maxPhotos} photos.`
        );
      } else if (accepted > 0) {
        setStatusMsg("");
      }
    },
    [mode, photos.length]
  );

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      const files: File[] = [];
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith("image/")) {
          const f = items[i].getAsFile();
          if (f) files.push(f);
        }
      }
      if (files.length > 0) loadFiles(files);
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [loadFiles]);

  const renderSheet = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // 300 DPI: 4x6 = 1200 x 1800 px, A4 = 2480 x 3508 px
    const W = mode === "4x6" ? 1200 : 2480;
    const H = mode === "4x6" ? 1800 : 3508;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "rgb(255, 255, 255)";
    ctx.fillRect(0, 0, W, H);

    if (photos.length === 0) return;

    const pxPerMm = 300 / 25.4;
    const pad = Math.round(borderMm * pxPerMm);
    const gap = Math.round(4 * pxPerMm);

    let cols = 1;
    let rows = 1;
    if (layout === "2-split" || layout === "2-a5") {
      cols = 1;
      rows = 2;
    } else if (layout === "4-wallet" || layout === "4-grid") {
      cols = 2;
      rows = 2;
    } else if (layout === "6-mini" || layout === "6-grid") {
      cols = 2;
      rows = 3;
    } else if (layout === "9-grid") {
      cols = 3;
      rows = 3;
    }

    const totalSlots = cols * rows;
    const availW = W - pad * 2 - gap * (cols - 1);
    const cellW = availW / cols;
    const maxAvailH = H - pad * 2 - gap * (rows - 1);
    // Top-aligned: keep each cell at most 2:3 (4x6 ratio) and leave the
    // remaining paper blank at the bottom instead of stretching cells.
    const cellH =
      mode === "a4" && topAligned
        ? Math.min(maxAvailH / rows, cellW * 1.5)
        : maxAvailH / rows;

    for (let i = 0; i < totalSlots; i++) {
      const photo = photos[i % photos.length];
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = pad + col * (cellW + gap);
      const y = pad + row * (cellH + gap);

      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, cellW, cellH);
      ctx.clip();

      const scale =
        fitMode === "cover"
          ? Math.max(cellW / photo.img.width, cellH / photo.img.height)
          : Math.min(cellW / photo.img.width, cellH / photo.img.height);
      const dw = photo.img.width * scale;
      const dh = photo.img.height * scale;
      ctx.drawImage(photo.img, x + (cellW - dw) / 2, y + (cellH - dh) / 2, dw, dh);
      ctx.restore();

      if (showCutLines) {
        ctx.strokeStyle = "rgb(148, 163, 184)";
        ctx.lineWidth = 2;
        ctx.setLineDash([10, 8]);
        ctx.strokeRect(x, y, cellW, cellH);
        ctx.setLineDash([]);
      }
    }
  }, [mode, photos, layout, borderMm, fitMode, topAligned, showCutLines]);

  useEffect(() => {
    renderSheet();
  }, [renderSheet]);

  const exportJpg = () => {
    if (!canvasRef.current || photos.length === 0) return;
    canvasRef.current.toBlob(
      (blob) => {
        if (!blob) {
          setStatusMsg("Could not create the JPG. Try fewer/smaller photos.");
          return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = `${mode}-photo-sheet-300dpi.jpg`;
        link.href = url;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        setStatusMsg("Downloaded 300 DPI JPG print sheet.");
      },
      "image/jpeg",
      0.95
    );
  };

  const exportPdf = (printNow: boolean) => {
    if (!canvasRef.current || photos.length === 0) return;
    try {
    const format = mode === "4x6" ? [101.6, 152.4] : "a4";
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format });
    const wMm = mode === "4x6" ? 101.6 : 210;
    const hMm = mode === "4x6" ? 152.4 : 297;
    pdf.addImage(canvasRef.current.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, wMm, hMm);
    if (printNow) {
      pdf.autoPrint();
      const win = window.open(pdf.output("bloburl"), "_blank", "noopener,noreferrer");
      setStatusMsg(
        win
          ? "Opened calibrated sheet for printing. Print at 100% scale."
          : "Print window was blocked. Allow pop-ups or download the PDF."
      );
    } else {
      pdf.save(`${mode}-photo-sheet.pdf`);
      setStatusMsg("Downloaded true-scale PDF sheet.");
    }
    } catch {
      setStatusMsg("Could not create the PDF. Try downloading the JPG instead.");
    }
  };

  if (photos.length === 0) {
    return (
      <div className="p-6 sm:p-10 bg-[var(--color-surface-muted)]">
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files) loadFiles(e.dataTransfer.files);
          }}
          className="flex flex-col items-center justify-center rounded-[var(--radius-xl)] border-2 border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-6 py-14 text-center"
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-[var(--radius-xl)] bg-[var(--color-surface-strong)] text-[var(--color-accent)]">
            <ImageIcon className="h-7 w-7" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-bold text-[var(--color-text-primary)]">
            {mode === "4x6"
              ? "Upload Photos for 4×6 Print Sheet"
              : "Upload Photos for A4 Print Sheet"}
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-[var(--color-text-secondary)]">
            Drag & drop {mode === "4x6" ? "1 to 6" : "1 to 9"} photos here, browse from device, or
            paste from clipboard (Ctrl + V).
          </p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-5 inline-flex items-center gap-2 rounded-[var(--radius-lg)] bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-on-accent)] shadow-[var(--shadow-2)] hover:bg-[var(--color-accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            Choose Photos (Single or Multiple)
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            className="sr-only"
            onChange={(e) => { if (e.target.files) loadFiles(e.target.files); e.target.value = ""; }}
          />
          {statusMsg && (
            <p role="alert" className="mt-4 text-xs font-semibold text-[var(--color-error-text)]">
              {statusMsg}
            </p>
          )}
          <p className="mt-5 text-xs text-[var(--color-text-muted)]">
            {mode === "4x6"
              ? "Fits 1 Full, 2 Split, 4 Wallets, or 6 Mini Prints • 300 DPI Export"
              : "1 Full A4, 2 A5, 4 Grid, or Custom Multi-Grid • 300 DPI Output"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        if (e.dataTransfer.files) loadFiles(e.dataTransfer.files);
      }}
      className={
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col bg-[var(--color-surface-muted)] overflow-y-auto"
          : "w-full bg-[var(--color-surface-muted)]"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Grid className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
          <span className="text-xs font-semibold text-[var(--color-text-primary)]">
            {mode === "4x6" ? "4×6 Inch Photo Studio (300 DPI)" : "A4 Photo Sheet Studio (300 DPI)"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-strong)]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Photos
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            className="sr-only"
            onChange={(e) => { if (e.target.files) loadFiles(e.target.files); e.target.value = ""; }}
          />
          <button
            type="button"
            onClick={() => setPhotos([])}
            className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-subtle)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </button>
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--color-text-secondary)]"
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            {isFullscreen ? "Exit" : "Fullscreen"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] p-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-2">
              1. Sheet Grid Preset
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {presets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={layout === p.id}
                  onClick={() => setLayout(p.id)}
                  className={`rounded-[var(--radius-md)] px-2.5 py-2 text-xs font-medium border text-left transition-colors ${
                    layout === p.id
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)] hover:bg-[var(--color-surface-strong)]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              2. Photo Fit Mode
            </label>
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
                Fit Entire Photo
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--color-text-primary)] mb-1">
              <span>3. Outer Margin</span>
              <span>{borderMm} mm</span>
            </div>
            <input
              type="range"
              aria-label="Outer margin in millimetres"
              min={0}
              max={15}
              value={borderMm}
              onChange={(e) => setBorderMm(Number(e.target.value))}
              className="w-full accent-[var(--color-accent)]"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={showCutLines}
                onChange={(e) => setShowCutLines(e.target.checked)}
              />
              Show Dashed Cut Guides
            </label>
            {mode === "a4" && (
              <label className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={topAligned}
                  onChange={(e) => setTopAligned(e.target.checked)}
                />
                Top-Aligned Paper Saving
              </label>
            )}
          </div>

          <div>
            <span className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              Loaded Photos ({photos.length})
            </span>
            <div className="grid grid-cols-3 gap-2">
              {photos.map((p) => (
                <div
                  key={p.id}
                  className="relative group rounded-[var(--radius-md)] border border-[var(--color-border-default)] overflow-hidden aspect-square bg-[var(--color-surface-subtle)]"
                >
                  <img src={p.src} alt={p.name} className="h-full w-full object-cover" />
                  <button
                    type="button"
                    aria-label={`Remove ${p.name}`}
                    onClick={() => setPhotos((prev) => prev.filter((item) => item.id !== p.id))}
                    className="absolute top-1 right-1 rounded-full bg-[var(--color-surface-base)]/75 p-1 text-[var(--color-on-accent)] opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col justify-between bg-[var(--color-surface-subtle)] p-4 sm:p-6">
          <div className="flex justify-center py-2">
            <canvas
              ref={canvasRef}
              className="max-h-[460px] w-auto rounded-[var(--radius-lg)] border border-[var(--color-border-default)] shadow-[var(--shadow-1)] bg-[var(--color-surface-muted)]"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border-default)] pt-4">
            <span className="text-xs text-[var(--color-text-muted)]">
              {statusMsg || "Calibrated 300 DPI • 100% In-Browser"}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={exportJpg}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)] hover:bg-[var(--color-surface-strong)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download 300 DPI JPG
              </button>
              <button
                type="button"
                onClick={() => exportPdf(false)}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)] hover:bg-[var(--color-surface-strong)]"
              >
                Download PDF
              </button>
              <button
                type="button"
                onClick={() => exportPdf(true)}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-[var(--color-on-accent)] shadow-[var(--shadow-2)] hover:bg-[var(--color-accent-hover)]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                Print Calibrated Sheet
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
