"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Upload,
  Download,
  Printer,
  RotateCcw,
  Maximize2,
  Minimize2,
  Scale,
} from "lucide-react";
import { jsPDF } from "jspdf";

export function NotaryPhotoWorkspace() {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [headerText, setHeaderText] = useState("NOTARY ATTESTED / AFFIDAVIT");
  const [applicantName, setApplicantName] = useState("");
  const [dateStr, setDateStr] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  });
  const [showSealGuide, setShowSealGuide] = useState(true);
  const [copies, setCopies] = useState<2 | 4 | 6>(4);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const loadPhoto = (file: File) => {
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
      const image = new Image();
      image.onload = () => {
        setImg(image);
        setStatusMsg("");
      };
      image.onerror = () => setStatusMsg("Could not read that image. Try another JPG or PNG.");
      image.src = reader.result as string;
    };
    reader.onerror = () => setStatusMsg("Could not read that file.");
    reader.readAsDataURL(file);
  };

  const renderNotarySheet = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !img) return;
    const W = 2480;
    const H = 3508;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "rgb(255, 255, 255)";
    ctx.fillRect(0, 0, W, H);

    const cardW = 720;
    const cardH = 820;
    const cols = copies === 2 ? 2 : 3;
    const gap = 80;
    const startX = (W - (cols * cardW + (cols - 1) * gap)) / 2;
    const startY = 120;

    for (let i = 0; i < copies; i++) {
      const c = i % cols;
      const r = Math.floor(i / cols);
      const x = startX + c * (cardW + gap);
      const y = startY + r * (cardH + gap);

      // Header Banner
      ctx.fillStyle = "rgb(15, 23, 42)";
      ctx.fillRect(x, y, cardW, 74);
      ctx.fillStyle = "rgb(255, 255, 255)";
      ctx.textAlign = "center";
      ctx.font = "bold 28px sans-serif";
      ctx.fillText(headerText.toUpperCase(), x + cardW / 2, y + 48, cardW - 30);

      // Photo Box with extra right margin for Notary Stamp
      const photoW = showSealGuide ? 460 : 540;
      const photoH = 540;
      const photoX = showSealGuide ? x + 36 : x + Math.round((cardW - photoW) / 2);
      const photoY = y + 98;
      ctx.save();
      ctx.beginPath();
      ctx.rect(photoX, photoY, photoW, photoH);
      ctx.clip();
      const scale = Math.max(photoW / img.width, photoH / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, photoX + (photoW - dw) / 2, photoY + (photoH - dh) / 2, dw, dh);
      ctx.restore();
      ctx.strokeStyle = "rgb(15, 23, 42)";
      ctx.lineWidth = 3;
      ctx.strokeRect(photoX, photoY, photoW, photoH);

      if (showSealGuide) {
        const sealX = photoX + photoW + 24;
        ctx.strokeStyle = "rgb(148, 163, 184)";
        ctx.setLineDash([8, 6]);
        ctx.strokeRect(sealX, photoY, cardW - photoW - 96, photoH);
        ctx.setLineDash([]);
        ctx.save();
        ctx.translate(sealX + 85, photoY + photoH / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = "rgb(100, 116, 139)";
        ctx.font = "600 22px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("NOTARY SEAL & SIGN", 0, 0);
        ctx.restore();
      }

      // Bottom Applicant & Signature Strip
      ctx.fillStyle = "rgb(15, 23, 42)";
      ctx.textAlign = "left";
      ctx.font = "bold 28px sans-serif";
      ctx.fillText(applicantName.trim() || "Name: ____________________", x + 36, y + 690, cardW - 72);
      ctx.fillStyle = "rgb(71, 85, 105)";
      ctx.font = "500 22px sans-serif";
      ctx.fillText(`Date: ${dateStr}   •   Deponent Sign: ______________`, x + 36, y + 738, cardW - 72);

      ctx.strokeStyle = "rgb(203, 213, 225)";
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y, cardW, cardH);
    }
  }, [img, headerText, applicantName, dateStr, showSealGuide, copies]);

  useEffect(() => {
    renderNotarySheet();
  }, [renderNotarySheet]);

  const exportPdf = (printNow: boolean) => {
    if (!canvasRef.current || !img) return;
    try {
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      pdf.addImage(canvasRef.current.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, 210, 297);
      if (printNow) {
        pdf.autoPrint();
        const win = window.open(pdf.output("bloburl"), "_blank", "noopener,noreferrer");
        setStatusMsg(win ? "Opened A4 sheet for printing. Print at 100% scale." : "Print window was blocked. Allow pop-ups or download the PDF.");
      } else {
        pdf.save("notary-photo-a4.pdf");
        setStatusMsg("Downloaded A4 PDF.");
      }
    } catch {
      setStatusMsg("Could not create the PDF. Please try again.");
    }
  };

  if (!img) {
    return (
      <div className="p-6 sm:p-10 bg-[var(--color-surface-muted)]">
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files?.[0]) loadPhoto(e.dataTransfer.files[0]);
          }}
          className="flex flex-col items-center justify-center rounded-[var(--radius-xl)] border-2 border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-6 py-14 text-center"
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-[var(--radius-xl)] bg-[var(--color-surface-strong)] text-[var(--color-accent)]">
            <Scale className="h-7 w-7" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-bold text-[var(--color-text-primary)]">
            Select Portrait for Legal & Notary Attestation
          </h3>
          <p className="mt-1.5 max-w-lg text-sm text-[var(--color-text-secondary)]">
            Lay out affidavit / deed photos with a header banner, signature line, seal
            space, and applicant details for printing.
          </p>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="mt-5 inline-flex items-center gap-2 rounded-[var(--radius-lg)] bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-on-accent)] shadow-[var(--shadow-2)] hover:bg-[var(--color-accent-hover)]"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            Choose Candidate Photo
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) loadPhoto(f); }}
          />
          {statusMsg && (
            <p role="alert" className="mt-4 text-xs font-semibold text-[var(--color-error-text)]">
              {statusMsg}
            </p>
          )}
          <p className="mt-5 text-xs text-[var(--color-text-muted)]">
            Header and seal space are guides only — attestation is done by the notary.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col bg-[var(--color-surface-muted)] overflow-y-auto"
          : "w-full bg-[var(--color-surface-muted)]"
      }
    >
      <div className="flex items-center justify-between border-b border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-4 py-2.5">
        <span className="text-xs font-semibold text-[var(--color-text-primary)]">
          Notary & Legal Attestation Studio (300 DPI A4)
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs"
          >
            <Upload className="h-3.5 w-3.5" /> Change Photo
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            aria-label="Change candidate photo"
            onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) loadPhoto(f); }}
          />
          <button
            type="button"
            onClick={() => setImg(null)}
            className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs"
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            {isFullscreen ? "Exit" : "Fullscreen"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] p-4 space-y-4">
          <div>
            <label htmlFor="notary-header" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
              Court / Notary Header
            </label>
            <input
              id="notary-header"
              type="text"
              value={headerText}
              onChange={(e) => setHeaderText(e.target.value)}
              className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-sm"
            />
          </div>
          <div>
            <label htmlFor="notary-name" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
              Applicant / Deponent Name
            </label>
            <input
              id="notary-name"
              type="text"
              placeholder="Enter applicant name"
              value={applicantName}
              onChange={(e) => setApplicantName(e.target.value)}
              className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-sm"
            />
          </div>
          <div>
            <label htmlFor="notary-date" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
              Attestation Date
            </label>
            <input
              id="notary-date"
              type="date"
              value={dateStr}
              onChange={(e) => setDateStr(e.target.value)}
              className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-sm"
            />
          </div>
          <div>
            <span className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              Copies on Top-Aligned A4
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {([2, 4, 6] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setCopies(n)}
                  className={`rounded-[var(--radius-md)] py-1.5 text-xs font-medium border ${
                    copies === n
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  {n} Copies
                </button>
              ))}
            </div>
          </div>
          <label className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)] cursor-pointer">
            <input
              type="checkbox"
              checked={showSealGuide}
              onChange={(e) => setShowSealGuide(e.target.checked)}
            />
            Include Notary Seal & Stamp Margin Guide
          </label>
        </div>

        <div className="lg:col-span-8 flex flex-col justify-between bg-[var(--color-surface-subtle)] p-4 sm:p-6">
          <div className="flex justify-center py-2">
            <canvas
              ref={canvasRef}
              className="max-h-[450px] w-auto rounded-[var(--radius-lg)] border border-[var(--color-border-default)] shadow-[var(--shadow-1)] bg-[var(--color-surface-muted)]"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-default)] pt-4">
            <span className="text-xs text-[var(--color-text-muted)]">
              {statusMsg || "Top-Saving A4 Layout • 300 DPI sRGB"}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => exportPdf(false)}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)]"
              >
                <Download className="h-4 w-4" /> Download A4 PDF
              </button>
              <button
                type="button"
                onClick={() => exportPdf(true)}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-[var(--color-on-accent)] shadow-[var(--shadow-2)] hover:bg-[var(--color-accent-hover)]"
              >
                <Printer className="h-4 w-4" /> Print Notary Sheet
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
