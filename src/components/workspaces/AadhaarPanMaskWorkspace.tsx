"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Download,
  FileText,
  Printer,
  RotateCcw,
  RotateCw,
  ShieldCheck,
  Upload,
} from "lucide-react";

type MaskPattern = "uidai" | "black" | "blur" | "white";
type WatermarkColor = "red" | "blue" | "black";
type SheetLayout = "top-1" | "top-2" | "single-pvc";

export function AadhaarPanMaskWorkspace() {
  const [frontImg, setFrontImg] = useState<HTMLImageElement | null>(null);
  const [backImg, setBackImg] = useState<HTMLImageElement | null>(null);
  const [activeSide, setActiveSide] = useState<"front" | "back">("front");
  const [rotFront, setRotFront] = useState(0);
  const [rotBack, setRotBack] = useState(0);
  const [statusMsg, setStatusMsg] = useState("");
  const rotation = activeSide === "front" ? rotFront : rotBack;
  const setRotation = (fn: (r: number) => number) =>
    activeSide === "front" ? setRotFront(fn) : setRotBack(fn);

  const [maskPattern, setMaskPattern] = useState<MaskPattern>("uidai");
  const [maskText, setMaskText] = useState("XXXX XXXX");
  const [posX, setPosX] = useState(260);
  const [posY, setPosY] = useState(390);
  const [boxW, setBoxW] = useState(270);
  const [boxH, setBoxH] = useState(48);

  const [useWatermark, setUseWatermark] = useState(true);
  const [wmColor, setWmColor] = useState<WatermarkColor>("red");
  const [wmText, setWmText] = useState("FOR KYC VERIFICATION ONLY");
  const [sheetLayout, setSheetLayout] = useState<SheetLayout>("top-1");
  const [zoom, setZoom] = useState(100);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const acceptFile = (side: "front" | "back", file: File) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setStatusMsg("Unsupported file. Upload a JPG, PNG, or WEBP image.");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setStatusMsg("File exceeds 15 MB. Choose a smaller image.");
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      if (side === "front") setFrontImg(img);
      else setBackImg(img);
      setActiveSide(side);
      setStatusMsg("");
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setStatusMsg("Could not read that image. Try another JPG or PNG.");
    };
    img.src = url;
  };

  const onFile =
    (side: "front" | "back") => (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (file) acceptFile(side, file);
    };

  const applyPreset = (preset: "8digits" | "qr" | "dob" | "pan" | "reset") => {
    if (preset === "8digits") {
      setMaskPattern("uidai");
      setMaskText("XXXX XXXX");
      setPosX(260);
      setPosY(390);
      setBoxW(270);
      setBoxH(48);
    } else if (preset === "qr") {
      setMaskPattern("black");
      setMaskText("");
      setPosX(660);
      setPosY(190);
      setBoxW(260);
      setBoxH(260);
    } else if (preset === "dob") {
      setMaskPattern("black");
      setMaskText("");
      setPosX(330);
      setPosY(255);
      setBoxW(210);
      setBoxH(36);
    } else if (preset === "pan") {
      setMaskPattern("uidai");
      setMaskText("XXXXX 1234X");
      setPosX(120);
      setPosY(240);
      setBoxW(260);
      setBoxH(46);
    } else {
      setMaskPattern("uidai");
      setMaskText("XXXX XXXX");
      setPosX(260);
      setPosY(390);
      setBoxW(270);
      setBoxH(48);
      setUseWatermark(true);
      setWmText("FOR KYC VERIFICATION ONLY");
    }
  };

  const renderCard = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      w: number,
      h: number,
      img: HTMLImageElement | null,
      rot: number
    ) => {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);

      const bx = Math.min(posX, w - 20);
      const by = Math.min(posY, h - 20);
      const bw = Math.min(boxW, w - bx);
      const bh = Math.min(boxH, h - by);

      const drawOverlay = () => {
        if (maskPattern === "uidai" || maskPattern === "white") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(bx, by, bw, bh);
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 2;
          ctx.strokeRect(bx, by, bw, bh);
          if (maskPattern === "uidai" && maskText.trim()) {
            ctx.fillStyle = "#0f172a";
            ctx.font = "bold 28px monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(maskText, bx + bw / 2, by + bh / 2, Math.max(10, bw - 12));
          }
        } else if (maskPattern === "black") {
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx, by, bw, bh);
        } else {
          // Opaque pixelation: shrink the region to a few pixels and scale
          // back up, so the original digits cannot show through.
          const tmp = document.createElement("canvas");
          tmp.width = Math.max(2, Math.round(bw / 18));
          tmp.height = Math.max(2, Math.round(bh / 18));
          const tctx = tmp.getContext("2d");
          if (tctx) {
            tctx.drawImage(ctx.canvas, bx, by, bw, bh, 0, 0, tmp.width, tmp.height);
            ctx.save();
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(tmp, 0, 0, tmp.width, tmp.height, bx, by, bw, bh);
            ctx.restore();
          } else {
            ctx.fillStyle = "#0f172a";
            ctx.fillRect(bx, by, bw, bh);
          }
        }

        if (useWatermark && wmText.trim()) {
          ctx.save();
          ctx.translate(w / 2, h / 2);
          ctx.rotate(-0.28);
          ctx.strokeStyle =
            wmColor === "red"
              ? "rgba(220, 38, 38, 0.6)"
              : wmColor === "blue"
              ? "rgba(29, 78, 216, 0.6)"
              : "rgba(15, 23, 42, 0.55)";
          ctx.fillStyle = ctx.strokeStyle;
          ctx.lineWidth = 3;
          ctx.strokeRect(-260, -28, 520, 56);
          ctx.font = "bold 22px sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(wmText.toUpperCase(), 0, 0, 500);
          ctx.restore();
        }
      };

      if (!img) {
        // Sample preview only; export is disabled until a real image loads.
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 3;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = "#dc2626";
        ctx.fillRect(32, 28, w - 64, 14);
        ctx.fillStyle = "#16a34a";
        ctx.fillRect(32, 46, w - 64, 14);
        ctx.fillStyle = "#0f172a";
        ctx.font = "bold 26px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("SAMPLE CARD — UPLOAD YOUR IMAGE", w / 2, 102);
        ctx.fillStyle = "#f1f5f9";
        ctx.fillRect(50, 140, 180, 210);
        ctx.strokeStyle = "#94a3b8";
        ctx.strokeRect(50, 140, 180, 210);
        ctx.fillStyle = "#64748b";
        ctx.font = "bold 18px sans-serif";
        ctx.fillText("PHOTO", 140, 250);
        ctx.textAlign = "left";
        ctx.fillStyle = "#0f172a";
        ctx.font = "bold 24px sans-serif";
        ctx.fillText("Name: Sample Name", 260, 180);
        ctx.font = "20px sans-serif";
        ctx.fillText("DOB: 01/01/2000", 260, 225);
        ctx.fillText("Gender: —", 260, 265);
        ctx.font = "bold 30px monospace";
        ctx.fillText("0000 0000 1234", 260, 420);
        drawOverlay();
        return;
      }

      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate((rot * Math.PI) / 180);
      const destW = rot % 180 === 0 ? w : h;
      const destH = rot % 180 === 0 ? h : w;
      // Center-crop to card ratio instead of stretching.
      const targetRatio = destW / destH;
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
      ctx.drawImage(img, sx, sy, sw, sh, -destW / 2, -destH / 2, destW, destH);
      ctx.restore();
      drawOverlay();
    },
    [maskPattern, maskText, posX, posY, boxW, boxH, useWatermark, wmColor, wmText]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = 1011;
    canvas.height = 638;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    renderCard(
      ctx,
      1011,
      638,
      activeSide === "front" ? frontImg : backImg,
      activeSide === "front" ? rotFront : rotBack
    );
  }, [renderCard, activeSide, frontImg, backImg, rotFront, rotBack]);

  const activeImg = activeSide === "front" ? frontImg : backImg;
  const hasAny = Boolean(frontImg || backImg);

  const renderSideDataUrl = (img: HTMLImageElement, rot: number): string => {
    const c = document.createElement("canvas");
    c.width = 1011;
    c.height = 638;
    const ctx = c.getContext("2d");
    if (ctx) renderCard(ctx, 1011, 638, img, rot);
    return c.toDataURL("image/jpeg", 0.95);
  };

  const downloadPng = () => {
    if (!activeImg) {
      setStatusMsg("Upload the " + activeSide + " image first — the sample card cannot be downloaded.");
      return;
    }
    const c = document.createElement("canvas");
    c.width = 1011;
    c.height = 638;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    renderCard(ctx, 1011, 638, activeImg, rotation);
    c.toBlob((blob) => {
      if (!blob) {
        setStatusMsg("Could not create the PNG. Please try again.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.download = `masked-id-${activeSide}.png`;
      a.href = url;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  };

  const buildPdf = async () => {
    const { jsPDF } = await import("jspdf");
    if (sheetLayout === "single-pvc") {
      if (!activeImg) return null;
      const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: [85.6, 54] });
      doc.addImage(renderSideDataUrl(activeImg, rotation), "JPEG", 0, 0, 85.6, 54);
      return doc;
    }
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const pairs = sheetLayout === "top-2" ? 2 : 1;
    for (let i = 0; i < pairs; i++) {
      const y = 18 + i * 66;
      if (frontImg) doc.addImage(renderSideDataUrl(frontImg, rotFront), "JPEG", 15, y, 85.6, 54);
      if (backImg) doc.addImage(renderSideDataUrl(backImg, rotBack), "JPEG", 108, y, 85.6, 54);
    }
    return doc;
  };

  const downloadPdf = async (printNow = false) => {
    if (!hasAny) {
      setStatusMsg("Upload at least one side first — the sample card cannot be downloaded.");
      return;
    }
    try {
      const doc = await buildPdf();
      if (!doc) {
        setStatusMsg("Upload the " + activeSide + " image for the single-card layout.");
        return;
      }
      if (printNow) {
        doc.autoPrint();
        const win = window.open(doc.output("bloburl"), "_blank", "noopener,noreferrer");
        if (!win) setStatusMsg("Print window was blocked. Allow pop-ups or download the PDF.");
      } else {
        doc.save("masked-aadhaar-pan-a4.pdf");
      }
    } catch {
      setStatusMsg("Could not create the PDF. Try downloading the PNG instead.");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[720px]">
      {/* Left Sidebar */}
      <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] bg-[var(--color-surface-muted)] flex flex-col justify-between max-h-[780px] no-print">
        <div className="p-4 space-y-5 overflow-y-auto flex-1">
          {statusMsg && (
            <p role="alert" className="text-xs font-semibold text-[var(--color-error-text)]">
              {statusMsg}
            </p>
          )}
          {/* 1. Upload */}
          <div className="space-y-2">
            <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10.5px] flex items-center justify-center">
                1
              </span>
              <span>Upload ID Card Document</span>
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <label
                className="py-2 px-2.5 rounded-[var(--radius-xs)] border border-dashed border-[var(--color-border-strong)] hover:border-[var(--color-accent)] text-center text-[11px] font-bold text-[var(--color-text-primary)] cursor-pointer inline-flex items-center justify-center gap-1"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) acceptFile("front", f); }}
              >
                <Upload className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                <span>Upload Front *</span>
                <input type="file" accept="image/jpeg,image/png,image/webp" onChange={onFile("front")} className="sr-only" />
              </label>
              <label
                className="py-2 px-2.5 rounded-[var(--radius-xs)] border border-dashed border-[var(--color-border-strong)] hover:border-[var(--color-accent)] text-center text-[11px] font-bold text-[var(--color-text-primary)] cursor-pointer inline-flex items-center justify-center gap-1"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) acceptFile("back", f); }}
              >
                <Upload className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                <span>Upload Back</span>
                <input type="file" accept="image/jpeg,image/png,image/webp" onChange={onFile("back")} className="sr-only" />
              </label>
            </div>
          </div>

          {/* 2. 1-Click Mask Presets */}
          <div className="space-y-2 pt-3 border-t border-[var(--color-border-default)]">
            <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10.5px] flex items-center justify-center">
                2
              </span>
              <span>1-Click Mask Presets</span>
            </h2>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => applyPreset("8digits")}
                className="px-2.5 py-1 rounded-[var(--radius-xs)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[11px] font-bold"
              >
                First 8 Digits
              </button>
              <button
                type="button"
                onClick={() => applyPreset("qr")}
                className="px-2.5 py-1 rounded-[var(--radius-xs)] bg-[var(--color-surface-muted)] text-[var(--color-text-primary)] border border-[var(--color-border-default)] text-[11px] font-bold"
              >
                Mask QR
              </button>
              <button
                type="button"
                onClick={() => applyPreset("dob")}
                className="px-2.5 py-1 rounded-[var(--radius-xs)] bg-[var(--color-surface-muted)] text-[var(--color-text-primary)] border border-[var(--color-border-default)] text-[11px] font-bold"
              >
                Mask DOB
              </button>
              <button
                type="button"
                onClick={() => applyPreset("pan")}
                className="px-2.5 py-1 rounded-[var(--radius-xs)] bg-[var(--color-surface-muted)] text-[var(--color-text-primary)] border border-[var(--color-border-default)] text-[11px] font-bold"
              >
                Mask PAN
              </button>
              <button
                type="button"
                onClick={() => applyPreset("reset")}
                className="px-2.5 py-1 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] font-bold text-[var(--color-text-secondary)] inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          {/* 3. Redaction Box Style */}
          <div className="space-y-2.5 pt-3 border-t border-[var(--color-border-default)]">
            <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10.5px] flex items-center justify-center">
                3
              </span>
              <span>Redaction Box Style</span>
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1">
                  Mask Pattern
                </label>
                <select aria-label="Mask pattern"
                  value={maskPattern}
                  onChange={(e) => setMaskPattern(e.target.value as MaskPattern)}
                  className="w-full px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
                >
                  <option value="uidai">UIDAI (XXXX XXXX)</option>
                  <option value="black">Solid Black Bar</option>
                  <option value="blur">Pixelate (Opaque)</option>
                  <option value="white">Clean Whiteout</option>
                </select>
              </div>
              <div>
                <label className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1">
                  Mask Text
                </label>
                <input aria-label="Mask text"
                  type="text"
                  value={maskText}
                  onChange={(e) => setMaskText(e.target.value)}
                  className="w-full px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <div className="flex justify-between text-[10px] font-semibold">
                  <span>Position X</span>
                  <span>{posX}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={900}
                  aria-label="Mask position X"
                  value={posX}
                  onChange={(e) => setPosX(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-semibold">
                  <span>Position Y</span>
                  <span>{posY}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={580}
                  aria-label="Mask position Y"
                  value={posY}
                  onChange={(e) => setPosY(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-semibold">
                  <span>Width</span>
                  <span>{boxW}</span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={600}
                  aria-label="Mask width"
                  value={boxW}
                  onChange={(e) => setBoxW(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-semibold">
                  <span>Height</span>
                  <span>{boxH}</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={350}
                  aria-label="Mask height"
                  value={boxH}
                  onChange={(e) => setBoxH(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>
            </div>
          </div>

          {/* 4. KYC Watermark Stamp */}
          <div className="space-y-2 pt-3 border-t border-[var(--color-border-default)]">
            <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10.5px] flex items-center justify-center">
                4
              </span>
              <span>KYC Watermark Stamp</span>
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <select aria-label="Watermark on or off"
                value={useWatermark ? "yes" : "no"}
                onChange={(e) => setUseWatermark(e.target.value === "yes")}
                className="px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              >
                <option value="yes">Stamp KYC Watermark</option>
                <option value="no">No Watermark</option>
              </select>
              <select aria-label="Watermark color"
                value={wmColor}
                onChange={(e) => setWmColor(e.target.value as WatermarkColor)}
                className="px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              >
                <option value="red">Security Red</option>
                <option value="blue">Deep Blue</option>
                <option value="black">Carbon Black</option>
              </select>
            </div>
            <input aria-label="Watermark text"
              type="text"
              value={wmText}
              onChange={(e) => setWmText(e.target.value)}
              placeholder="Watermark Purpose Text"
              className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
            />
          </div>

          {/* 5. Paper Conservation Layout */}
          <div className="space-y-2 pt-3 border-t border-[var(--color-border-default)]">
            <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10.5px] flex items-center justify-center">
                5
              </span>
              <span>Paper Conservation Layout</span>
            </h2>
            <select aria-label="Sheet layout"
              value={sheetLayout}
              onChange={(e) => setSheetLayout(e.target.value as SheetLayout)}
              className="w-full px-2.5 py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
            >
              <option value="top-1">Top of A4: Front + Back Pair</option>
              <option value="top-2">Top of A4: 2 Pairs (Front + Back ×2)</option>
              <option value="single-pvc">Single Card Page (85.6 × 54 mm, active side)</option>
            </select>
          </div>
        </div>

        {/* Sticky Export Footer */}
        <div className="border-t border-[var(--color-border-default)] bg-[var(--color-surface-muted)] p-3.5 grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={downloadPng}
            className="py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] font-bold"
          >
            PNG
          </button>
          <button
            type="button"
            onClick={() => void downloadPdf(false)}
            className="py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] font-bold"
          >
            PDF
          </button>
          <button
            type="button"
            onClick={() => void downloadPdf(true)}
            className="py-2 rounded-[var(--radius-xs)] bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[11px] font-bold"
          >
            Print Sheet
          </button>
        </div>
      </aside>

      {/* Right Preview */}
      <div className="lg:col-span-8 bg-[var(--color-surface-subtle)] flex flex-col justify-between">
        <div className="px-4 py-2.5 border-b border-[var(--color-border-default)] bg-[var(--color-surface-muted)] flex flex-wrap items-center justify-between gap-2 no-print">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveSide("front")}
              className={`px-3 py-1 rounded-[var(--radius-xs)] text-[11px] font-bold border ${
                activeSide === "front"
                  ? "bg-[var(--color-surface-strong)] text-[var(--color-accent)] border-[var(--color-accent)]"
                  : "border-[var(--color-border-default)] text-[var(--color-text-secondary)]"
              }`}
            >
              Front Side
            </button>
            <button
              type="button"
              onClick={() => setActiveSide("back")}
              className={`px-3 py-1 rounded-[var(--radius-xs)] text-[11px] font-bold border ${
                activeSide === "back"
                  ? "bg-[var(--color-badge-blue-bg)] text-[var(--color-badge-blue-text)] border-[var(--color-badge-blue-text)]"
                  : "border-[var(--color-border-default)] text-[var(--color-text-secondary)]"
              }`}
            >
              Back Side
            </button>
            <button
              type="button"
              onClick={() => setRotation((r) => (r + 90) % 360)}
              className="px-2.5 py-1 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] font-bold inline-flex items-center gap-1"
            >
              <RotateCw className="w-3 h-3" aria-hidden="true" />
              Rotate 90°
            </button>
          </div>
          <div className="inline-flex items-center gap-2 border border-[var(--color-border-default)] rounded-[var(--radius-step8)] px-2.5 py-1 text-[11px] font-bold">
            <button type="button" aria-label="Zoom out" onClick={() => setZoom((z) => Math.max(70, z - 10))}>
              −
            </button>
            <span>{zoom}%</span>
            <button type="button" aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(120, z + 10))}>
              +
            </button>
          </div>
        </div>

        <div
          className="flex-1 p-6 flex items-center justify-center overflow-auto"
          style={{
            backgroundImage: "radial-gradient(var(--color-border-strong) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        >
          <canvas
            ref={canvasRef}
            className="max-w-full bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] shadow-[var(--shadow-sheet)] transition-transform"
            style={{ width: `${Math.round(520 * (zoom / 100))}px` }}
          />
        </div>

        <div className="px-4 py-2.5 border-t border-[var(--color-border-default)] bg-[var(--color-surface-muted)] flex flex-wrap items-center justify-between gap-2 no-print">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--color-text-secondary)]">
            <ShieldCheck className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
            Mask covers the first 8 digits — verify every digit is hidden before sharing
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void downloadPdf(true)}
              className="px-3.5 py-1.5 rounded-[var(--radius-xs)] bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[11.5px] font-bold inline-flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Print Sheet Directly
            </button>
            <button
              type="button"
              onClick={() => void downloadPdf(false)}
              className="px-3.5 py-1.5 rounded-[var(--radius-xs)] bg-[var(--color-text-primary)] text-[var(--color-on-accent)] text-[11.5px] font-bold inline-flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              Download Masked PDF
            </button>
            <button
              type="button"
              onClick={downloadPng}
              className="px-3.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11.5px] font-bold inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download PNG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
