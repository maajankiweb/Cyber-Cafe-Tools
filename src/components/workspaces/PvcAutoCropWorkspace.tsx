"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeftRight,
  CreditCard,
  Download,
  FileText,
  FolderOpen,
  Lock,
  Maximize2,
  Minimize2,
  Printer,
  RotateCcw,
  RotateCw,
  Scissors,
  Sparkles,
  Upload,
} from "lucide-react";
import { getPdfJs, renderPdfPageToCanvas } from "@/lib/pdfjs";

type CropMode = "dual" | "single";
type ActiveSide = "front" | "back";
type ViewMode = "crop" | "sheet";
type BorderStyle = "black" | "gray" | "dashed" | "none";
type CornerShape = "square" | "rounded";
type PaperLayout = "a4-side" | "a4-stacked" | "4x6-dual" | "single-png";

interface CropBox {
  x: number; // normalized 0..1 relative to source image
  y: number;
  w: number;
  h: number;
}

const CR80_W = 1011; // 85.6mm @ 300 DPI
const CR80_H = 638; // 54.0mm @ 300 DPI
const CR80_RATIO = 85.6 / 54.0;

// Default crop boxes tuned for standard UIDAI e-Aadhaar A4 PDF bottom card strip
const DEFAULT_FRONT_BOX: CropBox = { x: 0.06, y: 0.69, w: 0.41, h: 0.18 };
const DEFAULT_BACK_BOX: CropBox = { x: 0.51, y: 0.69, w: 0.41, h: 0.18 };

