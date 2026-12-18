"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  Download,
  FileImage,
  HelpCircle,
  Info,
  Layers,
  Loader2,
  Printer,
  RotateCcw,
  Scissors,
  ShieldCheck,
  Sliders,
  Trash2,
  Upload,
  Zap,
} from "lucide-react";

type WorkspaceTab = "setup" | "layout" | "enhance";
type CardPresetId = "aadhaar-pan" | "voter-id" | "driving-licence" | "ayushman" | "custom";
type SheetSizeId = "a4" | "4x6" | "single-cr80";

interface CardPreset {
  id: CardPresetId;
  label: string;
  widthMm: number;
  heightMm: number;
  note: string;
}

const CARD_PRESETS: CardPreset[] = [
  { id: "aadhaar-pan", label: "Aadhaar / PAN (CR80)", widthMm: 85.6, heightMm: 54, note: "Standard ISO/IEC 7810 ID-1" },
  { id: "voter-id", label: "Voter ID (EPIC)", widthMm: 85.6, heightMm: 54, note: "PVC & Paper Laminate" },
  { id: "driving-licence", label: "Driving Licence", widthMm: 85.6, heightMm: 54, note: "Sarathi CR80 Standard" },
  { id: "ayushman", label: "Ayushman / e-Shram", widthMm: 85.6, heightMm: 54, note: "PM-JAY Golden Card" },
  { id: "custom", label: "Custom Margin", widthMm: 86, heightMm: 55, note: "Slightly oversized for trim" },
];

const SHEET_SPECS: Record<
  SheetSizeId,
  { label: string; sub: string; widthPx: number; heightPx: number; aspectClass: string }
> = {
  a4: {
    label: "A4 Sheet (210 × 297 mm)",
    sub: "A4 • 210 × 297 mm • 300 DPI",
    widthPx: 2480,
    heightPx: 3508,
    aspectClass: "aspect-[210/297] max-w-[430px]",
  },
  "4x6": {
    label: "4×6 Photo (102 × 152 mm)",
    sub: "4×6 • 102 × 152 mm • 300 DPI",
    widthPx: 1200,
    heightPx: 1800,
    aspectClass: "aspect-[4/6] max-w-[360px]",
  },
  "single-cr80": {
    label: "Single CR80 (85.6 × 54 mm)",
    sub: "Dual Card Strip 186 × 85 mm • 300 DPI",
    widthPx: 2200,
    heightPx: 1000,
    aspectClass: "aspect-[11/5] max-w-[540px]",
  },
};

const COMPARISON_ROWS = [
  {
    cardType: "Aadhaar Card / e-Aadhaar",
    dimensions: "85.6 × 54.0 mm (CR80)",
    recommendedLayout: "A4 Side-by-Side (Up to 4 pairs)",
  },
  {
    cardType: "PAN Card (Protean / UTIITSL)",
    dimensions: "85.6 × 54.0 mm (CR80)",
    recommendedLayout: "A4 or 4×6 Glossy Print",
  },
  {
    cardType: "Voter ID (e-EPIC)",
    dimensions: "85.6 × 54.0 mm (CR80)",
    recommendedLayout: "A4 with Cut Marks Enabled",
  },
  {
    cardType: "Driving Licence / RC",
    dimensions: "85.6 × 54.0 mm (CR80)",
    recommendedLayout: "Single CR80 or A4 PVC Sheet",
  },
  {
    cardType: "Ayushman Bharat / e-Shram",
    dimensions: "85.6 × 54.0 mm (CR80)",
    recommendedLayout: "A4 Multi-Customer Batch",
  },
  {
    cardType: "Passport / Custom ID",
    dimensions: "86.0 × 55.0 mm (Trim Safe)",
    recommendedLayout: "A4 Portrait with 10 mm Margin",
  },
];

const TECH_SPECS = [
  { label: "Supported Input Formats", value: "JPG, PNG, WEBP, PDF", badge: "Multi-Format" },
  { label: "ID Card Standard", value: "CR80 (85.6 × 54 mm)", badge: "ISO 7810" },
  { label: "Output Print Resolution", value: "300 DPI High-Res PNG", badge: "Print Sharp" },
  { label: "Supported Paper Sizes", value: "A4, 4×6 Photo, CR80", badge: "Epson / Canon" },
  { label: "Crop & Enhance", value: "Center-Crop, Bright & Contrast", badge: "Live Preview" },
  { label: "Privacy & Processing", value: "100% Client-Side RAM", badge: "Zero Upload" },
];

