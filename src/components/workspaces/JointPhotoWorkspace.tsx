"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Upload,
  ArrowLeftRight,
  RotateCcw,
  Download,
  Printer,
  Maximize2,
  Minimize2,
  Users,
} from "lucide-react";
import { jsPDF } from "jspdf";

type DividerStyle = "white" | "boxed" | "seamless";
type SheetPreset = "4-a4" | "8-a4" | "2-4x6" | "single";

const PURPOSE_CHIPS = [
  "Pension / PPO",
  "Ration Card",
  "Marriage Cert",
  "Joint Account",
];

export function JointPhotoWorkspace() {
  const [p1, setP1] = useState<HTMLImageElement | null>(null);
  const [p2, setP2] = useState<HTMLImageElement | null>(null);
  const [names, setNames] = useState("");
  const [purpose, setPurpose] = useState("Joint Account");
  const [dateStr, setDateStr] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  });
  const [divider, setDivider] = useState<DividerStyle>("white");
  const [sheetPreset, setSheetPreset] = useState<SheetPreset>("4-a4");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const p1Ref = useRef<HTMLInputElement | null>(null);
  const p2Ref = useRef<HTMLInputElement | null>(null);

  const loadPerson = (file: File, slot: 1 | 2) => {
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
        if (slot === 1) setP1(img);
        else setP2(img);
        setStatusMsg(`Person ${slot} photo loaded.`);
      };
      img.onerror = () => setStatusMsg("Could not read that image. Try another JPG or PNG.");
      img.src = reader.result as string;
    };
    reader.onerror = () => setStatusMsg("Could not read that file.");
    reader.readAsDataURL(file);
  };

  const drawJointCard = useCallback(
    (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) => {
      ctx.fillStyle = "rgb(255, 255, 255)";
      ctx.fillRect(x, y, w, h);

      const stripH = names.trim() || purpose.trim() || dateStr ? Math.round(h * 0.16) : 0;
      const photoH = h - stripH;
      const gap = divider === "white" ? Math.round(w * 0.025) : divider === "boxed" ? Math.round(w * 0.04) : 0;
      const halfW = (w - gap) / 2;

      const drawSlot = (img: HTMLImageElement | null, sx: number, sy: number, sw: number, sh: number, label: string) => {
        if (img) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(sx, sy, sw, sh);
          ctx.clip();
          const scale = Math.max(sw / img.width, sh / img.height);
          const dw = img.width * scale;
          const dh = img.height * scale;
          ctx.drawImage(img, sx + (sw - dw) / 2, sy + (sh - dh) / 2, dw, dh);
          ctx.restore();
        } else {
          ctx.fillStyle = "rgb(241, 245, 249)";
          ctx.fillRect(sx, sy, sw, sh);
          ctx.fillStyle = "rgb(148, 163, 184)";
          ctx.font = `600 ${Math.max(16, Math.round(sw * 0.09))}px sans-serif`;
          ctx.textAlign = "center";
          ctx.fillText(label, sx + sw / 2, sy + sh / 2);
        }
        if (divider === "boxed") {
          ctx.strokeStyle = "rgb(15, 23, 42)";
          ctx.lineWidth = 3;
          ctx.strokeRect(sx, sy, sw, sh);
        }
      };

      drawSlot(p1, x, y, halfW, photoH, "Person 1");
      drawSlot(p2, x + halfW + gap, y, halfW, photoH, "Person 2");

      if (stripH > 0) {
        ctx.fillStyle = "rgb(255, 255, 255)";
        ctx.fillRect(x, y + photoH, w, stripH);
        ctx.fillStyle = "rgb(15, 23, 42)";
        ctx.textAlign = "center";
        ctx.font = `bold ${Math.max(14, Math.round(stripH * 0.38))}px sans-serif`;
        if (names.trim()) ctx.fillText(names, x + w / 2, y + photoH + stripH * 0.48, w - 20);
        ctx.fillStyle = "rgb(71, 85, 105)";
        ctx.font = `500 ${Math.max(12, Math.round(stripH * 0.28))}px sans-serif`;
        ctx.fillText(`${purpose}${dateStr ? ` • ${dateStr}` : ""}`, x + w / 2, y + photoH + stripH * 0.84, w - 20);
      }

      ctx.strokeStyle = "rgb(203, 213, 225)";
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y, w, h);
    },
    [p1, p2, names, purpose, dateStr, divider]
  );

  const renderPreview = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let W = 2480;
    let H = 3508;
    let cols = 2;
    let rows = 2;

    if (sheetPreset === "8-a4") {
      cols = 2;
      rows = 4;
    } else if (sheetPreset === "2-4x6") {
      W = 1200;
      H = 1800;
      cols = 1;
      rows = 2;
    } else if (sheetPreset === "single") {
      W = 900;
      H = 680;
      cols = 1;
      rows = 1;
    }

    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "rgb(255, 255, 255)";
    ctx.fillRect(0, 0, W, H);

    if (sheetPreset === "single") {
      drawJointCard(ctx, 20, 20, W - 40, H - 40);
      return;
    }

    const cardW = sheetPreset === "2-4x6" ? 1040 : 1020;
    const cardH = sheetPreset === "2-4x6" ? 760 : 740;
    const gapX = 80;
    const gapY = 70;
    const startX = (W - (cols * cardW + (cols - 1) * gapX)) / 2;
    const startY = 90;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        drawJointCard(ctx, startX + c * (cardW + gapX), startY + r * (cardH + gapY), cardW, cardH);
      }
    }
  }, [sheetPreset, drawJointCard]);

  useEffect(() => {
    renderPreview();
  }, [renderPreview]);

  const exportJpg = () => {
    if (!p1 || !p2) {
      setStatusMsg("Upload both persons' photos before downloading.");
      return;
    }
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = `joint-photo-${sheetPreset}.jpg`;
    link.href = canvasRef.current.toDataURL("image/jpeg", 0.95);
    link.click();
    setStatusMsg("Downloaded Joint Photo JPG.");
  };

  const exportPdf = (printNow: boolean) => {
    if (!p1 || !p2) {
      setStatusMsg("Upload both persons' photos before downloading.");
      return;
    }
    if (!canvasRef.current) return;
    try {
      // Single card canvas is 900 x 680 px = 76.2 x 57.6 mm at 300 DPI;
      // it must not be stretched onto a full A4 page.
      const format =
        sheetPreset === "2-4x6" ? [101.6, 152.4] : sheetPreset === "single" ? [76.2, 57.6] : "a4";
      const pdf = new jsPDF({
        orientation: sheetPreset === "single" ? "landscape" : "portrait",
        unit: "mm",
        format,
      });
      const wMm = sheetPreset === "2-4x6" ? 101.6 : sheetPreset === "single" ? 76.2 : 210;
      const hMm = sheetPreset === "2-4x6" ? 152.4 : sheetPreset === "single" ? 57.6 : 297;
      pdf.addImage(canvasRef.current.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, wMm, hMm);
      if (printNow) {
        pdf.autoPrint();
        const win = window.open(pdf.output("bloburl"), "_blank", "noopener,noreferrer");
        setStatusMsg(win ? "Opened print sheet in new tab. Print at 100% scale." : "Print window was blocked. Allow pop-ups or download the PDF.");
      } else {
        pdf.save("joint-photo-sheet.pdf");
        setStatusMsg("Downloaded PDF sheet.");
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
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-primary)]">
          <Users className="h-4 w-4 text-[var(--color-accent)]" />
          Joint Couple Photo Studio (300 DPI)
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
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] p-4 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--color-text-primary)]">
                1. Upload Both Persons
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const t = p1;
                    setP1(p2);
                    setP2(t);
                  }}
                  className="inline-flex items-center gap-1 rounded border border-[var(--color-border-default)] px-2 py-0.5 text-xs"
                >
                  <ArrowLeftRight className="h-3 w-3" /> Swap
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setP1(null);
                    setP2(null);
                  }}
                  className="inline-flex items-center gap-1 rounded border border-[var(--color-border-default)] px-2 py-0.5 text-xs"
                >
                  <RotateCcw className="h-3 w-3" /> Reset
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) loadPerson(f, 1); }}
                onClick={() => p1Ref.current?.click()}
                className="flex flex-col items-center justify-center gap-1 rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] py-3 text-xs font-semibold text-[var(--color-text-primary)] hover:border-[var(--color-accent)]"
              >
                <Upload className="h-4 w-4 text-[var(--color-accent)]" />
                {p1 ? "Change Person 1" : "Person 1 (Left)"}
              </button>
              <button
                type="button"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) loadPerson(f, 2); }}
                onClick={() => p2Ref.current?.click()}
                className="flex flex-col items-center justify-center gap-1 rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] py-3 text-xs font-semibold text-[var(--color-text-primary)] hover:border-[var(--color-accent)]"
              >
                <Upload className="h-4 w-4 text-[var(--color-accent)]" />
                {p2 ? "Change Person 2" : "Person 2 (Right)"}
              </button>
              <input
                ref={p1Ref}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) loadPerson(f, 1); }}
              />
              <input
                ref={p2Ref}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) loadPerson(f, 2); }}
              />
            </div>
          </div>

          <div className="space-y-2.5 border-t border-[var(--color-border-default)] pt-3">
            <span className="block text-xs font-semibold text-[var(--color-text-primary)]">
              2. Names & Purpose Text
            </span>
            <input
              type="text"
              aria-label="Applicant names for bottom strip"
              value={names}
              onChange={(e) => setNames(e.target.value)}
              placeholder="Applicant Names (Bottom Strip)"
              className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-sm text-[var(--color-text-primary)]"
            />
            <div className="flex flex-wrap gap-1.5">
              {PURPOSE_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setPurpose(chip)}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium border ${
                    purpose === chip
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                value={dateStr}
                onChange={(e) => setDateStr(e.target.value)}
                aria-label="Date of photo"
                className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1.5 text-xs text-[var(--color-text-primary)]"
              />
              <select
                value={divider}
                onChange={(e) => setDivider(e.target.value as DividerStyle)}
                aria-label="Divider style"
                className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1.5 text-xs text-[var(--color-text-primary)]"
              >
                <option value="white">White Divider</option>
                <option value="boxed">Boxed Frames</option>
                <option value="seamless">Seamless</option>
              </select>
            </div>
          </div>

          <div className="space-y-2 border-t border-[var(--color-border-default)] pt-3">
            <span className="block text-xs font-semibold text-[var(--color-text-primary)]">
              3. Sheet Paper & Copies
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: "4-a4", label: "4 on A4" },
                { id: "8-a4", label: "8 on A4" },
                { id: "2-4x6", label: "2 on 4×6\"" },
                { id: "single", label: "Single Photo" },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSheetPreset(s.id as SheetPreset)}
                  className={`rounded-[var(--radius-md)] py-1.5 text-xs font-medium border ${
                    sheetPreset === s.id
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between bg-[var(--color-surface-subtle)] p-4 sm:p-6">
          <div className="flex justify-center py-2">
            <canvas
              ref={canvasRef}
              className="max-h-[450px] w-auto rounded-[var(--radius-lg)] border border-[var(--color-border-default)] shadow-[var(--shadow-1)] bg-[var(--color-surface-muted)]"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-default)] pt-4">
            <span className="text-xs text-[var(--color-text-muted)]">
              {statusMsg || "300 DPI sheet • Check names and date before printing"}
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={exportJpg}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)]"
              >
                <Download className="h-4 w-4" /> Download JPG
              </button>
              <button
                type="button"
                onClick={() => exportPdf(false)}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)]"
              >
                Download PDF Sheet
              </button>
              <button
                type="button"
                onClick={() => exportPdf(true)}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-[var(--color-on-accent)] shadow-[var(--shadow-2)] hover:bg-[var(--color-accent-hover)]"
              >
                <Printer className="h-4 w-4" /> Print Joint Sheet
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
