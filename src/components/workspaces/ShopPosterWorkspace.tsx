"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Download, Printer, RotateCcw, Plus, Trash2, Megaphone } from "lucide-react";
import { jsPDF } from "jspdf";

type PosterMode = "poster" | "promo" | "rate";
type ThemeId = "yellow" | "crimson" | "navy" | "emerald" | "bw";

const THEMES: Record<ThemeId, { label: string; bgRgb: string; headerRgb: string; textRgb: string; accentRgb: string }> = {
  yellow: {
    label: "Hazard Yellow / Black",
    bgRgb: "rgb(254, 249, 195)",
    headerRgb: "rgb(15, 23, 42)",
    textRgb: "rgb(15, 23, 42)",
    accentRgb: "rgb(202, 138, 4)",
  },
  crimson: {
    label: "Urgent Crimson / White",
    bgRgb: "rgb(255, 255, 255)",
    headerRgb: "rgb(185, 28, 28)",
    textRgb: "rgb(15, 23, 42)",
    accentRgb: "rgb(220, 38, 38)",
  },
  navy: {
    label: "Executive Navy / Gold",
    bgRgb: "rgb(255, 255, 255)",
    headerRgb: "rgb(30, 58, 138)",
    textRgb: "rgb(15, 23, 42)",
    accentRgb: "rgb(217, 119, 6)",
  },
  emerald: {
    label: "CSC Green / White",
    bgRgb: "rgb(255, 255, 255)",
    headerRgb: "rgb(4, 120, 87)",
    textRgb: "rgb(15, 23, 42)",
    accentRgb: "rgb(16, 185, 129)",
  },
  bw: {
    label: "Laser B&W (Photocopy)",
    bgRgb: "rgb(255, 255, 255)",
    headerRgb: "rgb(15, 23, 42)",
    textRgb: "rgb(15, 23, 42)",
    accentRgb: "rgb(71, 85, 105)",
  },
};