const FAQS = [
  {
    q: "How does Smart ID Card Scanner & Print calibrate card size?",
    a: "Every preset uses exact 300 DPI pixel math (1011 × 638 px for CR80 85.6 × 54 mm) so printed Aadhaar, PAN, Voter ID, or Driving Licence cutouts fit standard PVC pouches and lamination sleeves accurately.",
  },
  {
    q: "Are customer Aadhaar or PAN images uploaded to any server?",
    a: "No. All cropping, brightness/contrast adjustments, and A4 sheet rendering run 100% inside your browser's local memory. Nothing is transmitted or stored externally.",
  },
  {
    q: "Which printers work best with the generated A4 and 4×6 sheets?",
    a: "Any inkjet or laser printer works. Print the PDF at 100% scale (Actual Size) with Fit to Page off, so card dimensions stay exact.",
  },
  {
    q: "Can I print both front and back sides on one page?",
    a: "Yes. Upload both Front and Back scans to arrange them side-by-side or stacked with optional dashed cut marks for clean scissor or paper-cutter trimming.",
  },
  {
    q: "What should I do if a WhatsApp ID photo looks dark or dull?",
    a: "Switch to the Enhance & Export tab and increase Brightness (+10% to +20%) and Contrast (+10% to +15%) to brighten shadowed phone photos before printing.",
  },
  {
    q: "Can I add cut marks for easier lamination pouch trimming?",
    a: "Yes. Keep 'Show Cut Marks' enabled in Layout & Print to render light dashed trim lines around every front and back card.",
  },
  {
    q: "Does it support both A4 and 4×6 photo paper?",
    a: "Yes. You can switch between A4 Sheet (210 × 297 mm), 4×6 Photo Paper (102 × 152 mm), and a dual-card strip export anytime.",
  },
];

const RELATED_TOOLS = [
  {
    slug: "id-card-print",
    title: "ID Card Print Layout (PVC)",
    desc: "Calibrated CR80 layout for PVC lamination",
    colorVar: "var(--color-badge-blue-text)",
    bgVar: "var(--color-badge-blue-bg)",
  },
  {
    slug: "pvc-auto-crop",
    title: "PVC Auto Crop",
    desc: "Manually crop Aadhaar & PAN cards to exact size",
    colorVar: "var(--color-accent)",
    bgVar: "var(--color-surface-strong)",
  },
  {
    slug: "passport-photo-maker",
    title: "Passport Photo Maker",
    desc: "Create 4×6 & A4 passport photo sheets",
    colorVar: "var(--color-badge-amber-text)",
    bgVar: "var(--color-badge-amber-bg)",
  },
  {
    slug: "image-compressor",
    title: "Image Compressor (KB)",
    desc: "Compress photos toward 20KB–50KB targets",
    colorVar: "var(--color-badge-purple-text)",
    bgVar: "var(--color-badge-purple-bg)",
  },
];