export function PvcAutoCropWorkspace() {
  const [sourceCanvas, setSourceCanvas] = useState<HTMLCanvasElement | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [isPdf, setIsPdf] = useState(false);

  // Password-protected PDF modal state
  const [pendingPdfBytes, setPendingPdfBytes] = useState<Uint8Array | null>(null);
  const [pdfPassword, setPdfPassword] = useState("");
  const [pdfPasswordError, setPdfPasswordError] = useState<string | null>(null);
  const [isLoadingFile, setIsLoadingFile] = useState(false);

  // Post-upload controls
  const [cropMode, setCropMode] = useState<CropMode>("dual");
  const [activeSide, setActiveSide] = useState<ActiveSide>("front");
  const [viewMode, setViewMode] = useState<ViewMode>("crop");
  const [frontBox, setFrontBox] = useState<CropBox>(DEFAULT_FRONT_BOX);
  const [backBox, setBackBox] = useState<CropBox>(DEFAULT_BACK_BOX);
  const [frontRot, setFrontRot] = useState<number>(0);
  const [backRot, setBackRot] = useState<number>(0);

  const [borderStyle, setBorderStyle] = useState<BorderStyle>("black");
  const [cornerShape, setCornerShape] = useState<CornerShape>("square");
  const [brightness, setBrightness] = useState<number>(100);
  const [contrast, setContrast] = useState<number>(100);
  const [paperLayout, setPaperLayout] = useState<PaperLayout>("a4-side");

  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(100);
  const [fullscreen, setFullscreen] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const frontPreviewRef = useRef<HTMLCanvasElement | null>(null);
  const backPreviewRef = useRef<HTMLCanvasElement | null>(null);
  const sheetPreviewRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const sourceCanvasRef = useRef<HTMLCanvasElement | null>(null);
  sourceCanvasRef.current = sourceCanvas;
  const dragStateRef = useRef<{
    side: ActiveSide;
    action: "move" | "resize";
    startX: number;
    startY: number;
    orig: CropBox;
  } | null>(null);

  const loadPdfBytes = useCallback(
    async (bytes: Uint8Array, password?: string) => {
      setIsLoadingFile(true);
      setPdfPasswordError(null);
      setErrorMsg(null);
      try {
        const pdfjs = await getPdfJs();
        const task = pdfjs.getDocument({ data: bytes.slice(), password });
        const pdfDoc = await task.promise;
        // Scale 3.6 renders A4 at ~2140 x 3030 px so the cropped card
        // region has enough pixels for a true 300 DPI CR80 output.
        const rendered = await renderPdfPageToCanvas(pdfDoc, 1, 3.6);
        if (pdfDoc.numPages > 1) {
          setNoticeMsg(`This PDF has ${pdfDoc.numPages} pages. Only page 1 was loaded.`);
        } else {
          setNoticeMsg(null);
        }
        await task.destroy();
        setSourceCanvas(rendered);
        setIsPdf(true);
        setPendingPdfBytes(null);
        setPdfPassword("");
        setFrontBox(DEFAULT_FRONT_BOX);
        setBackBox(DEFAULT_BACK_BOX);
        setViewMode("crop");
      } catch (err: unknown) {
        const name = (err as { name?: string })?.name;
        if (name === "PasswordException") {
          setPendingPdfBytes(bytes);
          if (password) {
            setPdfPasswordError("Incorrect PDF password. Please try again.");
          }
        } else {
          setErrorMsg("Unable to read PDF file. Please check the file and try again.");
        }
      } finally {
        setIsLoadingFile(false);
      }
    },
    []
  );

  const ingestFile = useCallback(
    async (file: File) => {
      setErrorMsg(null);
      if (file.size > 25 * 1024 * 1024) {
        setErrorMsg("File exceeds 25 MB. Choose a smaller PDF or image.");
        return;
      }

      if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
        setFileName(file.name);
        const buf = await file.arrayBuffer();
        await loadPdfBytes(new Uint8Array(buf));
        return;
      }

      if (["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        setIsLoadingFile(true);
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          const c = document.createElement("canvas");
          c.width = img.width;
          c.height = img.height;
          const ctx = c.getContext("2d");
          if (ctx) ctx.drawImage(img, 0, 0);
          URL.revokeObjectURL(url);
          setFileName(file.name);
          setNoticeMsg(null);
          setSourceCanvas(c);
          setIsPdf(false);
          const boxH = Math.min(0.8, (0.42 * img.width) / img.height / CR80_RATIO);
          setFrontBox({ x: 0.05, y: 0.15, w: 0.42, h: boxH });
          setBackBox({ x: 0.53, y: 0.15, w: 0.42, h: boxH });
          setViewMode("crop");
          setIsLoadingFile(false);
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          setErrorMsg("Invalid image file. Upload JPG, PNG, WEBP, or PDF.");
          setIsLoadingFile(false);
        };
        img.src = url;
        return;
      }

      setErrorMsg("Unsupported file type. Upload an e-Aadhaar PDF or JPG/PNG/WEBP image.");
    },
    [loadPdfBytes]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void ingestFile(file);
    e.target.value = "";
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of Array.from(items)) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) void ingestFile(file);
        break;
      }
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) void ingestFile(file);
  };

  // Render cropped CR-80 card onto target canvas
  const renderCardToCanvas = useCallback(
    (target: HTMLCanvasElement, box: CropBox, rotation: number) => {
      if (!sourceCanvas) return;
      target.width = CR80_W;
      target.height = CR80_H;
      const ctx = target.getContext("2d");
      if (!ctx) return;

      ctx.clearRect(0, 0, CR80_W, CR80_H);
      ctx.save();

      if (cornerShape === "rounded") {
        const r = 38; // ~3.2mm @ 300 DPI
        ctx.beginPath();
        ctx.roundRect(0, 0, CR80_W, CR80_H, r);
        ctx.clip();
      }

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, CR80_W, CR80_H);
      ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`;

      const sx = Math.max(0, box.x * sourceCanvas.width);
      const sy = Math.max(0, box.y * sourceCanvas.height);
      const sw = Math.max(10, box.w * sourceCanvas.width);
      const sh = Math.max(10, box.h * sourceCanvas.height);

      ctx.translate(CR80_W / 2, CR80_H / 2);
      ctx.rotate((rotation * Math.PI) / 180);
      if (rotation % 180 === 0) {
        ctx.drawImage(sourceCanvas, sx, sy, sw, sh, -CR80_W / 2, -CR80_H / 2, CR80_W, CR80_H);
      } else {
        ctx.drawImage(sourceCanvas, sx, sy, sw, sh, -CR80_H / 2, -CR80_W / 2, CR80_H, CR80_W);
      }
      ctx.restore();

      if (borderStyle !== "none") {
        ctx.save();
        ctx.strokeStyle = borderStyle === "black" ? "#0f172a" : "#94a3b8";
        ctx.lineWidth = borderStyle === "black" ? 3 : 2;
        if (borderStyle === "dashed") ctx.setLineDash([14, 10]);
        if (cornerShape === "rounded") {
          ctx.beginPath();
          ctx.roundRect(1.5, 1.5, CR80_W - 3, CR80_H - 3, 38);
          ctx.stroke();
        } else {
          ctx.strokeRect(1.5, 1.5, CR80_W - 3, CR80_H - 3);
        }
        ctx.restore();
      }
    },
    [sourceCanvas, brightness, contrast, borderStyle, cornerShape]
  );

  const renderSheetToCanvas = useCallback(
    (sheet: HTMLCanvasElement) => {
      if (!sourceCanvas) return;
      const sCtx = sheet.getContext("2d");
      if (!sCtx) return;

      if (paperLayout === "4x6-dual") {
        sheet.width = 1200;
        sheet.height = 1800;
      } else if (paperLayout === "single-png") {
        sheet.width = cropMode === "dual" ? CR80_W * 2 + 120 : CR80_W + 80;
        sheet.height = CR80_H + 80;
      } else {
        sheet.width = 2480;
        sheet.height = 3508;
      }

      sCtx.fillStyle = "#ffffff";
      sCtx.fillRect(0, 0, sheet.width, sheet.height);

      const fCanvas = document.createElement("canvas");
      renderCardToCanvas(fCanvas, frontBox, frontRot);
      const bCanvas = document.createElement("canvas");
      if (cropMode === "dual") renderCardToCanvas(bCanvas, backBox, backRot);

      if (paperLayout === "a4-side") {
        const gap = 80;
        const totalW = cropMode === "dual" ? CR80_W * 2 + gap : CR80_W;
        const startX = Math.round((sheet.width - totalW) / 2);
        const topY = 140;
        sCtx.drawImage(fCanvas, startX, topY);
        if (cropMode === "dual") sCtx.drawImage(bCanvas, startX + CR80_W + gap, topY);
      } else if (paperLayout === "a4-stacked") {
        const startX = Math.round((sheet.width - CR80_W) / 2);
        sCtx.drawImage(fCanvas, startX, 140);
        if (cropMode === "dual") {
          sCtx.save();
          sCtx.strokeStyle = "#94a3b8";
          sCtx.setLineDash([12, 10]);
          sCtx.lineWidth = 2;
          sCtx.beginPath();
          sCtx.moveTo(startX - 40, 140 + CR80_H + 40);
          sCtx.lineTo(startX + CR80_W + 40, 140 + CR80_H + 40);
          sCtx.stroke();
          sCtx.restore();
          sCtx.drawImage(bCanvas, startX, 140 + CR80_H + 80);
        }
      } else if (paperLayout === "4x6-dual") {
        // Exact CR80 cards stacked on 4x6 portrait (side-by-side at true
        // size cannot fit in 1200 px width).
        const gap = 100;
        const x = Math.round((sheet.width - CR80_W) / 2);
        const totalH = cropMode === "dual" ? CR80_H * 2 + gap : CR80_H;
        const y = Math.round((sheet.height - totalH) / 2);
        sCtx.drawImage(fCanvas, x, y);
        if (cropMode === "dual") sCtx.drawImage(bCanvas, x, y + CR80_H + gap);
      } else {
        sCtx.drawImage(fCanvas, 40, 40);
        if (cropMode === "dual") sCtx.drawImage(bCanvas, 40 + CR80_W + 40, 40);
      }
    },
    [sourceCanvas, frontBox, backBox, frontRot, backRot, cropMode, paperLayout, renderCardToCanvas]
  );

  // Update live CR-80 thumbnails & sheet preview whenever state changes
  useEffect(() => {
    if (!sourceCanvas) return;
    if (frontPreviewRef.current) {
      renderCardToCanvas(frontPreviewRef.current, frontBox, frontRot);
    }
    if (backPreviewRef.current && cropMode === "dual") {
      renderCardToCanvas(backPreviewRef.current, backBox, backRot);
    }

    if (sheetPreviewRef.current) {
      renderSheetToCanvas(sheetPreviewRef.current);
    }
  }, [sourceCanvas, frontBox, backBox, frontRot, backRot, cropMode, paperLayout, renderCardToCanvas, renderSheetToCanvas]);

  // Pointer drag / resize for crop boxes
  const onBoxPointerDown = (
    e: React.PointerEvent,
    side: ActiveSide,
    action: "move" | "resize"
  ) => {
    e.stopPropagation();
    setActiveSide(side);
    dragStateRef.current = {
      side,
      action,
      startX: e.clientX,
      startY: e.clientY,
      orig: side === "front" ? { ...frontBox } : { ...backBox },
    };
  };

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      const stage = stageRef.current;
      if (!drag || !stage) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const dx = (e.clientX - drag.startX) / rect.width;
      const dy = (e.clientY - drag.startY) / rect.height;

      const setter = drag.side === "front" ? setFrontBox : setBackBox;
      if (drag.action === "move") {
        setter({
          ...drag.orig,
          x: Math.min(1 - drag.orig.w, Math.max(0, drag.orig.x + dx)),
          y: Math.min(1 - drag.orig.h, Math.max(0, drag.orig.y + dy)),
        });
      } else {
        // Keep the crop box at CR80 ratio so the card is not stretched.
        const src = sourceCanvasRef.current;
        const aspect = src ? src.width / src.height : 0.707;
        let w = Math.min(1 - drag.orig.x, Math.max(0.08, drag.orig.w + dx));
        let h = (w * aspect) / CR80_RATIO;
        if (drag.orig.y + h > 1) {
          h = 1 - drag.orig.y;
          w = (h * CR80_RATIO) / aspect;
        }
        setter({ ...drag.orig, w, h });
      }
    };
    const onUp = () => {
      dragStateRef.current = null;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  const nudgeBox = (side: ActiveSide) => (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 0.012 : 0.003;
    const setter = side === "front" ? setFrontBox : setBackBox;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setter((b) => ({ ...b, x: Math.max(0, b.x - step) }));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setter((b) => ({ ...b, x: Math.min(1 - b.w, b.x + step) }));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setter((b) => ({ ...b, y: Math.max(0, b.y - step) }));
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setter((b) => ({ ...b, y: Math.min(1 - b.h, b.y + step) }));
    }
  };

  const buildSheetCanvas = (): HTMLCanvasElement => {
    const out = document.createElement("canvas");
    renderSheetToCanvas(out);
    return out;
  };

  const handleSavePng = () => {
    const sheet = buildSheetCanvas();
    sheet.toBlob((blob) => {
      if (!blob) {
        setErrorMsg("Could not create the PNG. Please try again.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.download = `pvc-auto-crop-${paperLayout}-300dpi.png`;
      a.href = url;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  };

  const buildPdf = async () => {
    const { jsPDF } = await import("jspdf");
    const sheet = buildSheetCanvas();
    // Page size matches the sheet pixels at 300 DPI so cards print true-size.
    const wMm = (sheet.width / 300) * 25.4;
    const hMm = (sheet.height / 300) * 25.4;
    const doc = new jsPDF({
      orientation: wMm > hMm ? "landscape" : "portrait",
      unit: "mm",
      format: [wMm, hMm],
    });
    doc.addImage(sheet.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, wMm, hMm);
    return doc;
  };

  const handleDownloadPdf = async () => {
    try {
      const doc = await buildPdf();
      doc.save(`pvc-auto-crop-${paperLayout}-300dpi.pdf`);
    } catch {
      setErrorMsg("Could not create the PDF. Try Save PNG instead.");
    }
  };

  const handlePrint = async () => {
    try {
      const doc = await buildPdf();
      doc.autoPrint();
      const win = window.open(doc.output("bloburl"), "_blank", "noopener,noreferrer");
      if (!win) {
        setErrorMsg("Print window was blocked. Allow pop-ups or download the PDF.");
      }
    } catch {
      setErrorMsg("Could not prepare the print sheet. Download the PDF instead.");
    }
  };

  const resetAll = () => {
    setSourceCanvas(null);
    setFileName("");
    setPendingPdfBytes(null);
    setPdfPassword("");
    setPdfPasswordError(null);
    setBrightness(100);
    setContrast(100);
    setFrontRot(0);
    setBackRot(0);
    setErrorMsg(null);
  };

  const stageImgUrl = useMemo(
    () => (sourceCanvas ? sourceCanvas.toDataURL("image/jpeg", 0.9) : ""),
    [sourceCanvas]
  );

  // Hidden reusable file input
  const fileInput = (
    <input
      ref={fileInputRef}
      type="file"
      accept=".pdf,application/pdf,image/jpeg,image/png,image/webp"
      onChange={handleFileChange}
      aria-label="Choose Aadhaar PDF or ID Image"
      className="sr-only"
    />
  );

  const passwordModal = (
    <>
        {/* Password-Protected e-Aadhaar PDF Modal */}
        {pendingPdfBytes && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pdf-pass-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void loadPdfBytes(pendingPdfBytes, pdfPassword);
              }}
              className="w-full max-w-md bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-lg)] p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-full bg-[var(--color-surface-strong)] text-[var(--color-accent)] flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 id="pdf-pass-title" className="text-base font-bold text-[var(--color-text-primary)]">
                    Unlock e-Aadhaar PDF
                  </h3>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
                    Enter PDF password (usually first 4 letters of Name in CAPS + Year of Birth,
                    e.g. ANIL1995).
                  </p>
                </div>
              </div>

              {pdfPasswordError && (
                <div className="text-xs font-semibold text-[var(--color-error-text)] bg-[var(--color-error-bg)] border border-[var(--color-error-border)] rounded-[var(--radius-xs)] px-3 py-2">
                  {pdfPasswordError}
                </div>
              )}

              <input
                type="password"
                autoFocus
                value={pdfPassword}
                onChange={(e) => setPdfPassword(e.target.value)}
                placeholder="Enter e-Aadhaar PDF password..."
                aria-label="PDF Password"
                className="w-full px-3 py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-sm text-[var(--color-text-primary)]"
                required
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPendingPdfBytes(null);
                    setPdfPassword("");
                    setPdfPasswordError(null);
                  }}
                  className="px-4 py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-xs font-bold text-[var(--color-text-secondary)]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoadingFile}
                  className="px-4 py-2 rounded-[var(--radius-xs)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] text-xs font-bold"
                >
                  {isLoadingFile ? "Unlocking..." : "Unlock PDF"}
                </button>
              </div>
            </form>
          </div>
        )}
    </>
  );

  // PRE-UPLOAD STATE (Dropzone matching mycafetools.com/tool/pvc-auto-crop/)
  if (!sourceCanvas) {
    return (
      <div
        className="p-5 sm:p-6 space-y-4"
        onPaste={handlePaste}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        {fileInput}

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
              Select or Drop e-Aadhaar PDF or ID Card Scan
            </h2>
            <p className="text-[12px] text-[var(--color-text-secondary)] max-w-xl mx-auto leading-relaxed">
              Upload your official e-Aadhaar PDF (password-protected supported) or photo/scan, or
              paste from clipboard (Ctrl+V). Preset crop boxes are placed over the Front &amp; Back cards — drag to adjust — then export
              at exact 85.6 × 54.0 mm CR-80 scale.
            </p>
          </div>

          <div className="flex justify-center pt-1">
            <button
              type="button"
              disabled={isLoadingFile}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-xs)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] disabled:opacity-50 active:scale-[0.98] text-[var(--color-on-accent)] text-[12.5px] font-bold cursor-pointer shadow-[var(--shadow-2)] transition-all"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>
                {isLoadingFile ? "Loading Document..." : "Choose Aadhaar PDF or ID Image"}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-2 text-[11px] font-semibold text-[var(--color-text-secondary)]">
            <span>✦ Preset Front &amp; Back Crop Boxes</span>
            <span>✦ Password Protected PDF Support</span>
            <span>✦ 300 DPI True Scale Printing</span>
            <span>✦ Drag Boxes to Adjust</span>
          </div>
        </div>

        {passwordModal}
      </div>
    );
  }

  // POST-UPLOAD 2-COLUMN WORKSPACE (A-to-Z Clone)
  return (
    <div
      className={
        fullscreen
          ? "fixed inset-0 z-50 bg-[var(--color-surface-muted)] overflow-auto p-3"
          : ""
      }
    >
      {fileInput}
      {passwordModal}

      {(errorMsg || noticeMsg) && (
        <div
          role="alert"
          className="m-4 mb-0 p-3 rounded-[var(--radius-sm)] bg-[var(--color-error-bg)] border border-[var(--color-error-border)] text-[var(--color-error-text)] text-xs font-semibold flex items-center justify-between gap-2 no-print"
        >
          <span>{errorMsg || noticeMsg}</span>
          <button
            type="button"
            onClick={() => { setErrorMsg(null); setNoticeMsg(null); }}
            className="underline text-[11px]"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[760px]">
        {/* LEFT SIDEBAR: Steps 1-4 + Sticky EXPORT & PRINT Footer */}
        <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] bg-[var(--color-surface-muted)] flex flex-col justify-between max-h-[820px] no-print">
          <div className="p-4 space-y-5 overflow-y-auto flex-1">
            {/* Step 1: Crop Mode & Card Selection */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10.5px] flex items-center justify-center">
                    1
                  </span>
                  <span>Crop Mode &amp; Card Selection</span>
                </h2>
                <span className="px-2 py-0.5 rounded-[var(--radius-xs)] bg-[var(--color-surface-subtle)] border border-[var(--color-border-default)] text-[10px] font-bold text-[var(--color-text-muted)]">
                  CR-80 PVC
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  aria-pressed={cropMode === "dual"}
                  onClick={() => setCropMode("dual")}
                  className={`py-1.5 px-2 rounded-[var(--radius-xs)] text-[11px] font-bold border ${
                    cropMode === "dual"
                      ? "bg-[var(--color-surface-strong)] text-[var(--color-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  Dual (Front+Back)
                </button>
                <button
                  type="button"
                  aria-pressed={cropMode === "single"}
                  onClick={() => {
                    setCropMode("single");
                    setActiveSide("front");
                  }}
                  className={`py-1.5 px-2 rounded-[var(--radius-xs)] text-[11px] font-bold border ${
                    cropMode === "single"
                      ? "bg-[var(--color-surface-strong)] text-[var(--color-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  Single Card
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  aria-pressed={activeSide === "front"}
                  onClick={() => setActiveSide("front")}
                  className={`py-1.5 px-2.5 rounded-[var(--radius-xs)] text-[11px] font-bold border flex items-center justify-between ${
                    activeSide === "front"
                      ? "border-[var(--color-accent)] bg-[var(--color-surface-strong)] text-[var(--color-text-primary)]"
                      : "border-[var(--color-border-default)] bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
                    Front Card
                  </span>
                  {activeSide === "front" && (
                    <span className="px-1.5 py-0.2 rounded bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[9.5px]">
                      Active
                    </span>
                  )}
                </button>

                {cropMode === "dual" && (
                  <button
                    type="button"
                    aria-pressed={activeSide === "back"}
                    onClick={() => setActiveSide("back")}
                    className={`py-1.5 px-2.5 rounded-[var(--radius-xs)] text-[11px] font-bold border flex items-center justify-between ${
                      activeSide === "back"
                        ? "border-[var(--color-badge-blue-text)] bg-[var(--color-badge-blue-bg)] text-[var(--color-text-primary)]"
                        : "border-[var(--color-border-default)] bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[var(--color-badge-blue-text)]" />
                      Back Card
                    </span>
                    {activeSide === "back" && (
                      <span className="px-1.5 py-0.2 rounded bg-[var(--color-badge-blue-text)] text-[var(--color-on-accent)] text-[9.5px]">
                        Active
                      </span>
                    )}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setFrontBox(isPdf ? DEFAULT_FRONT_BOX : { x: 0.05, y: 0.15, w: 0.42, h: 0.55 });
                    setBackBox(isPdf ? DEFAULT_BACK_BOX : { x: 0.53, y: 0.15, w: 0.42, h: 0.55 });
                  }}
                  className="py-1.5 px-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] hover:border-[var(--color-accent)] text-[11px] font-bold text-[var(--color-text-primary)] inline-flex items-center justify-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                  Reset Aadhaar Boxes
                </button>
                <button
                  type="button"
                  disabled={cropMode !== "dual"}
                  onClick={() => {
                    const tmp = frontBox;
                    setFrontBox(backBox);
                    setBackBox(tmp);
                  }}
                  className="py-1.5 px-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] hover:border-[var(--color-accent)] disabled:opacity-50 text-[11px] font-bold text-[var(--color-text-primary)] inline-flex items-center justify-center gap-1"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                  Swap Sides
                </button>
              </div>
            </div>

            {/* Step 2: Live CR-80 Card Previews */}
            <div className="space-y-2 pt-3 border-t border-[var(--color-border-default)]">
              <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10.5px] flex items-center justify-center">
                  2
                </span>
                <span>Live CR-80 Card Previews</span>
              </h2>

              <div className="grid grid-cols-2 gap-2">
                <div className="border border-[var(--color-accent)] rounded-[var(--radius-sm)] p-2 space-y-1.5 bg-[var(--color-surface-subtle)]">
                  <div className="flex items-center justify-between text-[10.5px]">
                    <span className="font-bold text-[var(--color-accent)]">Front Side</span>
                    <span className="px-1.5 py-0.2 rounded bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] text-[9.5px] font-bold">
                      {frontRot}°
                    </span>
                  </div>
                  <canvas
                    ref={frontPreviewRef}
                    className="w-full aspect-[85.6/54] rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)]"
                  />
                  <button
                    type="button"
                    onClick={() => setFrontRot((r) => (r + 90) % 360)}
                    className="w-full py-1 rounded-[var(--radius-xs)] bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] text-[10px] font-bold text-[var(--color-text-primary)] inline-flex items-center justify-center gap-1"
                  >
                    <RotateCw className="w-3 h-3" aria-hidden="true" />
                    Rotate 90°
                  </button>
                </div>

                {cropMode === "dual" && (
                  <div className="border border-[var(--color-badge-blue-text)] rounded-[var(--radius-sm)] p-2 space-y-1.5 bg-[var(--color-surface-subtle)]">
                    <div className="flex items-center justify-between text-[10.5px]">
                      <span className="font-bold text-[var(--color-badge-blue-text)]">
                        Back Side
                      </span>
                      <span className="px-1.5 py-0.2 rounded bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] text-[9.5px] font-bold">
                        {backRot}°
                      </span>
                    </div>
                    <canvas
                      ref={backPreviewRef}
                      className="w-full aspect-[85.6/54] rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)]"
                    />
                    <button
                      type="button"
                      onClick={() => setBackRot((r) => (r + 90) % 360)}
                      className="w-full py-1 rounded-[var(--radius-xs)] bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] text-[10px] font-bold text-[var(--color-text-primary)] inline-flex items-center justify-center gap-1"
                    >
                      <RotateCw className="w-3 h-3" aria-hidden="true" />
                      Rotate 90°
                    </button>
                  </div>
                )}
              </div>

              <p className="text-[10px] text-[var(--color-text-muted)] text-center">
                CR-80 Standard: 85.6 × 54.0 mm (1011 × 638 px @ 300 DPI)
              </p>
            </div>

            {/* Step 3: Finishing & Enhancements */}
            <div className="space-y-2.5 pt-3 border-t border-[var(--color-border-default)]">
              <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10.5px] flex items-center justify-center">
                  3
                </span>
                <span>Finishing &amp; Enhancements</span>
              </h2>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label
                    htmlFor="pvc-border-select"
                    className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1"
                  >
                    Cutting Border
                  </label>
                  <select
                    id="pvc-border-select"
                    value={borderStyle}
                    onChange={(e) => setBorderStyle(e.target.value as BorderStyle)}
                    className="w-full px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] bg-[var(--color-surface-muted)]"
                  >
                    <option value="black">1px Black Cut Line (Best)</option>
                    <option value="gray">1px Subtle Gray Border</option>
                    <option value="dashed">Dashed Guide Border</option>
                    <option value="none">Borderless</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="pvc-corner-select"
                    className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1"
                  >
                    Corner Shape
                  </label>
                  <select
                    id="pvc-corner-select"
                    value={cornerShape}
                    onChange={(e) => setCornerShape(e.target.value as CornerShape)}
                    className="w-full px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] bg-[var(--color-surface-muted)]"
                  >
                    <option value="square">Square (Standard)</option>
                    <option value="rounded">Rounded (CR-80 3.2mm)</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10.5px] font-semibold mb-1">
                  <label htmlFor="pvc-bright" className="text-[var(--color-text-secondary)]">
                    Brightness
                  </label>
                  <span className="text-[var(--color-accent)] font-bold">{brightness}%</span>
                </div>
                <input
                  id="pvc-bright"
                  type="range"
                  min={60}
                  max={140}
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>

              <div>
                <div className="flex justify-between text-[10.5px] font-semibold mb-1">
                  <label htmlFor="pvc-contrast" className="text-[var(--color-text-secondary)]">
                    Contrast
                  </label>
                  <span className="text-[var(--color-accent)] font-bold">{contrast}%</span>
                </div>
                <input
                  id="pvc-contrast"
                  type="range"
                  min={60}
                  max={150}
                  value={contrast}
                  onChange={(e) => setContrast(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setBrightness(106);
                  setContrast(118);
                }}
                className="w-full py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] hover:border-[var(--color-accent)] text-[11px] font-bold text-[var(--color-text-primary)] inline-flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                Auto Text &amp; Contrast Boost
              </button>
            </div>

            {/* Step 4: Print Layout Preset */}
            <div className="space-y-2 pt-3 border-t border-[var(--color-border-default)]">
              <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10.5px] flex items-center justify-center">
                  4
                </span>
                <span>Print Layout Preset</span>
              </h2>
              <div>
                <label
                  htmlFor="pvc-layout-select"
                  className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1"
                >
                  Paper Arrangement
                </label>
                <select
                  id="pvc-layout-select"
                  value={paperLayout}
                  onChange={(e) => setPaperLayout(e.target.value as PaperLayout)}
                  className="w-full px-2.5 py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] font-medium bg-[var(--color-surface-muted)]"
                >
                  <option value="a4-side">
                    A4 Sheet: Side-by-Side (Top-Aligned)
                  </option>
                  <option value="a4-stacked">
                    A4 Sheet: Stacked Fold (Top/Bottom with Center Fold Line)
                  </option>
                  <option value="4x6-dual">
                    4×6 Photo Paper: Dual Card Stacked (1200 × 1800 @ 300 DPI)
                  </option>
                  <option value="single-png">
                    Card PNG (Front &amp; Back in one image, 1011 × 638 px each)
                  </option>
                </select>
              </div>
              <p className="text-[10px] text-[var(--color-text-muted)]">
                Cards are placed near the top of the A4 sheet so the rest of the page can be reused.
              </p>
            </div>
          </div>

          {/* Sticky Bottom Footer: EXPORT & PRINT */}
          <div className="border-t border-[var(--color-border-default)] bg-[var(--color-surface-muted)] p-3.5 space-y-2">
            <div className="flex items-center justify-between text-[10.5px]">
              <div>
                <div className="font-extrabold text-[var(--color-text-primary)] uppercase">
                  Export &amp; Print
                </div>
                <div className="text-[var(--color-text-muted)]">Direct 300 DPI CR-80 output</div>
              </div>
              <span className="px-2 py-0.5 rounded-[var(--radius-xs)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] font-bold">
                300 DPI
              </span>
            </div>
            <button
              type="button"
              onClick={() => void handleDownloadPdf()}
              className="w-full py-2 rounded-[var(--radius-xs)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] text-[12px] font-bold inline-flex items-center justify-center gap-1.5 shadow-[var(--shadow-2)]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download 300 DPI Print PDF
            </button>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={handleSavePng}
                className="py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] font-bold text-[var(--color-text-primary)] hover:bg-[var(--color-surface-subtle)]"
              >
                Save PNG
              </button>
              <button
                type="button"
                onClick={() => void handlePrint()}
                className="py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] font-bold text-[var(--color-text-primary)] hover:bg-[var(--color-surface-subtle)]"
              >
                Print
              </button>
              <button
                type="button"
                onClick={resetAll}
                className="py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] font-bold text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-subtle)]"
              >
                Reset
              </button>
            </div>
          </div>
        </aside>

        {/* RIGHT CANVAS PANEL */}
        <div className="lg:col-span-8 bg-[var(--color-surface-subtle)] flex flex-col justify-between">
          {/* Top Canvas Toolbar */}
          <div className="px-4 py-2.5 border-b border-[var(--color-border-default)] bg-[var(--color-surface-muted)] space-y-2 no-print">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 border border-[var(--color-border-default)] rounded-[var(--radius-step8)] px-2.5 py-1 text-[11px] font-bold text-[var(--color-text-primary)]">
                <button type="button" aria-label="Zoom out" onClick={() => setZoom((z) => Math.max(60, z - 10))}>
                  −
                </button>
                <span>{zoom}%</span>
                <button type="button" aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(140, z + 10))}>
                  +
                </button>
              </div>

              <div className="inline-flex p-0.5 rounded-[var(--radius-step8)] bg-[var(--color-surface-subtle)] border border-[var(--color-border-default)]">
                <button
                  type="button"
                  onClick={() => setViewMode("crop")}
                  className={`px-3 py-1 rounded-[var(--radius-step8)] text-[11px] font-bold inline-flex items-center gap-1 ${
                    viewMode === "crop"
                      ? "bg-[var(--color-surface-muted)] text-[var(--color-text-primary)] shadow-[var(--shadow-3)]"
                      : "text-[var(--color-text-muted)]"
                  }`}
                >
                  <Scissors className="w-3 h-3" aria-hidden="true" />
                  Crop Document
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("sheet")}
                  className={`px-3 py-1 rounded-[var(--radius-step8)] text-[11px] font-bold inline-flex items-center gap-1 ${
                    viewMode === "sheet"
                      ? "bg-[var(--color-surface-muted)] text-[var(--color-text-primary)] shadow-[var(--shadow-3)]"
                      : "text-[var(--color-text-muted)]"
                  }`}
                >
                  <FileText className="w-3 h-3" aria-hidden="true" />
                  Sheet Preview
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
              <span className="px-2.5 py-0.5 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)]">
                {cropMode === "dual" ? "Dual Card Mode" : "Single Card Mode"}
              </span>
              <span className="text-[var(--color-text-muted)] truncate max-w-[180px]">
                {fileName}
              </span>
              <div className="ml-auto flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoom(100)}
                  className="px-2.5 py-1 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] hover:border-[var(--color-accent)] inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  Fit
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-2.5 py-1 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] hover:border-[var(--color-accent)] inline-flex items-center gap-1"
                >
                  <FolderOpen className="w-3 h-3" aria-hidden="true" />
                  File
                </button>
                <button
                  type="button"
                  onClick={() => setFullscreen((v) => !v)}
                  className="px-2.5 py-1 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] hover:border-[var(--color-accent)] inline-flex items-center gap-1"
                >
                  {fullscreen ? (
                    <Minimize2 className="w-3 h-3" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="w-3 h-3" aria-hidden="true" />
                  )}
                  {fullscreen ? "Exit Full" : "Full Screen"}
                </button>
              </div>
            </div>
          </div>

          {/* Dotted Grid Stage */}
          <div
            className="flex-1 overflow-auto p-6 flex items-center justify-center"
            style={{
              backgroundImage:
                "radial-gradient(var(--color-border-strong) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          >
            {viewMode === "crop" ? (
              <div
                ref={stageRef}
                className="relative bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] shadow-[var(--shadow-sheet)] select-none"
                style={{
                  width: `${Math.round(520 * (zoom / 100))}px`,
                  aspectRatio: `${sourceCanvas.width} / ${sourceCanvas.height}`,
                }}
              >
                <img
                  src={stageImgUrl}
                  alt="Uploaded document"
                  draggable={false}
                  className="w-full h-full object-contain pointer-events-none"
                />

                {/* Green Front Crop Box */}
                <div
                  tabIndex={0}
                  role="button"
                  aria-label="Front crop box. Drag to move, or focus and use arrow keys."
                  onKeyDown={nudgeBox("front")}
                  onPointerDown={(e) => onBoxPointerDown(e, "front", "move")}
                  style={{
                    left: `${frontBox.x * 100}%`,
                    top: `${frontBox.y * 100}%`,
                    width: `${frontBox.w * 100}%`,
                    height: `${frontBox.h * 100}%`,
                  }}
                  className="absolute border-2 border-[var(--color-accent)] bg-[var(--color-accent)]/10 cursor-move"
                >
                  <span className="absolute -top-5 left-0 px-2 py-0.5 rounded-[var(--radius-xs)] bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[9.5px] font-bold whitespace-nowrap">
                    Front (85.6 × 54 mm)
                  </span>
                  <div
                    onPointerDown={(e) => onBoxPointerDown(e, "front", "resize")}
                    title="Drag to resize Front box"
                    className="absolute -bottom-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[var(--color-surface-muted)] border-2 border-[var(--color-accent)] cursor-nwse-resize"
                  />
                </div>

                {/* Blue Back Crop Box */}
                {cropMode === "dual" && (
                  <div
                    tabIndex={0}
                    role="button"
                    aria-label="Back crop box. Drag to move, or focus and use arrow keys."
                    onKeyDown={nudgeBox("back")}
                    onPointerDown={(e) => onBoxPointerDown(e, "back", "move")}
                    style={{
                      left: `${backBox.x * 100}%`,
                      top: `${backBox.y * 100}%`,
                      width: `${backBox.w * 100}%`,
                      height: `${backBox.h * 100}%`,
                    }}
                    className="absolute border-2 border-[var(--color-badge-blue-text)] bg-[var(--color-badge-blue-text)]/10 cursor-move"
                  >
                    <span className="absolute -top-5 left-0 px-2 py-0.5 rounded-[var(--radius-xs)] bg-[var(--color-badge-blue-text)] text-[var(--color-on-accent)] text-[9.5px] font-bold whitespace-nowrap">
                      Back (85.6 × 54 mm)
                    </span>
                    <div
                      onPointerDown={(e) => onBoxPointerDown(e, "back", "resize")}
                      title="Drag to resize Back box"
                      className="absolute -bottom-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[var(--color-surface-muted)] border-2 border-[var(--color-badge-blue-text)] cursor-nwse-resize"
                    />
                  </div>
                )}
              </div>
            ) : (
              <canvas
                ref={sheetPreviewRef}
                className="max-w-full max-h-[600px] bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] shadow-[var(--shadow-sheet)]"
              />
            )}

            {/* Keep sheetPreviewRef mounted even when viewing crop mode so exports always work */}
            {viewMode === "crop" && <canvas ref={sheetPreviewRef} className="hidden" />}
          </div>

          {/* Bottom Canvas Bar */}
          <div className="px-4 py-2.5 border-t border-[var(--color-border-default)] bg-[var(--color-surface-muted)] flex flex-wrap items-center justify-between gap-2 no-print">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-[var(--color-text-secondary)]">
              <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
              Drag Green (Front) / Blue (Back) box, or focus a box and use Arrow keys (Shift = bigger step)
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void handlePrint()}
                className="px-3.5 py-1.5 rounded-[var(--radius-xs)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] text-[11.5px] font-bold inline-flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                Print Sheet
              </button>
              <button
                type="button"
                onClick={() => void handleDownloadPdf()}
                className="px-3.5 py-1.5 rounded-[var(--radius-xs)] bg-[var(--color-text-primary)] hover:bg-[var(--color-text-tertiary)] text-[var(--color-on-accent)] text-[11.5px] font-bold inline-flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Download PDF
              </button>
              <button
                type="button"
                onClick={handleSavePng}
                className="px-3.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-surface-subtle)] text-[11.5px] font-bold text-[var(--color-text-primary)] inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Save PNG
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
