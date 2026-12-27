"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Download,
  Printer,
  Copy,
  Check,
  RotateCcw,
  Maximize2,
  Minimize2,
  Phone,
  ShieldCheck,
} from "lucide-react";
import QRCode from "qrcode";
import { jsPDF } from "jspdf";
import { useShopProfile } from "@/lib/shopProfile";

type TemplateId = "standee" | "glass" | "csc" | "sticker" | "minimal" | "two-a4";
type PreviewTab = "standee" | "two-a4" | "raw";
type ThemeId = "emerald" | "purple" | "blue" | "navy" | "orange" | "maroon" | "dark";
type ErrorLevel = "L" | "M" | "Q" | "H";

const VPA_HANDLES = ["@okaxis", "@okicici", "@paytm", "@ybl", "@okhdfcbank", "@sbi"];

const TEMPLATES: { id: TemplateId; label: string; icon: string }[] = [
  { id: "standee", label: "Counter Standee", icon: "🪪" },
  { id: "glass", label: "Modern Glass", icon: "✨" },
  { id: "csc", label: "Jan Seva / CSC", icon: "🇮🇳" },
  { id: "sticker", label: "3×3 Sticker", icon: "🏷️" },
  { id: "minimal", label: "Minimal QR", icon: "📱" },
  { id: "two-a4", label: "2-on-1 A4", icon: "📑" },
];

const THEMES: Record<
  ThemeId,
  { label: string; qrHex: string; primaryRgb: string; softBgRgb: string; swatchClass: string }
> = {
  emerald: {
    label: "Cyber Emerald",
    qrHex: "#047857",
    primaryRgb: "rgb(16, 185, 129)",
    softBgRgb: "rgb(236, 253, 245)",
    swatchClass: "bg-[rgb(16,185,129)]",
  },
  purple: {
    label: "PhonePe Purple",
    qrHex: "#5b21b6",
    primaryRgb: "rgb(124, 58, 237)",
    softBgRgb: "rgb(245, 243, 255)",
    swatchClass: "bg-[rgb(124,58,237)]",
  },
  blue: {
    label: "Paytm Blue",
    qrHex: "#1d4ed8",
    primaryRgb: "rgb(37, 99, 235)",
    softBgRgb: "rgb(239, 246, 255)",
    swatchClass: "bg-[rgb(37,99,235)]",
  },
  navy: {
    label: "Royal Navy",
    qrHex: "#1e3a8a",
    primaryRgb: "rgb(30, 58, 138)",
    softBgRgb: "rgb(239, 246, 255)",
    swatchClass: "bg-[rgb(30,58,138)]",
  },
  orange: {
    label: "BHIM Orange",
    qrHex: "#c2410c",
    primaryRgb: "rgb(234, 88, 12)",
    softBgRgb: "rgb(255, 247, 237)",
    swatchClass: "bg-[rgb(234,88,12)]",
  },
  maroon: {
    label: "Royal Maroon",
    qrHex: "#881337",
    primaryRgb: "rgb(159, 18, 57)",
    softBgRgb: "rgb(255, 241, 242)",
    swatchClass: "bg-[rgb(159,18,57)]",
  },
  dark: {
    label: "Midnight Slate",
    qrHex: "#0f172a",
    primaryRgb: "rgb(15, 23, 42)",
    softBgRgb: "rgb(248, 250, 252)",
    swatchClass: "bg-[rgb(15,23,42)]",
  },
};

const APP_BADGES = [
  { name: "GPay", colorClass: "text-[rgb(37,99,235)]" },
  { name: "PhonePe", colorClass: "text-[rgb(109,40,217)]" },
  { name: "Paytm", colorClass: "text-[rgb(15,23,42)]" },
  { name: "BHIM", colorClass: "text-[rgb(234,88,12)]" },
  { name: "CRED", colorClass: "text-[rgb(15,23,42)]" },
  { name: "Amazon Pay", colorClass: "text-[rgb(51,65,85)]" },
];