export function SmartIdScannerPage() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("setup");
  const [presetId, setPresetId] = useState<CardPresetId>("aadhaar-pan");
  const [sheetSize, setSheetSize] = useState<SheetSizeId>("a4");
  const [showCutMarks, setShowCutMarks] = useState(true);
  const [marginMm, setMarginMm] = useState(12);
  const [brightness, setBrightness] = useState(105);
  const [contrast, setContrast] = useState(108);
  const [copies, setCopies] = useState(1);

  const [frontSrc, setFrontSrc] = useState<string | null>(null);
  const [backSrc, setBackSrc] = useState<string | null>(null);
  const [frontName, setFrontName] = useState<string>("");
  const [backName, setBackName] = useState<string>("");

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string>("");
  const [isRendering, setIsRendering] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const setSide = (side: "front" | "back", url: string, name: string) => {
    if (side === "front") {
      setFrontSrc((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setFrontName(name);
      setStatusMsg(`Front ID uploaded: ${name}`);
    } else {
      setBackSrc((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setBackName(name);
      setStatusMsg(`Back ID uploaded: ${name}`);
    }
  };

  const acceptFile = async (side: "front" | "back", file: File) => {
    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf && !validTypes.includes(file.type)) {
      setErrorMsg("Unsupported file format. Upload a JPG, PNG, WEBP image, or PDF under 25 MB.");
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      setErrorMsg("File exceeds 25 MB. Choose a smaller file.");
      return;
    }
    setErrorMsg(null);
    if (!isPdf) {
      setSide(side, URL.createObjectURL(file), file.name);
      return;
    }
    try {
      const { getPdfJs, renderPdfPageToCanvas } = await import("@/lib/pdfjs");
      const pdfjs = await getPdfJs();
      const pdfTask = pdfjs.getDocument({ data: await file.arrayBuffer() });
      const pdfDoc = await pdfTask.promise;
      const rendered = await renderPdfPageToCanvas(pdfDoc, 1, 3);
      const pages = pdfDoc.numPages;
      await pdfTask.destroy();
      setSide(side, rendered.toDataURL("image/jpeg", 0.92), file.name);
      if (pages > 1) {
        setStatusMsg(`Loaded page 1 of ${pages} from ${file.name}. Use PVC Auto Crop to crop card regions.`);
      }
    } catch (err: unknown) {
      const name = (err as { name?: string })?.name;
      setErrorMsg(
        name === "PasswordException"
          ? "This PDF is password-protected. Use the PVC Auto Crop tool to unlock it."
          : "Could not read that PDF. Try an image instead."
      );
    }
  };

  const handleFileChange =
    (side: "front" | "back") => (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (file) void acceptFile(side, file);
    };

  const clearSide = (side: "front" | "back") => {
    if (side === "front") {
      if (frontSrc) URL.revokeObjectURL(frontSrc);
      setFrontSrc(null);
      setFrontName("");
      setStatusMsg("Front ID removed.");
    } else {
      if (backSrc) URL.revokeObjectURL(backSrc);
      setBackSrc(null);
      setBackName("");
      setStatusMsg("Back ID removed.");
    }
    setErrorMsg(null);
  };

  const resetAll = () => {
    clearSide("front");
    clearSide("back");
    setPresetId("aadhaar-pan");
    setSheetSize("a4");
    setShowCutMarks(true);
    setMarginMm(12);
    setBrightness(105);
    setContrast(108);
    setCopies(1);
    setStatusMsg("Workspace reset to default CR80 A4 settings.");
  };

  // Render live 300 DPI print sheet onto canvas using CSS token colors
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || (!frontSrc && !backSrc)) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const paperColor = "#ffffff";
    const cutLineColor = "#94a3b8";

    const sheet = SHEET_SPECS[sheetSize];
    canvas.width = sheet.widthPx;
    canvas.height = sheet.heightPx;

    ctx.fillStyle = paperColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const preset = CARD_PRESETS.find((p) => p.id === presetId) ?? CARD_PRESETS[0];
    const pxPerMm = 11.811;
    const cardW = Math.round(preset.widthMm * pxPerMm);
    const cardH = Math.round(preset.heightMm * pxPerMm);
    const marginPx = Math.round(marginMm * pxPerMm);
    const gapPx = Math.round(10 * pxPerMm);

    const loadImage = (src: string) =>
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
          frontSrc ? loadImage(frontSrc) : Promise.resolve(null),
          backSrc ? loadImage(backSrc) : Promise.resolve(null),
        ]);
        if (cancelled) return;

        ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`;

        const drawSlot = (img: HTMLImageElement | null, x: number, y: number, w: number, h: number) => {
          if (!img) return;
          // Center-crop to card ratio instead of stretching the scan.
          const targetRatio = w / h;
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
          ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
          if (showCutMarks) {
            ctx.save();
            ctx.filter = "none";
            ctx.strokeStyle = cutLineColor;
            ctx.lineWidth = 3;
            ctx.setLineDash([14, 10]);
            ctx.strokeRect(x, y, w, h);
            ctx.restore();
          }
        };

        if (sheetSize === "a4") {
          const startX = Math.max(80, Math.round((canvas.width - (cardW * 2 + gapPx)) / 2));
          for (let row = 0; row < copies; row++) {
            const y = marginPx + row * (cardH + gapPx);
            if (y + cardH > canvas.height - 60) break;
            if (fImg) drawSlot(fImg, startX, y, cardW, cardH);
            if (bImg) drawSlot(bImg, startX + cardW + gapPx, y, cardW, cardH);
          }
        } else if (sheetSize === "4x6") {
          // Exact CR80 size stacked on 4x6 portrait.
          const x = Math.round((canvas.width - cardW) / 2);
          const totalH = fImg && bImg ? cardH * 2 + gapPx : cardH;
          const topY = Math.max(marginPx, Math.round((canvas.height - totalH) / 2));
          if (fImg) drawSlot(fImg, x, topY, cardW, cardH);
          if (bImg) drawSlot(bImg, x, topY + (fImg ? cardH + gapPx : 0), cardW, cardH);
        } else {
          const startX = Math.round((canvas.width - (cardW * 2 + 80)) / 2);
          const y = Math.round((canvas.height - cardH) / 2);
          if (fImg) drawSlot(fImg, startX, y, cardW, cardH);
          if (bImg) drawSlot(bImg, startX + cardW + 80, y, cardW, cardH);
        }

        ctx.filter = "none";
      } catch {
        if (!cancelled) {
          setErrorMsg("Unable to render selected image. Try uploading another file.");
        }
      } finally {
        if (!cancelled) setIsRendering(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [frontSrc, backSrc, presetId, sheetSize, showCutMarks, marginMm, brightness, contrast, copies]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas || (!frontSrc && !backSrc)) return;
    setIsExporting(true);
    canvas.toBlob((blob) => {
      setIsExporting(false);
      if (!blob) {
        setErrorMsg("Could not create the PNG. Try smaller images.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.download = `smart-id-card-${sheetSize}-300dpi.png`;
      a.href = url;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatusMsg("300 DPI print sheet downloaded.");
    }, "image/png");
  };

  const handlePrint = async () => {
    const canvas = canvasRef.current;
    if (!canvas || (!frontSrc && !backSrc)) return;
    try {
      const { jsPDF } = await import("jspdf");
      const wMm = (canvas.width / 300) * 25.4;
      const hMm = (canvas.height / 300) * 25.4;
      const doc = new jsPDF({
        orientation: wMm > hMm ? "landscape" : "portrait",
        unit: "mm",
        format: [wMm, hMm],
      });
      doc.addImage(canvas.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, wMm, hMm);
      doc.autoPrint();
      const win = window.open(doc.output("bloburl"), "_blank", "noopener,noreferrer");
      if (!win) setErrorMsg("Print window was blocked. Allow pop-ups or download the PNG.");
      else setStatusMsg("Opened print sheet. Print at 100% scale.");
    } catch {
      setErrorMsg("Could not prepare the print sheet. Download the PNG instead.");
    }
  };

  const activeSheet = SHEET_SPECS[sheetSize];
  const hasImage = Boolean(frontSrc || backSrc);

  return (
    <div className="space-y-12">
      {/* 1. Centered Hero Header (Matching Screenshot) */}
      <section className="text-center space-y-3 pt-2 no-print">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[10.5px] font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-bright)]" />
            <span>ID Cards</span>
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-[var(--radius-step8)] bg-[var(--color-surface-muted)] text-[var(--color-text-primary)] border border-[var(--color-border-default)] text-[10.5px] font-bold shadow-[var(--shadow-3)]">
            <Zap className="w-3 h-3 text-[var(--color-accent)]" aria-hidden="true" />
            <span>100% Free</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-[var(--color-text-primary)] tracking-tight">
          Smart ID Card Scanner &amp; Print
        </h1>

        <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] max-w-2xl mx-auto leading-relaxed">
          Center-crop, brighten, and arrange front &amp; back Aadhaar, PAN, Voter ID, or Driving
          Licence scans on calibrated A4 or 4×6 print sheets — 100% private in your browser.
        </p>

        <div className="pt-1 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 px-4 py-1.5 rounded-[var(--radius-step8)] bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] shadow-[var(--shadow-3)] text-[11px] font-semibold text-[var(--color-text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              100% Client-Side Safe
            </span>
            <span className="text-[var(--color-border-strong)]" aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              True 300 DPI Output
            </span>
            <span className="text-[var(--color-border-strong)]" aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              Print at 100% Scale
            </span>
          </div>
        </div>

        <div className="flex justify-end max-w-[1250px] mx-auto pt-1">
          <a
            href="#how-to-use"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-[var(--radius-step8)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] active:scale-[0.98] text-[var(--color-on-accent)] text-[11.5px] font-bold shadow-[var(--shadow-2)] transition-all duration-[var(--motion-fast)]"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>How to Use</span>
          </a>
        </div>
      </section>

      {/* 2. Interactive Two-Column Workspace */}
      <section
        aria-label="Smart ID Card Scanner Workspace"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const files = Array.from(e.dataTransfer.files || []);
          if (!frontSrc && files[0]) void acceptFile("front", files[0]);
          if (files[frontSrc ? 0 : 1]) void acceptFile("back", files[frontSrc ? 0 : 1]);
        }}
        onPaste={(e) => {
          const item = Array.from(e.clipboardData?.items || []).find((i) =>
            i.type.startsWith("image/")
          );
          const file = item?.getAsFile();
          if (file) void acceptFile(frontSrc ? "back" : "front", file);
        }}
        className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-lg)] shadow-[var(--shadow-1)] overflow-hidden"
      >
        {/* Top Stepper Tabs */}
        <div className="bg-[var(--color-surface-subtle)] border-b border-[var(--color-border-default)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 no-print">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Workspace steps">
            {[
              { id: "setup" as const, label: "1. ID Card Setup" },
              { id: "layout" as const, label: "2. Print Layout" },
              { id: "enhance" as const, label: "3. Enhance & Export" },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveTab(tab.id);
                    document
                      .getElementById(`smart-id-${tab.id}`)
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={`px-3.5 py-2 rounded-[var(--radius-xs)] text-[12px] font-bold active:scale-[0.98] transition-all duration-[var(--motion-instant)] ${
                    isActive
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] shadow-[var(--shadow-3)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border border-[var(--color-border-default)] hover:border-[var(--color-accent)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <span className="text-[11px] font-semibold text-[var(--color-text-muted)]">
            {activeSheet.sub}
          </span>
        </div>

        {/* Error & Live Status Banner */}
        {errorMsg && (
          <div
            role="alert"
            className="mx-4 mt-4 p-3 rounded-[var(--radius-sm)] bg-[var(--color-error-bg)] border border-[var(--color-error-border)] text-[var(--color-error-text)] text-xs font-semibold flex items-center justify-between gap-2 no-print"
          >
            <span className="inline-flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              {errorMsg}
            </span>
            <button
              type="button"
              onClick={() => setErrorMsg(null)}
              className="underline text-[11px] px-2 py-1 rounded-[var(--radius-xs)] hover:bg-[var(--color-error-hover)]"
            >
              Dismiss
            </button>
          </div>
        )}

        <div aria-live="polite" className="sr-only">
          {statusMsg}
        </div>

        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Controls Column */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] p-4 sm:p-5 space-y-5 no-print">
            {/* Step 1: Upload Front & Back */}
            <div className="space-y-2.5" id="smart-id-setup">
              <div className="flex items-center justify-between">
                <h2 className="text-[12.8px] font-bold text-[var(--color-text-primary)] flex items-center gap-1.5">
                  <Upload className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                  <span>1. Upload ID Card (Front &amp; Back)</span>
                </h2>
                <span className="text-[11px] font-semibold text-[var(--color-text-muted)]">
                  JPG / PNG / PDF
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {/* Front Upload (Keyboard focus-within ring) */}
                <div className="space-y-1.5">
                  <label className="block border-[1.5px] border-dashed border-[var(--color-border-strong)] hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-strong)] focus-within:outline-2 focus-within:outline-[var(--color-accent)] focus-within:outline-offset-2 active:scale-[0.99] rounded-[var(--radius-sm)] p-3 text-center cursor-pointer transition-all duration-[var(--motion-fast)]">
                    <FileImage
                      className="w-5 h-5 text-[var(--color-accent)] mx-auto mb-1"
                      aria-hidden="true"
                    />
                    <span className="block text-[11.5px] font-bold text-[var(--color-text-primary)]">
                      {frontSrc ? "Replace Front" : "Front Side"}
                    </span>
                    <span className="block text-[10.5px] text-[var(--color-text-muted)] truncate mt-0.5">
                      {frontName || "Select photo"}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,application/pdf"
                      onChange={handleFileChange("front")}
                      aria-label="Upload Front Side ID Card"
                      className="sr-only"
                    />
                  </label>
                  {frontSrc && (
                    <button
                      type="button"
                      onClick={() => clearSide("front")}
                      className="w-full py-1.5 rounded-[var(--radius-xs)] text-[10.5px] font-semibold text-[var(--color-error-text)] bg-[var(--color-error-bg)] hover:bg-[var(--color-error-hover)] active:scale-[0.98] inline-flex items-center justify-center gap-1 transition-all"
                    >
                      <Trash2 className="w-3 h-3" aria-hidden="true" />
                      Clear Front
                    </button>
                  )}
                </div>

                {/* Back Upload (Keyboard focus-within ring) */}
                <div className="space-y-1.5">
                  <label className="block border-[1.5px] border-dashed border-[var(--color-border-strong)] hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-strong)] focus-within:outline-2 focus-within:outline-[var(--color-accent)] focus-within:outline-offset-2 active:scale-[0.99] rounded-[var(--radius-sm)] p-3 text-center cursor-pointer transition-all duration-[var(--motion-fast)]">
                    <FileImage
                      className="w-5 h-5 text-[var(--color-accent)] mx-auto mb-1"
                      aria-hidden="true"
                    />
                    <span className="block text-[11.5px] font-bold text-[var(--color-text-primary)]">
                      {backSrc ? "Replace Back" : "Back Side"}
                    </span>
                    <span className="block text-[10.5px] text-[var(--color-text-muted)] truncate mt-0.5">
                      {backName || "Select photo"}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,application/pdf"
                      onChange={handleFileChange("back")}
                      aria-label="Upload Back Side ID Card"
                      className="sr-only"
                    />
                  </label>
                  {backSrc && (
                    <button
                      type="button"
                      onClick={() => clearSide("back")}
                      className="w-full py-1.5 rounded-[var(--radius-xs)] text-[10.5px] font-semibold text-[var(--color-error-text)] bg-[var(--color-error-bg)] hover:bg-[var(--color-error-hover)] active:scale-[0.98] inline-flex items-center justify-center gap-1 transition-all"
                    >
                      <Trash2 className="w-3 h-3" aria-hidden="true" />
                      Clear Back
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Step 2: Card Preset */}
            <div className="space-y-2 pt-3 border-t border-[var(--color-border-default)]">
              <h2 className="text-[12.8px] font-bold text-[var(--color-text-primary)] flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                <span>2. Select ID Card Preset</span>
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {CARD_PRESETS.map((preset) => {
                  const selected = presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setPresetId(preset.id)}
                      className={`px-2.5 py-1.5 rounded-[var(--radius-xs)] text-[11px] font-bold border active:scale-[0.98] transition-all duration-[var(--motion-instant)] ${
                        selected
                          ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                          : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)] hover:border-[var(--color-accent)]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Print Sheet & Controls */}
            <div className="space-y-3 pt-3 border-t border-[var(--color-border-default)]" id="smart-id-layout">
              <h2 className="text-[12.8px] font-bold text-[var(--color-text-primary)] flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                <span>3. Print Sheet &amp; Enhancement</span>
              </h2>

              <div>
                <label
                  htmlFor="sheet-size-select"
                  className="block text-[11.5px] font-semibold text-[var(--color-text-secondary)] mb-1"
                >
                  Paper Size
                </label>
                <select
                  id="sheet-size-select"
                  value={sheetSize}
                  onChange={(e) => setSheetSize(e.target.value as SheetSizeId)}
                  className="w-full px-3 py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[12px] font-medium text-[var(--color-text-primary)] bg-[var(--color-surface-muted)]"
                >
                  <option value="a4">A4 Sheet (210 × 297 mm)</option>
                  <option value="4x6">4×6 Photo Paper (102 × 152 mm)</option>
                  <option value="single-cr80">Dual Card Strip (186 × 85 mm)</option>
                </select>
              </div>

              {sheetSize === "a4" && (
                <div>
                  <div className="flex justify-between text-[11px] font-semibold text-[var(--color-text-secondary)] mb-1">
                    <label htmlFor="copies-range">Card Pairs on A4</label>
                    <span>{copies} Pair(s)</span>
                  </div>
                  <input
                    id="copies-range"
                    type="range"
                    min={1}
                    max={4}
                    value={copies}
                    onChange={(e) => setCopies(Number(e.target.value))}
                    className="w-full accent-[var(--color-accent)]"
                  />
                </div>
              )}

              <div>
                <div className="flex justify-between text-[11px] font-semibold text-[var(--color-text-secondary)] mb-1">
                  <label htmlFor="margin-range">Sheet Top Margin</label>
                  <span>{marginMm} mm</span>
                </div>
                <input
                  id="margin-range"
                  type="range"
                  min={5}
                  max={25}
                  value={marginMm}
                  onChange={(e) => setMarginMm(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3" id="smart-id-enhance">
                <div>
                  <div className="flex justify-between text-[11px] font-semibold text-[var(--color-text-secondary)] mb-1">
                    <label htmlFor="brightness-range">Brightness</label>
                    <span>{brightness}%</span>
                  </div>
                  <input
                    id="brightness-range"
                    type="range"
                    min={75}
                    max={140}
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="w-full accent-[var(--color-accent)]"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-semibold text-[var(--color-text-secondary)] mb-1">
                    <label htmlFor="contrast-range">Contrast</label>
                    <span>{contrast}%</span>
                  </div>
                  <input
                    id="contrast-range"
                    type="range"
                    min={80}
                    max={145}
                    value={contrast}
                    onChange={(e) => setContrast(Number(e.target.value))}
                    className="w-full accent-[var(--color-accent)]"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-[12px] font-semibold text-[var(--color-text-primary)] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={showCutMarks}
                  onChange={(e) => setShowCutMarks(e.target.checked)}
                  className="w-4 h-4 accent-[var(--color-accent)] rounded"
                />
                <Scissors className="w-3.5 h-3.5 text-[var(--color-text-muted)]" aria-hidden="true" />
                <span>Show Dashed Cut Lines</span>
              </label>
            </div>

            {/* Left Bottom Quick Actions */}
            <div className="pt-3 border-t border-[var(--color-border-default)] flex items-center gap-2">
              <button
                type="button"
                onClick={resetAll}
                className="px-3 py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-surface-subtle)] active:scale-[0.98] text-[11.5px] font-bold text-[var(--color-text-secondary)] inline-flex items-center gap-1 transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("enhance");
                  document
                    .getElementById("smart-id-enhance")
                    ?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="flex-1 py-2 rounded-[var(--radius-xs)] bg-[var(--color-text-primary)] hover:bg-[var(--color-text-tertiary)] active:scale-[0.98] text-[var(--color-on-accent)] text-[11.5px] font-bold inline-flex items-center justify-center gap-1.5 transition-all"
              >
                <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
                Enhance &amp; Export
              </button>
            </div>
          </div>

          {/* Right Live Preview Canvas Column */}
          <div className="lg:col-span-8 bg-[var(--color-surface-subtle)] p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between text-[11.5px] font-semibold text-[var(--color-text-muted)] no-print">
              <span className="inline-flex items-center gap-1.5">
                {isRendering && (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--color-accent)]" aria-hidden="true" />
                )}
                <span>{isRendering ? "Rendering 300 DPI sheet..." : "Live Print Sheet Preview"}</span>
              </span>
              <span>
                {hasImage
                  ? `${frontSrc && backSrc ? "2 Sides" : "1 Side"} • ${activeSheet.label}`
                  : "Waiting for ID upload"}
              </span>
            </div>

            {/* Paper Sheet Preview */}
            <div className="flex-1 flex items-center justify-center py-2">
              {!hasImage ? (
                <div
                  className={`w-full ${activeSheet.aspectClass} bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-xs)] shadow-[var(--shadow-sheet)] p-[4%] flex flex-col items-center text-center ${
                    sheetSize === "a4" ? "justify-start pt-[6%]" : "justify-center"
                  }`}
                  aria-label={`Empty ${activeSheet.label} preview — card slots shown at print arrangement`}
                >
                  {/* Slot arrangement mirrors export geometry: A4 = side-by-side rows from top
                      margin, 4x6 = front stacked above back centred, strip = side-by-side centred.
                      Slot widths are the CR80 card width as a share of sheet width. */}
                  <div
                    className={
                      sheetSize === "4x6"
                        ? "flex w-full flex-col items-center gap-[6%]"
                        : "flex w-full items-start justify-center gap-[4%]"
                    }
                  >
                    {["Front CR80", "Back CR80"].map((slot) => (
                      <div
                        key={slot}
                        style={{
                          width:
                            sheetSize === "4x6" ? "84%" : sheetSize === "a4" ? "41%" : "46%",
                        }}
                        className="flex aspect-[85.6/54] shrink-0 flex-col items-center justify-center border-2 border-dashed border-[var(--color-border-strong)] rounded-[var(--radius-xs)] px-2 text-[11px] font-semibold text-[var(--color-text-muted)]"
                      >
                        {slot}
                        <span className="block text-[10px] font-normal mt-0.5">85.6 × 54 mm</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-[12px] text-[var(--color-text-secondary)] max-w-xs">
                    Upload Front and/or Back ID card photos on the left to generate a print-ready
                    300 DPI sheet.
                  </p>
                </div>
              ) : (
                <canvas
                  ref={canvasRef}
                  className="max-w-full max-h-[540px] bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-xs)] shadow-[var(--shadow-sheet)]"
                />
              )}
            </div>

            {/* Bottom Export Bar */}
            <div className="pt-3 border-t border-[var(--color-border-default)] flex flex-wrap items-center justify-between gap-3 no-print">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--color-text-secondary)]">
                <ShieldCheck className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                <span>{statusMsg || "Processed locally in browser RAM"}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={!hasImage || isExporting || isRendering}
                  onClick={handleDownload}
                  className="px-4 py-2.5 rounded-[var(--radius-xs)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none text-[var(--color-on-accent)] text-[12px] font-bold inline-flex items-center gap-1.5 shadow-[var(--shadow-2)] transition-all"
                >
                  {isExporting ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Download className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{isExporting ? "Exporting..." : "Download PNG (300 DPI)"}</span>
                </button>
                <button
                  type="button"
                  disabled={!hasImage || isRendering}
                  onClick={() => void handlePrint()}
                  className="px-4 py-2.5 rounded-[var(--radius-xs)] bg-[var(--color-text-primary)] hover:bg-[var(--color-text-tertiary)] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none text-[var(--color-on-accent)] text-[12px] font-bold inline-flex items-center gap-1.5 transition-all"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>Print Sheet</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About Smart ID Card Scanner & Print */}
      <section className="space-y-5 no-print" aria-labelledby="about-heading">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[11px] font-bold uppercase tracking-wider">
            About This Tool
          </span>
          <h2
            id="about-heading"
            className="text-xl sm:text-2xl font-extrabold text-[var(--color-text-primary)]"
          >
            About Smart ID Card Scanner &amp; Print
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] max-w-xl mx-auto">
            Built for Indian Cyber Cafés, CSC Centers, and Xerox shops to print crisp ID cards
            without Photoshop.
          </p>
        </div>

        <article className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-lg)] p-6 sm:p-8 shadow-[var(--shadow-1)] space-y-6 text-[13.5px] text-[var(--color-text-secondary)] leading-relaxed">
          <div className="space-y-2">
            <h3 className="text-[15px] font-extrabold text-[var(--color-text-primary)]">
              Why Smart ID Card Calibration Matters at the Counter
            </h3>
            <p>
              Customers frequently bring Aadhaar, PAN, Voter ID, or Driving Licence photos clicked on
              smartphones or forwarded over WhatsApp. Printing them directly often produces
              oversized, dark, or misaligned cutouts that fail PVC pouch lamination. Smart ID Card
              Scanner &amp; Print locks every card to ISO CR80 dimensions (85.6 × 54 mm) at 300 DPI.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-[15px] font-extrabold text-[var(--color-text-primary)]">
              Key Advantages for Cyber Cafés &amp; CSC Operators
            </h3>
            <ul className="list-disc list-inside space-y-1.5">
              <li>Exact CR80 (85.6 × 54 mm) sizing calibrated for PVC &amp; laminate pouches</li>
              <li>Front &amp; Back side-by-side on A4 and dual-card strip; stacked front-above-back on 4×6 photo paper</li>
              <li>Instant Brightness &amp; Contrast boost for dim WhatsApp camera scans</li>
              <li>Optional dashed cut marks for fast manual or trimmer cutting</li>
              <li>100% browser-based RAM processing with zero document upload</li>
            </ul>
          </div>

          {/* 1 Responsive Specification Comparison Table */}
          <div className="space-y-2.5">
            <h3 className="text-[15px] font-extrabold text-[var(--color-text-primary)]">
              Supported ID Cards &amp; Recommended Print Layouts
            </h3>
            <div className="overflow-x-auto border border-[var(--color-border-default)] rounded-[var(--radius-md)]">
              <table className="w-full text-left border-collapse text-[12px] min-w-[540px]">
                <thead className="bg-[var(--color-surface-subtle)] border-b border-[var(--color-border-default)] text-[var(--color-text-primary)]">
                  <tr>
                    <th className="py-3 px-4 font-bold">Document Type</th>
                    <th className="py-3 px-4 font-bold">Standard Size</th>
                    <th className="py-3 px-4 font-bold">Recommended Print Layout</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border-default)]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.cardType} className="hover:bg-[var(--color-surface-subtle)]">
                      <td className="py-2.5 px-4 font-semibold text-[var(--color-text-primary)]">
                        {row.cardType}
                      </td>
                      <td className="py-2.5 px-4 text-[var(--color-text-secondary)]">
                        {row.dimensions}
                      </td>
                      <td className="py-2.5 px-4 text-[var(--color-accent)] font-medium">
                        {row.recommendedLayout}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Highlighted Tip Callout */}
          <div className="bg-[var(--color-surface-strong)] border border-[var(--color-border-accent)] rounded-[var(--radius-md)] p-4 flex items-start gap-3">
            <Info className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[12px] text-[var(--color-text-primary)] font-medium">
              <strong>Printer Tip:</strong> In your browser print dialog, set{" "}
              <strong>Scale to 100% (Actual Size)</strong> and disable &ldquo;Fit to Page&rdquo; so
              CR80 dimensions stay exact to the millimeter.
            </p>
          </div>
        </article>
      </section>

      {/* 4. Step-by-Step Guide (3 Cards) */}
      <section id="how-to-use" className="space-y-5 no-print" aria-labelledby="howto-heading">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[11px] font-bold uppercase tracking-wider">
            Step-by-Step Guide
          </span>
          <h2
            id="howto-heading"
            className="text-xl sm:text-2xl font-extrabold text-[var(--color-text-primary)]"
          >
            How to Use Smart ID Card Scanner &amp; Print
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-text-secondary)]">
            Prepare a print-ready Aadhaar, PAN, or Voter ID sheet in three quick steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              step: "STEP 1",
              title: "Upload Front & Back",
              desc: "Select the front and back scans or smartphone photos of the customer's ID card.",
            },
            {
              step: "STEP 2",
              title: "Adjust & Enhance",
              desc: "Pick the CR80 preset, select A4 or 4×6 paper, and boost brightness or contrast if needed.",
            },
            {
              step: "STEP 3",
              title: "Download or Print",
              desc: "Export a crisp 300 DPI PNG or click Print Sheet directly for Epson, Canon, or HP.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-lg)] p-5 shadow-[var(--shadow-1)] space-y-2"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-[var(--radius-step8)] bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10px] font-bold uppercase tracking-wider">
                {item.step}
              </span>
              <h3 className="text-[14px] font-extrabold text-[var(--color-text-primary)]">
                {item.title}
              </h3>
              <p className="text-[12px] text-[var(--color-text-secondary)] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Technical Specifications (2x3 Grid) */}
      <section className="space-y-5 no-print" aria-labelledby="specs-heading">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[11px] font-bold uppercase tracking-wider">
            Specifications
          </span>
          <h2
            id="specs-heading"
            className="text-xl sm:text-2xl font-extrabold text-[var(--color-text-primary)]"
          >
            Technical Specifications &amp; Print Standards
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {TECH_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-md)] p-4 flex items-center justify-between gap-3 shadow-[var(--shadow-3)]"
            >
              <div>
                <div className="text-[11px] font-semibold text-[var(--color-text-muted)]">
                  {spec.label}
                </div>
                <div className="text-[13px] font-extrabold text-[var(--color-text-primary)] mt-0.5">
                  {spec.value}
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[10.5px] font-bold shrink-0">
                {spec.badge}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Frequently Asked Questions (Accordion) */}
      <section className="space-y-5 no-print" aria-labelledby="faq-heading">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[11px] font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            FAQ
          </span>
          <h2
            id="faq-heading"
            className="text-xl sm:text-2xl font-extrabold text-[var(--color-text-primary)]"
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-2.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={faq.q}
                className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-md)] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-[var(--color-surface-subtle)] transition-colors"
                >
                  <span className="text-[13px] font-bold text-[var(--color-text-primary)]">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--color-text-muted)] shrink-0 transition-transform duration-[var(--motion-fast)] ${
                      isOpen ? "rotate-180 text-[var(--color-accent)]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-[12px] text-[var(--color-text-secondary)] leading-relaxed border-t border-[var(--color-border-default)] pt-2.5">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Related Cyber Cafe Tools (4-Card Row) */}
      <section className="space-y-5 no-print" aria-labelledby="related-heading">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[11px] font-bold uppercase tracking-wider">
            More Tools
          </span>
          <h2
            id="related-heading"
            className="text-xl sm:text-2xl font-extrabold text-[var(--color-text-primary)]"
          >
            Related Cyber Cafe Print Tools
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {RELATED_TOOLS.map((rt) => (
            <Link
              key={rt.slug}
              href={`/tools/${rt.slug}`}
              className="group bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-tint)] rounded-[var(--radius-lg)] p-4 text-center shadow-[var(--shadow-1)] transition-all duration-[var(--motion-fast)] flex flex-col items-center gap-2"
            >
              <span
                className="w-10 h-10 rounded-[var(--radius-sm)] flex items-center justify-center"
                style={{ backgroundColor: rt.bgVar, color: rt.colorVar }}
              >
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="text-[13px] font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]">
                {rt.title}
              </h3>
              <p className="text-[11px] text-[var(--color-text-muted)]">{rt.desc}</p>
              <span className="mt-auto text-[11px] font-bold text-[var(--color-accent)] inline-flex items-center gap-1">
                Open Tool <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