export function ShopPosterWorkspace({ mode = "poster" }: { mode?: PosterMode }) {
  const [theme, setTheme] = useState<ThemeId>(mode === "poster" ? "yellow" : mode === "promo" ? "navy" : "emerald");
  const [orientation, setOrientation] = useState<"portrait" | "landscape">(
    mode === "rate" ? "landscape" : "portrait"
  );
  const [badgeText, setBadgeText] = useState(
    mode === "poster" ? "PUBLIC NOTICE" : mode === "promo" ? "SPECIAL OFFER & SERVICES" : "AUTHORIZED CSC & CYBER CAFE"
  );
  const [headline, setHeadline] = useState(
    mode === "poster"
      ? "STAFF WANTED / URGENT VACANCY"
      : mode === "promo"
      ? "MAA JANKI DIGITAL SEVA KENDRA"
      : "OFFICIAL SERVICE RATE LIST"
  );
  const [subtitle, setSubtitle] = useState(
    mode === "poster"
      ? "Computer Operator & Counter Assistant Required"
      : "Aadhaar • PAN • Passport • Online Forms • Xerox & Lamination"
  );
  const [highlights, setHighlights] = useState(
    "• Fast 5-Minute Passport Photo & PVC Print\n• All Govt Online Forms (RTPS, Ration, Scholarship)\n• Train, Flight & Bus Ticket Booking\n• Cash Withdrawal (AEPS) & Money Transfer"
  );
  const [items, setItems] = useState<{ service: string; price: string }[]>([
    { service: "Passport Photo (8 Copies)", price: "₹40" },
    { service: "PVC ID Card Print", price: "₹50" },
    { service: "B&W / Color Xerox", price: "₹2 / ₹10" },
    { service: "Online Form Filing", price: "₹50 - ₹100" },
    { service: "Resume / Biodata Print", price: "₹30" },
  ]);
  const [footerContact, setFooterContact] = useState(
    "Contact: +91 98765 43210  •  Station Road, Near Bus Stand"
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const renderPoster = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const W = orientation === "portrait" ? 1240 : 1754;
    const H = orientation === "portrait" ? 1754 : 1240;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pal = THEMES[theme];
    ctx.fillStyle = pal.bgRgb;
    ctx.fillRect(0, 0, W, H);

    // Outer thick border
    ctx.strokeStyle = pal.headerRgb;
    ctx.lineWidth = 18;
    ctx.strokeRect(24, 24, W - 48, H - 48);

    // Header banner
    const hdrH = orientation === "portrait" ? 310 : 250;
    ctx.fillStyle = pal.headerRgb;
    ctx.fillRect(24, 24, W - 48, hdrH);

    // Badge
    ctx.fillStyle = pal.accentRgb;
    ctx.fillRect(W / 2 - 220, 56, 440, 52);
    ctx.fillStyle = "rgb(255, 255, 255)";
    ctx.textAlign = "center";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText(badgeText.toUpperCase(), W / 2, 92, 420);

    // Headline
    ctx.font = `bold ${orientation === "portrait" ? 56 : 52}px sans-serif`;
    ctx.fillText(headline.toUpperCase(), W / 2, 188, W - 120);

    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.font = "600 26px sans-serif";
    ctx.fillText(subtitle, W / 2, 248, W - 120);

    const bodyTop = hdrH + 60;
    const bodyBottom = H - 170; // above contact strip
    if (mode === "poster") {
      ctx.textAlign = "left";
      ctx.fillStyle = pal.textRgb;
      const lines = highlights.split("\n").filter((l) => l.trim());
      const step = lines.length ? Math.min(88, (bodyBottom - bodyTop) / lines.length) : 88;
      ctx.font = `600 ${Math.max(18, Math.min(36, step * 0.45))}px sans-serif`;
      let y = bodyTop + step * 0.7;
      lines.forEach((line) => {
        ctx.fillText(line, 90, y, W - 180);
        y += step;
      });
    } else {
      // Rate table — row height shrinks so every row stays above the footer.
      const step = items.length ? Math.min(104, (bodyBottom - bodyTop) / items.length) : 104;
      const rowH = Math.max(28, step - 14);
      let y = bodyTop;
      items.forEach((it, idx) => {
        ctx.fillStyle = idx % 2 === 0 ? "rgb(248, 250, 252)" : "rgb(255, 255, 255)";
        ctx.fillRect(72, y, W - 144, rowH);
        ctx.strokeStyle = "rgb(203, 213, 225)";
        ctx.lineWidth = 2;
        ctx.strokeRect(72, y, W - 144, rowH);

        ctx.textAlign = "left";
        ctx.fillStyle = pal.textRgb;
        ctx.font = `bold ${Math.max(16, Math.min(32, rowH * 0.4))}px sans-serif`;
        ctx.fillText(it.service, 100, y + rowH * 0.65, W - 400);

        ctx.textAlign = "right";
        ctx.fillStyle = pal.headerRgb;
        ctx.font = `bold ${Math.max(16, Math.min(36, rowH * 0.45))}px sans-serif`;
        ctx.fillText(it.price, W - 100, y + rowH * 0.65);

        y += step;
      });
    }

    // Bottom Contact Strip
    ctx.fillStyle = pal.headerRgb;
    ctx.fillRect(24, H - 140, W - 48, 116);
    ctx.fillStyle = "rgb(255, 255, 255)";
    ctx.textAlign = "center";
    ctx.font = "bold 30px sans-serif";
    ctx.fillText(footerContact, W / 2, H - 72, W - 120);
  }, [theme, orientation, badgeText, headline, subtitle, highlights, items, footerContact, mode]);

  useEffect(() => {
    renderPoster();
  }, [renderPoster]);

  const exportPng = () => {
    if (!canvasRef.current) return;
    const a = document.createElement("a");
    a.download = `${mode}-banner.png`;
    a.href = canvasRef.current.toDataURL("image/png");
    a.click();
  };

  const exportPdf = (printNow: boolean) => {
    if (!canvasRef.current) return;
    const pdf = new jsPDF({ orientation, unit: "mm", format: "a4" });
    const wMm = orientation === "portrait" ? 210 : 297;
    const hMm = orientation === "portrait" ? 297 : 210;
    pdf.addImage(canvasRef.current.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, wMm, hMm);
    if (printNow) {
      pdf.autoPrint();
      const win = window.open(pdf.output("bloburl"), "_blank", "noopener,noreferrer");
      if (!win) pdf.save(`${mode}-a4-sheet.pdf`); // popup blocked: download instead of doing nothing
    } else {
      pdf.save(`${mode}-a4-sheet.pdf`);
    }
  };

  return (
    <div className="w-full bg-[var(--color-surface-muted)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-4 py-2.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-primary)]">
          <Megaphone className="h-4 w-4 text-[var(--color-accent)]" />
          {mode === "poster" ? "Pro Poster & Notice Studio" : mode === "promo" ? "Shop Promotion Studio" : "Shop Rate List Studio"}
        </span>
        <button
          type="button"
          onClick={() => setOrientation((o) => (o === "portrait" ? "landscape" : "portrait"))}
          className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Switch to {orientation === "portrait" ? "Landscape" : "Portrait"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] p-4 space-y-3 max-h-[760px] overflow-y-auto">
          <div>
            <span className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              Color Theme
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(THEMES) as ThemeId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTheme(id)}
                  className={`rounded-[var(--radius-md)] px-2.5 py-1 text-xs font-medium border ${
                    theme === id
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  {THEMES[id].label}
                </button>
              ))}
            </div>
          </div>

          <input
            type="text"
            value={badgeText}
            onChange={(e) => setBadgeText(e.target.value)}
            placeholder="Top Badge"
            className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-3 py-1.5 text-xs"
          />
          <input
            type="text"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            placeholder="Main Headline"
            className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-3 py-1.5 text-xs font-semibold"
          />
          <input
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="Subtitle"
            className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-3 py-1.5 text-xs"
          />

          {mode === "poster" ? (
            <textarea
              rows={5}
              value={highlights}
              onChange={(e) => setHighlights(e.target.value)}
              className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-3 py-1.5 text-xs"
            />
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--color-text-primary)]">
                  Services & Rates
                </span>
                <button
                  type="button"
                  onClick={() => setItems((p) => [...p, { service: "New Service", price: "₹50" }])}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-accent)]"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Row
                </button>
              </div>
              {items.map((it, idx) => (
                <div key={idx} className="flex gap-1.5 items-center">
                  <input
                    type="text"
                    value={it.service}
                    onChange={(e) =>
                      setItems((p) =>
                        p.map((x, i) => (i === idx ? { ...x, service: e.target.value } : x))
                      )
                    }
                    className="flex-1 rounded border border-[var(--color-border-default)] px-2 py-1 text-xs"
                  />
                  <input
                    type="text"
                    value={it.price}
                    onChange={(e) =>
                      setItems((p) =>
                        p.map((x, i) => (i === idx ? { ...x, price: e.target.value } : x))
                      )
                    }
                    className="w-24 rounded border border-[var(--color-border-default)] px-2 py-1 text-xs"
                  />
                  <button
                    type="button"
                    aria-label="Remove item"
                    onClick={() => setItems((p) => p.filter((_, i) => i !== idx))}
                    className="p-1 text-[var(--color-text-muted)] hover:text-[var(--color-error-text)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <input
            type="text"
            value={footerContact}
            onChange={(e) => setFooterContact(e.target.value)}
            placeholder="Contact & Address"
            className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-3 py-1.5 text-xs"
          />
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between bg-[var(--color-surface-subtle)] p-4 sm:p-6">
          <div className="flex justify-center py-2">
            <canvas
              ref={canvasRef}
              className="max-h-[450px] w-auto rounded-[var(--radius-lg)] border border-[var(--color-border-default)] shadow-[var(--shadow-1)]"
            />
          </div>
          <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-[var(--color-border-default)] pt-4">
            <button
              type="button"
              onClick={exportPng}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)]"
            >
              Download PNG
            </button>
            <button
              type="button"
              onClick={() => exportPdf(false)}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)]"
            >
              <Download className="h-4 w-4" /> Download A4 PDF (150 DPI)
            </button>
            <button
              type="button"
              onClick={() => exportPdf(true)}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-[var(--color-on-accent)] shadow-[var(--shadow-2)] hover:bg-[var(--color-accent-hover)]"
            >
              <Printer className="h-4 w-4" /> Print A4 Sheet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