export function PaymentQrWorkspace() {
  const [vpa, setVpa] = useState("");
  const [payeeName, setPayeeName] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const [template, setTemplate] = useState<TemplateId>("standee");
  const [layoutFormat, setLayoutFormat] = useState("Shop Counter Standee (Table Tent 4×6 / A5)");

  const [theme, setTheme] = useState<ThemeId>("emerald");
  const [errorLevel, setErrorLevel] = useState<ErrorLevel>("Q");
  const [dotStyle, setDotStyle] = useState("Smooth Rounded");
  const [cornerEyes, setCornerEyes] = useState("Rounded Squircle");
  const [qrSizePx, setQrSizePx] = useState(220);
  const [quietMargin, setQuietMargin] = useState(20);
  const [centerLogoMode, setCenterLogoMode] = useState<"upi" | "none" | "custom">("upi");
  const [exportRes, setExportRes] = useState<600 | 1200>(600);
  const [customLogoImg, setCustomLogoImg] = useState<HTMLImageElement | null>(null);

  const [topBanner, setTopBanner] = useState("ACCEPT PAYMENTS HERE");
  const [subtitleText, setSubtitleText] = useState("Scan & Pay with Any UPI App");
  const [vleId, setVleId] = useState("");
  const [shopContact, setShopContact] = useState("");
  const { profile, loaded: profileLoaded } = useShopProfile();

  useEffect(() => {
    if (!profileLoaded) return;
    if (profile.upiId) setVpa(profile.upiId);
    if (profile.shopName) setPayeeName(profile.shopName);
    if (profile.phone) setShopContact(profile.phone);
  }, [profileLoaded, profile.upiId, profile.shopName, profile.phone]);
  const [showVerifiedTag, setShowVerifiedTag] = useState(true);
  const [showAppsStrip, setShowAppsStrip] = useState(true);
  const [showThankYouFooter, setShowThankYouFooter] = useState(true);

  const [previewTab, setPreviewTab] = useState<PreviewTab>("standee");
  const [zoom, setZoom] = useState(100);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  const logoInputRef = useRef<HTMLInputElement | null>(null);
  const [formError, setFormError] = useState("");
  const isValidVpa = /^[\w.-]+@[\w.-]+$/.test(vpa.trim());
  const amountNum = amount.trim() ? Number(amount) : NaN;
  const amountError = amount.trim()
    ? !Number.isFinite(amountNum) || amountNum <= 0
      ? "Fixed amount must be more than ₹0, or leave it blank for any amount."
      : amountNum > 100000
      ? "Fixed amount looks too large for a counter QR (over ₹1,00,000) — check the amount."
      : ""
    : "";
  const validationError = !isValidVpa
    ? "Enter your own valid UPI ID (e.g. yourshop@okaxis) — no QR is generated until you enter it."
    : !payeeName.trim()
    ? "Enter the payee / shop name."
    : amountError;
  const activeTheme = THEMES[theme];

  const upiUri = (() => {
    const parts = [
      `pa=${encodeURIComponent(vpa.trim())}`,
      `pn=${encodeURIComponent(payeeName.trim())}`,
    ];
    if (amount.trim() && Number.isFinite(amountNum) && amountNum > 0) {
      parts.push(`am=${amountNum.toFixed(2)}`);
    }
    parts.push("cu=INR");
    if (note.trim()) parts.push(`tn=${encodeURIComponent(note.trim().slice(0, 80))}`);
    return `upi://pay?${parts.join("&")}`;
  })();

  useEffect(() => {
    if (validationError) {
      setQrDataUrl("");
      return;
    }
    let cancelled = false;
    QRCode.toDataURL(upiUri, {
      width: exportRes,
      margin: Math.max(1, Math.round(quietMargin / 10)),
      errorCorrectionLevel: errorLevel,
      color: { dark: activeTheme.qrHex, light: "#ffffff" },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) {
          setQrDataUrl("");
          setFormError("Could not generate the QR code — shorten the payee name or note and retry.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [upiUri, exportRes, quietMargin, errorLevel, activeTheme.qrHex, validationError]);

  const appendHandle = (handle: string) => {
    const prefix = vpa.split("@")[0].trim();
    if (prefix) setVpa(`${prefix}${handle}`);
  };

  const resetAll = () => {
    setVpa("");
    setPayeeName("");
    setAmount("");
    setNote("");
    setVleId("");
    setShopContact("");
    setFormError("");
    setTemplate("standee");
    setTheme("emerald");
    setPreviewTab("standee");
    setZoom(100);
  };

  const copyUpiLink = async () => {
    if (!guardValid()) return;
    try {
      await navigator.clipboard.writeText(upiUri);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      setFormError("Copy failed — copy the UPI link shown below the preview manually.");
    }
  };

  const renderExportCanvas = useCallback(async () => {
    // Regenerate the QR at print resolution so exports are not an upscaled preview.
    const exportQrUrl = await QRCode.toDataURL(upiUri, {
      width: 1400,
      margin: Math.max(1, Math.round(quietMargin / 10)),
      errorCorrectionLevel: errorLevel,
      color: { dark: activeTheme.qrHex, light: "#ffffff" },
    }).catch(() => qrDataUrl);
    const canvas = document.createElement("canvas");
    const isTwoA4 = previewTab === "two-a4" || template === "two-a4";
    const isSticker = template === "sticker";
    const isRaw = previewTab === "raw" || template === "minimal";

    const drawOneCard = async (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number
    ) => {
      ctx.fillStyle = "rgb(255, 255, 255)";
      ctx.fillRect(x, y, w, h);

      // Soft top tint
      const grad = ctx.createLinearGradient(x, y, x, y + h * 0.25);
      grad.addColorStop(0, activeTheme.softBgRgb);
      grad.addColorStop(1, "rgb(255, 255, 255)");
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, h * 0.25);

      ctx.strokeStyle = activeTheme.primaryRgb;
      ctx.lineWidth = 4;
      ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);

      if (isRaw) {
        if (exportQrUrl) {
          const img = await new Promise<HTMLImageElement>((res) => {
            const i = new Image();
            i.onload = () => res(i);
            i.src = exportQrUrl;
          });
          const qs = Math.min(w, h) * 0.72;
          ctx.drawImage(img, x + (w - qs) / 2, y + (h - qs) / 2 - 20, qs, qs);
        }
        ctx.fillStyle = "rgb(15, 23, 42)";
        ctx.textAlign = "center";
        ctx.font = `bold ${Math.round(w * 0.045)}px sans-serif`;
        ctx.fillText(payeeName, x + w / 2, y + h - 54, w - 40);
        ctx.fillStyle = "rgb(71, 85, 105)";
        ctx.font = `600 ${Math.round(w * 0.032)}px sans-serif`;
        ctx.fillText(`UPI ID: ${vpa}`, x + w / 2, y + h - 24, w - 40);
        return;
      }

      // Top pill
      const pillW = Math.round(w * 0.56);
      const pillH = Math.round(h * 0.046);
      ctx.fillStyle = activeTheme.primaryRgb;
      ctx.fillRect(x + (w - pillW) / 2, y + h * 0.045, pillW, pillH);
      ctx.fillStyle = "rgb(255, 255, 255)";
      ctx.textAlign = "center";
      ctx.font = `bold ${Math.round(w * 0.027)}px sans-serif`;
      ctx.fillText(`⚡ ${topBanner}`, x + w / 2, y + h * 0.075, pillW - 16);

      // Shop Name + Contact + VLE
      ctx.fillStyle = "rgb(15, 23, 42)";
      ctx.font = `bold ${Math.round(w * 0.052)}px sans-serif`;
      ctx.fillText(payeeName, x + w / 2, y + h * 0.145, w - 60);

      ctx.fillStyle = "rgb(71, 85, 105)";
      ctx.font = `600 ${Math.round(w * 0.029)}px sans-serif`;
      ctx.fillText(shopContact, x + w / 2, y + h * 0.18, w - 60);

      if (vleId.trim()) {
        ctx.fillStyle = "rgb(241, 245, 249)";
        ctx.fillRect(x + w * 0.3, y + h * 0.2, w * 0.4, h * 0.036);
        ctx.fillStyle = "rgb(51, 65, 85)";
        ctx.font = `bold ${Math.round(w * 0.024)}px sans-serif`;
        ctx.fillText(vleId, x + w / 2, y + h * 0.224, w * 0.38);
      }

      // QR Box
      const qs = Math.round(w * 0.54);
      const qx = x + (w - qs) / 2;
      const qy = y + h * 0.265;
      ctx.fillStyle = "rgb(255, 255, 255)";
      ctx.fillRect(qx - 16, qy - 16, qs + 32, qs + 70);
      ctx.strokeStyle = "rgb(226, 232, 240)";
      ctx.lineWidth = 2;
      ctx.strokeRect(qx - 16, qy - 16, qs + 32, qs + 70);

      if (exportQrUrl) {
        const img = await new Promise<HTMLImageElement>((res) => {
          const i = new Image();
          i.onload = () => res(i);
          i.src = exportQrUrl;
        });
        ctx.drawImage(img, qx, qy, qs, qs);
      }

      if (centerLogoMode === "upi") {
        const cx = qx + qs / 2;
        const cy = qy + qs / 2;
        ctx.beginPath();
        ctx.arc(cx, cy, qs * 0.12, 0, Math.PI * 2);
        ctx.fillStyle = "rgb(255, 255, 255)";
        ctx.fill();
        ctx.strokeStyle = "rgb(226, 232, 240)";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "rgb(15, 23, 42)";
        ctx.font = `bold ${Math.round(qs * 0.09)}px sans-serif`;
        ctx.fillText("UPI", cx, cy + qs * 0.032);
      } else if (centerLogoMode === "custom" && customLogoImg) {
        const ls = qs * 0.22;
        ctx.fillStyle = "rgb(255, 255, 255)";
        ctx.fillRect(qx + (qs - ls) / 2 - 4, qy + (qs - ls) / 2 - 4, ls + 8, ls + 8);
        ctx.drawImage(customLogoImg, qx + (qs - ls) / 2, qy + (qs - ls) / 2, ls, ls);
      }

      if (showVerifiedTag) {
        ctx.fillStyle = activeTheme.qrHex;
        ctx.font = `bold ${Math.round(w * 0.026)}px sans-serif`;
        ctx.fillText("✓ UPI Merchant Counter", x + w / 2, qy + qs + 34, qs);
      }

      // VPA Pill
      const vpaY = qy + qs + 72;
      ctx.fillStyle = "rgb(248, 250, 252)";
      ctx.fillRect(x + w * 0.12, vpaY, w * 0.76, h * 0.055);
      ctx.fillStyle = "rgb(15, 23, 42)";
      ctx.font = `bold ${Math.round(w * 0.032)}px sans-serif`;
      ctx.fillText(`UPI ID: ${vpa}`, x + w / 2, vpaY + h * 0.036, w * 0.72);

      if (amount.trim() && Number(amount) > 0) {
        ctx.fillStyle = activeTheme.qrHex;
        ctx.font = `bold ${Math.round(w * 0.04)}px sans-serif`;
        ctx.fillText(`Amount: ₹${Number(amount).toFixed(2)}`, x + w / 2, vpaY + h * 0.092, w - 60);
      }

      if (showAppsStrip) {
        ctx.fillStyle = "rgb(100, 116, 139)";
        ctx.font = `bold ${Math.round(w * 0.022)}px sans-serif`;
        ctx.fillText(subtitleText.toUpperCase(), x + w / 2, y + h * 0.84, w - 40);
        ctx.fillStyle = "rgb(51, 65, 85)";
        ctx.font = `bold ${Math.round(w * 0.025)}px sans-serif`;
        ctx.fillText("GPay  •  PhonePe  •  Paytm  •  BHIM  •  CRED", x + w / 2, y + h * 0.88, w - 40);
      }

      if (showThankYouFooter) {
        ctx.fillStyle = "rgb(148, 163, 184)";
        ctx.font = `500 ${Math.round(w * 0.022)}px sans-serif`;
        ctx.fillText("Thank You for Visiting! • Powered by Cyber Cafe Tools", x + w / 2, y + h * 0.955, w - 40);
      }
    };

    if (isTwoA4) {
      canvas.width = 3508; // A4 landscape @ ~300 DPI
      canvas.height = 2480;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "rgb(255, 255, 255)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await drawOneCard(ctx, 120, 120, 1520, 2240);
      ctx.strokeStyle = "rgb(148, 163, 184)";
      ctx.lineWidth = 3;
      ctx.setLineDash([14, 10]);
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2, 50);
      ctx.lineTo(canvas.width / 2, canvas.height - 50);
      ctx.stroke();
      ctx.setLineDash([]);
      await drawOneCard(ctx, 1868, 120, 1520, 2240);
    } else if (isSticker) {
      canvas.width = 2480; // A4 portrait @ ~300 DPI
      canvas.height = 3508;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "rgb(255, 255, 255)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          await drawOneCard(ctx, 120 + c * 760, 140 + r * 1090, 720, 1040);
        }
      }
    } else {
      canvas.width = 1654; // 140mm wide in the A4 PDF @ ~300 DPI
      canvas.height = 2357;
      const ctx = canvas.getContext("2d")!;
      await drawOneCard(ctx, 0, 0, 1654, 2357);
    }
    return canvas;
  }, [
    previewTab,
    template,
    activeTheme,
    qrDataUrl,
    upiUri,
    quietMargin,
    errorLevel,
    payeeName,
    vpa,
    topBanner,
    shopContact,
    vleId,
    centerLogoMode,
    customLogoImg,
    showVerifiedTag,
    amount,
    showAppsStrip,
    subtitleText,
    showThankYouFooter,
  ]);

  const guardValid = () => {
    if (validationError) {
      setFormError(validationError);
      return false;
    }
    setFormError("");
    return true;
  };

  const downloadPng = async () => {
    if (!guardValid()) return;
    const c = await renderExportCanvas();
    const a = document.createElement("a");
    a.download = `upi-standee-${payeeName.trim().replace(/[^a-zA-Z0-9]+/g, "_") || "shop"}.png`;
    a.href = c.toDataURL("image/png");
    a.click();
  };

  const downloadQrOnly = () => {
    if (!guardValid() || !qrDataUrl) return;
    const a = document.createElement("a");
    a.download = `raw-upi-qr-${vpa.trim().replace(/[^a-zA-Z0-9@._-]+/g, "-")}.png`;
    a.href = qrDataUrl;
    a.click();
  };

  const exportPdf = async (printNow: boolean) => {
    if (!guardValid()) return;
    const c = await renderExportCanvas();
    const isTwoA4 = previewTab === "two-a4" || template === "two-a4";
    const isSticker = template === "sticker";
    const pdf = new jsPDF({
      orientation: isTwoA4 ? "landscape" : "portrait",
      unit: "mm",
      format: "a4",
    });
    if (isTwoA4) {
      pdf.addImage(c.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, 297, 210);
    } else if (isSticker) {
      pdf.addImage(c.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, 210, 297);
    } else {
      pdf.addImage(c.toDataURL("image/jpeg", 0.95), "JPEG", 35, 20, 140, 199);
    }
    if (printNow) {
      pdf.autoPrint();
      const win = window.open(pdf.output("bloburl"), "_blank", "noopener,noreferrer");
      if (!win) pdf.save(`upi-standee-${payeeName.trim().replace(/[^a-zA-Z0-9]+/g, "_") || "shop"}.pdf`);
    } else {
      pdf.save(`upi-standee-${payeeName.trim().replace(/[^a-zA-Z0-9]+/g, "_") || "shop"}.pdf`);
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
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT SIDEBAR (4-Step Controls + Sticky Export Footer) */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] flex flex-col justify-between bg-[var(--color-surface-muted)]">
          <div className="p-4 space-y-5 max-h-[760px] overflow-y-auto">
            {/* Step 1: UPI Account Details */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[var(--color-surface-strong)] text-[var(--color-accent)] text-[11px] font-extrabold flex items-center justify-center">
                    1
                  </span>
                  <span className="text-xs font-bold text-[var(--color-text-primary)]">
                    UPI Account Details
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={resetAll}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--color-accent)] hover:underline"
                  >
                    <RotateCcw className="h-3 w-3" /> Reset
                  </button>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-bold text-[var(--color-text-primary)]">
                    UPI ID / VPA <span className="text-[var(--color-error-text)]">*</span>
                  </label>
                  {isValidVpa && (
                    <span className="rounded-full bg-[var(--color-surface-strong)] border border-[var(--color-border-accent)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-accent)]">
                      ✓ Valid VPA
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  value={vpa}
                  placeholder="e.g. yourshop@okaxis"
                  onChange={(e) => setVpa(e.target.value)}
                  className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-3 py-2 text-xs text-[var(--color-text-primary)]"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {VPA_HANDLES.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => appendHandle(h)}
                    className="rounded-full border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]"
                  >
                    {h}
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[var(--color-text-primary)] mb-1">
                  Payee / Business / Shop Name <span className="text-[var(--color-error-text)]">*</span>
                </label>
                <input
                  type="text"
                  value={payeeName}
                  placeholder="e.g. Sharma Cyber Cafe"
                  onChange={(e) => setPayeeName(e.target.value)}
                  className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-3 py-2 text-xs text-[var(--color-text-primary)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-[var(--color-text-primary)] mb-1">
                    Fixed Amount (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Optional"
                    className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[var(--color-text-primary)] mb-1">
                    Transaction Note
                  </label>
                  <input
                    type="text"
                    value={note}
                    placeholder="e.g. Counter Payment"
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {(validationError || formError) && (
              <p role="alert" className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-3 py-2 text-[11px] font-semibold text-[var(--color-error-text)]">
                {formError || validationError}
              </p>
            )}
            <p className="text-[11px] text-[var(--color-text-muted)]">
              The QR encodes exactly the UPI link shown below the preview. Always test-scan the
              printed standee with a UPI app and confirm the payee name before putting it on the counter.
              {centerLogoMode !== "none" && (errorLevel === "L" || errorLevel === "M")
                ? " A center logo with L/M error correction may not scan — use Q or H."
                : ""}
            </p>

            {/* Step 2: Template & Print Format */}
            <div className="space-y-2.5 border-t border-[var(--color-border-default)] pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-[var(--color-surface-strong)] text-[var(--color-accent)] text-[11px] font-extrabold flex items-center justify-center">
                    2
                  </span>
                  <span className="text-xs font-bold text-[var(--color-text-primary)]">
                    Template & Print Format
                  </span>
                </div>
                <span className="rounded bg-[var(--color-surface-subtle)] border border-[var(--color-border-default)] px-2 py-0.5 text-[10px] font-semibold text-[var(--color-text-muted)]">
                  Standee
                </span>
              </div>

              <span className="block text-[11px] font-semibold text-[var(--color-text-secondary)]">
                Quick Template Presets
              </span>
              <div className="flex flex-wrap gap-1.5">
                {TEMPLATES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setTemplate(t.id);
                      if (t.id === "two-a4") { setPreviewTab("two-a4"); setLayoutFormat("2-on-1 A4 Dual Counter Sheet"); }
                      else if (t.id === "minimal") { setPreviewTab("raw"); setLayoutFormat("Minimal Raw QR Export"); }
                      else if (t.id === "sticker") { setPreviewTab("standee"); setLayoutFormat("3×3 Mini Desk Sticker Sheet"); }
                      else if (t.id === "glass") { setPreviewTab("standee"); setTheme("purple"); setTopBanner("SCAN & PAY"); }
                      else if (t.id === "csc") { setPreviewTab("standee"); setTheme("emerald"); setTopBanner("JAN SEVA KENDRA"); setSubtitleText("Scan & Pay with Any UPI App"); }
                      else { setPreviewTab("standee"); setLayoutFormat("Shop Counter Standee (Table Tent 4×6 / A5)"); }
                    }}
                    className={`rounded-[var(--radius-md)] px-2.5 py-1.5 text-[11px] font-semibold border flex items-center gap-1.5 ${
                      template === t.id
                        ? "bg-[var(--color-accent-bright)] text-[var(--color-on-accent)] border-[var(--color-accent-bright)] shadow-xs"
                        : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)] hover:bg-[var(--color-surface-subtle)]"
                    }`}
                  >
                    <span>{t.icon}</span>
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[var(--color-text-primary)] mb-1">
                  All Layout Formats
                </label>
                <select
                  value={layoutFormat}
                  onChange={(e) => {
                    setLayoutFormat(e.target.value);
                    if (e.target.value.startsWith("2-on-1")) { setTemplate("two-a4"); setPreviewTab("two-a4"); }
                    else if (e.target.value.startsWith("3×3")) { setTemplate("sticker"); setPreviewTab("standee"); }
                    else if (e.target.value.startsWith("Minimal")) { setTemplate("minimal"); setPreviewTab("raw"); }
                    else { setTemplate("standee"); setPreviewTab("standee"); }
                  }}
                  className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs text-[var(--color-text-primary)]"
                >
                  <option>Shop Counter Standee (Table Tent 4×6 / A5)</option>
                  <option>2-on-1 A4 Dual Counter Sheet</option>
                  <option>3×3 Mini Desk Sticker Sheet</option>
                  <option>Minimal Raw QR Export</option>
                </select>
              </div>
            </div>

            {/* Step 3: Theme & QR Customization */}
            <div className="space-y-3 border-t border-[var(--color-border-default)] pt-4">
              <div className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-full bg-[var(--color-surface-strong)] text-[var(--color-accent)] text-[11px] font-extrabold flex items-center justify-center">
                  3
                </span>
                <span className="text-xs font-bold text-[var(--color-text-primary)]">
                  Theme & QR Customization
                </span>
              </div>

              <div>
                <span className="block text-[11px] font-bold text-[var(--color-text-primary)] mb-1.5">
                  Accent Color Theme
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {(Object.keys(THEMES) as ThemeId[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      title={THEMES[id].label}
                      onClick={() => setTheme(id)}
                      className={`h-6 w-6 rounded-full ${THEMES[id].swatchClass} transition-transform ${
                        theme === id ? "ring-2 ring-offset-2 ring-[var(--color-accent)] scale-110" : ""
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1">
                    Theme Preset
                  </label>
                  <select
                    value={theme}
                    onChange={(e) => setTheme(e.target.value as ThemeId)}
                    className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1.5 text-xs"
                  >
                    {(Object.keys(THEMES) as ThemeId[]).map((id) => (
                      <option key={id} value={id}>
                        ⚡ {THEMES[id].label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1">
                    Error Correction
                  </label>
                  <select
                    value={errorLevel}
                    onChange={(e) => setErrorLevel(e.target.value as ErrorLevel)}
                    className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1.5 text-xs"
                  >
                    <option value="Q">Q (Logo Safe)</option>
                    <option value="H">H (High 30%)</option>
                    <option value="M">M (Medium)</option>
                    <option value="L">L (Compact)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1">
                    QR Dot Style (square only)
                  </label>
                  <select
                    value={dotStyle}
                    disabled
                    title="QR modules stay square for reliable scanning"
                    onChange={(e) => setDotStyle(e.target.value)}
                    className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1.5 text-xs"
                  >
                    <option>Smooth Rounded</option>
                    <option>Classic Square</option>
                    <option>Crisp Dots</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1">
                    Corner Eyes (square only)
                  </label>
                  <select
                    value={cornerEyes}
                    disabled
                    title="QR modules stay square for reliable scanning"
                    onChange={(e) => setCornerEyes(e.target.value)}
                    className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1.5 text-xs"
                  >
                    <option>Rounded Squircle</option>
                    <option>Sharp Square</option>
                    <option>Soft Circle</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-bold mb-1">
                  <span>QR Display Size</span>
                  <span className="text-[var(--color-accent)]">{qrSizePx} px</span>
                </div>
                <input
                  type="range"
                  min={160}
                  max={260}
                  value={qrSizePx}
                  onChange={(e) => setQrSizePx(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent-bright)]"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-bold mb-1">
                  <span>QR Quiet Margin</span>
                  <span className="text-[var(--color-accent)]">{quietMargin} px</span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={36}
                  value={quietMargin}
                  onChange={(e) => setQuietMargin(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent-bright)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1">
                    Center Brand Logo
                  </label>
                  <select
                    value={centerLogoMode}
                    onChange={(e) => {
                      const v = e.target.value as "upi" | "none" | "custom";
                      setCenterLogoMode(v);
                      if (v === "custom") logoInputRef.current?.click();
                    }}
                    className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1.5 text-xs"
                  >
                    <option value="upi">🇮🇳 Standard UPI Logo</option>
                    <option value="custom">📁 Upload Custom Logo</option>
                    <option value="none">No Center Logo</option>
                  </select>
                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      e.target.value = "";
                      if (!f) { setCenterLogoMode("upi"); return; }
                      if (!f.type.startsWith("image/")) {
                        setFormError("Center logo must be an image file (JPG/PNG).");
                        setCenterLogoMode("upi");
                        return;
                      }
                      const reader = new FileReader();
                      reader.onload = () => {
                        const img = new Image();
                        img.onload = () => setCustomLogoImg(img);
                        img.src = reader.result as string;
                      };
                      reader.readAsDataURL(f);
                    }}
                  />
                </div>
                <div>
                  <label className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1">
                    Export Resolution
                  </label>
                  <select
                    value={exportRes}
                    onChange={(e) => setExportRes(Number(e.target.value) as 600 | 1200)}
                    className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1.5 text-xs"
                  >
                    <option value={600}>HD Print (600 px)</option>
                    <option value={1200}>Ultra HD (1200 px)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Step 4: Standee Text & Badges */}
            <div className="space-y-2.5 border-t border-[var(--color-border-default)] pt-4">
              <div className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-full bg-[var(--color-surface-strong)] text-[var(--color-accent)] text-[11px] font-extrabold flex items-center justify-center">
                  4
                </span>
                <span className="text-xs font-bold text-[var(--color-text-primary)]">
                  Standee Text & Badges
                </span>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[var(--color-text-primary)] mb-1">
                  Top Banner Heading
                </label>
                <input
                  type="text"
                  value={topBanner}
                  onChange={(e) => setTopBanner(e.target.value)}
                  className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-3 py-1.5 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[var(--color-text-primary)] mb-1">
                  Subtitle / Instruction
                </label>
                <input
                  type="text"
                  value={subtitleText}
                  onChange={(e) => setSubtitleText(e.target.value)}
                  className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-3 py-1.5 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-[var(--color-text-primary)] mb-1">
                    GST / VLE / Shop ID
                  </label>
                  <input
                    type="text"
                    value={vleId}
                    placeholder="Optional — e.g. VLE ID: CSC-12345"
                    onChange={(e) => setVleId(e.target.value)}
                    className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[var(--color-text-primary)] mb-1">
                    Shop Contact
                  </label>
                  <input
                    type="text"
                    value={shopContact}
                    placeholder="Optional — e.g. +91 98765 43210"
                    onChange={(e) => setShopContact(e.target.value)}
                    className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-1">
                {[
                  {
                    label: "Show Merchant Tag (printed text only — not a verification)",
                    val: showVerifiedTag,
                    set: setShowVerifiedTag,
                  },
                  {
                    label: "Show Accepted UPI Apps Strip",
                    val: showAppsStrip,
                    set: setShowAppsStrip,
                  },
                  {
                    label: "Show Thank You Footer",
                    val: showThankYouFooter,
                    set: setShowThankYouFooter,
                  },
                ].map((tog) => (
                  <label key={tog.label} className="flex items-center gap-2.5 text-xs font-semibold text-[var(--color-text-primary)] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={tog.val}
                      onChange={(e) => tog.set(e.target.checked)}
                      className="h-4 w-4 accent-[var(--color-accent-bright)] rounded"
                    />
                    {tog.label}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Sidebar Export Footer */}
          <div className="border-t border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--color-text-primary)]">
                  EXPORT &amp; PRINT
                </p>
                <p className="text-[10px] text-[var(--color-text-muted)]">
                  Direct 300 DPI standee output
                </p>
              </div>
              <span className="rounded bg-[var(--color-surface-strong)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-accent)]">
                300 DPI
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={downloadPng}
                disabled={Boolean(validationError)}
                className="disabled:opacity-50 disabled:pointer-events-none rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] py-1.5 text-xs font-bold text-[var(--color-text-primary)]"
              >
                🖼️ PNG
              </button>
              <button
                type="button"
                onClick={() => exportPdf(false)}
                disabled={Boolean(validationError)}
                className="disabled:opacity-50 disabled:pointer-events-none rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] py-1.5 text-xs font-bold text-[var(--color-text-primary)]"
              >
                📄 PDF
              </button>
              <button
                type="button"
                onClick={() => exportPdf(true)}
                disabled={Boolean(validationError)}
                className="disabled:opacity-50 disabled:pointer-events-none rounded-[var(--radius-md)] bg-[var(--color-accent-bright)] hover:bg-[var(--color-accent-hover)] py-1.5 text-xs font-bold text-[var(--color-on-accent)] shadow-xs"
              >
                🖨️ Print Sheet
              </button>
            </div>
            <div className="flex items-center justify-between pt-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={downloadQrOnly}
                disabled={Boolean(validationError)}
                className="text-[var(--color-accent)] hover:underline disabled:opacity-50 disabled:pointer-events-none"
              >
                💾 QR Only (PNG)
              </button>
              <button
                type="button"
                onClick={copyUpiLink}
                disabled={Boolean(validationError)}
                className="text-[var(--color-text-secondary)] hover:underline disabled:opacity-50 disabled:pointer-events-none inline-flex items-center gap-1"
              >
                {copiedLink ? <Check className="h-3 w-3 text-[var(--color-accent)]" /> : <Copy className="h-3 w-3" />}
                {copiedLink ? "Copied Link!" : "Copy UPI Link"}
              </button>
              <button
                type="button"
                onClick={() => setZoom(100)}
                className="text-[var(--color-text-secondary)] hover:underline"
              >
                ↺ Fit View
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT DOTTED STUDIO PLATEN */}
        <div
          style={{
            backgroundImage: "radial-gradient(var(--color-border-strong) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
          className="lg:col-span-7 flex flex-col justify-between bg-[var(--color-surface-subtle)]/80"
        >
          {/* Top Canvas Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[var(--color-border-default)] bg-[var(--color-surface-muted)]/90">
            <div className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2 py-1">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(70, z - 10))}
                className="px-1.5 text-xs font-bold"
              >
                −
              </button>
              <span className="text-xs font-bold px-1">{zoom}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(125, z + 10))}
                className="px-1.5 text-xs font-bold"
              >
                +
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] p-1">
              {(
                [
                  { id: "standee", label: "🪪 Standee Card" },
                  { id: "two-a4", label: "📑 2-on-1 A4 Sheet" },
                  { id: "raw", label: "📱 Raw QR Code" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPreviewTab(tab.id)}
                  className={`rounded-[var(--radius-sm)] px-2.5 py-1 text-[11px] font-bold transition-colors ${
                    previewTab === tab.id
                      ? "bg-[var(--color-surface-muted)] text-[var(--color-text-primary)] shadow-xs"
                      : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsFullscreen((v) => !v)}
              className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-[11px] font-semibold"
            >
              {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              {isFullscreen ? "Exit" : "Full Screen"}
            </button>
          </div>

          {/* Center Preview Area */}
          <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-8 overflow-auto">
            {previewTab === "raw" || template === "minimal" ? (
              <div
                style={{ transform: `scale(${zoom / 100})`, transformOrigin: "center" }}
                className="rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] p-6 text-center shadow-lg transition-transform"
              >
                <div className="relative inline-flex items-center justify-center">
                  {qrDataUrl && (
                    <img
                      src={qrDataUrl}
                      alt={`Raw UPI QR for ${vpa}`}
                      style={{
                        width: `${qrSizePx}px`,
                        height: `${qrSizePx}px`,
                      }}
                      className="block rounded-md"
                    />
                  )}
                  {centerLogoMode === "upi" && (
                    <span className="absolute flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] text-xs font-black text-[var(--color-text-primary)] shadow-xs">
                      UPI
                    </span>
                  )}
                  {qrDataUrl && centerLogoMode === "custom" && customLogoImg && (
                    <img
                      src={customLogoImg.src}
                      alt="Center logo"
                      className="absolute h-12 w-12 rounded-md bg-[var(--color-surface-muted)] p-0.5 object-contain shadow-xs"
                    />
                  )}
                </div>
                <p className="mt-3 text-xs font-semibold text-[var(--color-text-secondary)]">
                  {vpa}
                </p>
              </div>
            ) : previewTab === "two-a4" || template === "two-a4" ? (
              <div
                style={{ transform: `scale(${zoom / 100})`, transformOrigin: "center" }}
                className="flex flex-col items-center transition-transform"
              >
                <div className="flex flex-col sm:flex-row items-stretch justify-center gap-4">
                  {[0, 1].map((slotIdx) => (
                    <React.Fragment key={slotIdx}>
                      {slotIdx === 1 && (
                        <div className="hidden sm:flex flex-col items-center justify-center px-1 select-none">
                          <div className="h-full border-l-2 border-dashed border-[var(--color-border-strong)] relative flex items-center justify-center">
                            <span
                              style={{ writingMode: "vertical-rl" }}
                              className="rotate-180 bg-[var(--color-surface-subtle)] px-1 py-2 text-[10px] font-semibold text-[var(--color-text-muted)] whitespace-nowrap"
                            >
                              ✂ -- Cut along line to separate 2 standees -- ✂
                            </span>
                          </div>
                        </div>
                      )}
                      <div
                        style={{
                          borderColor: activeTheme.primaryRgb,
                          backgroundImage: `linear-gradient(180deg, ${activeTheme.softBgRgb} 0%, rgb(255,255,255) 28%)`,
                        }}
                        className="w-[270px] rounded-[18px] border-2 bg-[var(--color-surface-muted)] p-4 text-center shadow-md"
                      >
                        <span
                          style={{ backgroundColor: activeTheme.primaryRgb }}
                          className="inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[var(--color-on-accent)]"
                        >
                          ⚡ {topBanner}
                        </span>
                        <h3 className="mt-2.5 text-sm font-extrabold text-[var(--color-text-primary)]">
                          {payeeName.trim() || "Your Shop Name"}
                        </h3>
                        {shopContact && (
                          <p className="mt-0.5 inline-flex items-center justify-center gap-1 text-[10px] font-semibold text-[var(--color-text-secondary)]">
                            <Phone className="h-2.5 w-2.5 text-[var(--color-error-text)]" />
                            {shopContact}
                          </p>
                        )}
                        {vleId && (
                          <div className="mt-1">
                            <span className="inline-block rounded-full border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-0.5 text-[9px] font-bold text-[var(--color-text-secondary)]">
                              {vleId}
                            </span>
                          </div>
                        )}
                        <div className="mt-2.5 mx-auto rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] p-2.5 shadow-xs inline-flex flex-col items-center">
                          <div className="relative flex items-center justify-center">
                            {qrDataUrl && (
                              <img
                                src={qrDataUrl}
                                alt={`UPI QR ${slotIdx + 1}`}
                                style={{ width: `${Math.min(qrSizePx, 190)}px`, height: `${Math.min(qrSizePx, 190)}px` }} className="block rounded"
                              />
                            )}
                            {!qrDataUrl && (
                              <div style={{ width: `${Math.min(qrSizePx, 190)}px`, height: `${Math.min(qrSizePx, 190)}px` }} className="flex items-center justify-center rounded border-2 border-dashed border-[var(--color-border-strong)] px-4 text-center text-[11px] font-semibold text-[var(--color-text-muted)]">
                                Enter your UPI ID and shop name — your QR will appear here
                              </div>
                            )}
                            {qrDataUrl && centerLogoMode === "upi" && (
                              <span className="absolute flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] text-[9px] font-black text-[var(--color-text-primary)] shadow-xs">
                                UPI
                              </span>
                            )}
                          </div>
                          {showVerifiedTag && (
                            <span
                              style={{ color: activeTheme.qrHex }}
                              className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[var(--color-surface-strong)] px-2.5 py-0.5 text-[9px] font-bold"
                            >
                              <ShieldCheck className="h-2.5 w-2.5" />
                              UPI Merchant Counter
                            </span>
                          )}
                        </div>
                        <div className="mt-2.5 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-2 py-1.5 text-[10px] font-bold text-[var(--color-text-primary)]">
                          UPI ID: {vpa.trim() || "your UPI ID will appear here"}
                        </div>
                        {showAppsStrip && (
                          <div className="mt-2.5 space-y-1">
                            <p className="text-[8.5px] font-extrabold uppercase tracking-wider text-[var(--color-text-muted)]">
                              {subtitleText}
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-1">
                              {APP_BADGES.map((b) => (
                                <span
                                  key={b.name}
                                  className={`rounded border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-1.5 py-0.5 text-[8.5px] font-bold ${b.colorClass}`}
                                >
                                  {b.name}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        {showThankYouFooter && (
                          <p className="mt-2.5 text-[8.5px] font-medium text-[var(--color-text-muted)]">
                            Thank You for Visiting! • Powered by Cyber Cafe Tools
                          </p>
                        )}
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                <div className="mt-3 rounded-full border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3.5 py-1 text-[10.5px] font-semibold text-[var(--color-text-muted)] shadow-xs">
                  2-on-1 A4 Dual Print Sheet with Cut Guide
                </div>
              </div>
            ) : (
              <>
                <div
                  style={{
                    transform: `scale(${zoom / 100})`,
                    transformOrigin: "center",
                    borderColor: activeTheme.primaryRgb,
                    backgroundImage: `linear-gradient(180deg, ${activeTheme.softBgRgb} 0%, rgb(255,255,255) 28%)`,
                  }}
                  className="w-full max-w-[350px] rounded-[22px] border-2 bg-[var(--color-surface-muted)] p-5 text-center shadow-lg transition-transform"
                >
                  <span
                    style={{ backgroundColor: activeTheme.primaryRgb }}
                    className="inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[var(--color-on-accent)]"
                  >
                    ⚡ {topBanner}
                  </span>

                  <h3 className="mt-3 text-base font-extrabold text-[var(--color-text-primary)]">
                    {payeeName.trim() || "Your Shop Name"}
                  </h3>
                  {shopContact && (
                    <p className="mt-0.5 inline-flex items-center justify-center gap-1 text-[11px] font-semibold text-[var(--color-text-secondary)]">
                      <Phone className="h-3 w-3 text-[var(--color-error-text)]" />
                      {shopContact}
                    </p>
                  )}
                  {vleId && (
                    <div className="mt-1.5">
                      <span className="inline-block rounded-full border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-0.5 text-[10px] font-bold text-[var(--color-text-secondary)]">
                        {vleId}
                      </span>
                    </div>
                  )}

                  {/* Elevated White QR Box */}
                  <div className="mt-3.5 mx-auto rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] p-3 shadow-sm inline-flex flex-col items-center">
                    <div className="relative flex items-center justify-center">
                      {qrDataUrl && (
                        <img
                          src={qrDataUrl}
                          alt={`UPI QR Code for ${vpa}`}
                          style={{ width: `${qrSizePx}px`, height: `${qrSizePx}px` }}
                          className="block rounded-md"
                        />
                      )}
                      {!qrDataUrl && (
                        <div style={{ width: `${qrSizePx}px`, height: `${qrSizePx}px` }} className="flex items-center justify-center rounded-md border-2 border-dashed border-[var(--color-border-strong)] px-4 text-center text-[11px] font-semibold text-[var(--color-text-muted)]">
                          Enter your UPI ID and shop name — your QR will appear here
                        </div>
                      )}
                      {qrDataUrl && centerLogoMode === "upi" && (
                        <span className="absolute flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] text-[11px] font-black text-[var(--color-text-primary)] shadow-xs">
                          UPI
                        </span>
                      )}
                      {centerLogoMode === "custom" && customLogoImg && (
                        <img
                          src={customLogoImg.src}
                          alt="Center logo"
                          className="absolute h-10 w-10 rounded-md bg-[var(--color-surface-muted)] p-0.5 object-contain shadow-xs"
                        />
                      )}
                    </div>

                    {showVerifiedTag && (
                      <span
                        style={{ color: activeTheme.qrHex }}
                        className="mt-2 inline-flex items-center gap-1 rounded-full bg-[var(--color-surface-strong)] px-3 py-0.5 text-[10px] font-bold"
                      >
                        <ShieldCheck className="h-3 w-3" />
                        UPI Merchant Counter
                      </span>
                    )}
                  </div>

                  {/* VPA Pill */}
                  <div className="mt-3 rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-3 py-2 text-[11.5px] font-bold text-[var(--color-text-primary)]">
                    UPI ID: {vpa.trim() || "your UPI ID will appear here"}
                  </div>

                  {amount.trim() && Number(amount) > 0 && (
                    <p style={{ color: activeTheme.qrHex }} className="mt-1.5 text-xs font-extrabold">
                      Fixed Amount: ₹{Number(amount).toFixed(2)}
                    </p>
                  )}

                  {showAppsStrip && (
                    <div className="mt-3.5 space-y-1.5">
                      <p className="text-[9.5px] font-extrabold uppercase tracking-wider text-[var(--color-text-muted)]">
                        {subtitleText}
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-1">
                        {APP_BADGES.map((b) => (
                          <span
                            key={b.name}
                            className={`rounded border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2 py-0.5 text-[10px] font-bold ${b.colorClass}`}
                          >
                            {b.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {showThankYouFooter && (
                    <p className="mt-3 text-[9.5px] font-medium text-[var(--color-text-muted)]">
                      Thank You for Visiting! • Powered by Cyber Cafe Tools
                    </p>
                  )}
                </div>

                <div className="mt-3 rounded-full border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3.5 py-1 text-[10.5px] font-semibold text-[var(--color-text-muted)] shadow-xs">
                  {template === "sticker"
                    ? "Preview shows one sticker — export prints a 3×3 sheet of 9"
                    : `${layoutFormat} • ~300 DPI export`}
                </div>
              </>
            )}
          </div>

          {/* Bottom Export Strip */}
          <div className="border-t border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-4 py-3 space-y-2.5">
            <p className="truncate text-[11px] font-mono text-[var(--color-text-muted)]">
              <span className="text-[var(--color-accent-bright)]">●</span>{" "}
              {validationError ? "Enter your UPI ID and shop name — your payment link will appear here." : upiUri}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => exportPdf(true)}
                disabled={Boolean(validationError)}
                className="disabled:opacity-50 disabled:pointer-events-none inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-accent-bright)] hover:bg-[var(--color-accent-hover)] px-4 py-2 text-xs font-bold text-[var(--color-on-accent)] shadow-xs"
              >
                <Printer className="h-4 w-4" /> Print Standee
              </button>
              <button
                type="button"
                onClick={() => exportPdf(false)}
                disabled={Boolean(validationError)}
                className="disabled:opacity-50 disabled:pointer-events-none inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-text-primary)] px-4 py-2 text-xs font-bold text-[var(--color-on-accent)]"
              >
                <Download className="h-4 w-4" /> Download PDF
              </button>
              <button
                type="button"
                onClick={downloadPng}
                disabled={Boolean(validationError)}
                className="disabled:opacity-50 disabled:pointer-events-none inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-4 py-2 text-xs font-bold text-[var(--color-text-primary)]"
              >
                Download PNG
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
