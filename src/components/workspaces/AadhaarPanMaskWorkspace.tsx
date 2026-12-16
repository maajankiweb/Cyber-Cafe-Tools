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
  const [frontSrc, setFrontSrc] = useState<string | null>(null);
  const [backSrc, setBackSrc] = useState<string | null>(null);
  const [activeSide, setActiveSide] = useState<"front" | "back">("front");
  const [rotation, setRotation] = useState(0);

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

  const onFile =
    (side: "front" | "back") => (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      if (side === "front") {
        setFrontSrc((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
        setActiveSide("front");
      } else {
        setBackSrc((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
        setActiveSide("back");
      }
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
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);

      const activeSrc = activeSide === "front" ? frontSrc : backSrc;

      const drawOverlay = () => {
        // Masking box
        if (maskPattern === "uidai" || maskPattern === "white") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(posX, posY, boxW, boxH);
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 2;
          ctx.strokeRect(posX, posY, boxW, boxH);
          if (maskPattern === "uidai") {
            ctx.fillStyle = "#0f172a";
            ctx.font = "bold 28px monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(maskText, posX + boxW / 2, posY + boxH / 2);
          }
        } else if (maskPattern === "black") {
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(posX, posY, boxW, boxH);
        } else {
          ctx.fillStyle = "rgba(148, 163, 184, 0.85)";
          ctx.fillRect(posX, posY, boxW, boxH);
        }

        // KYC Watermark Stamp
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
          ctx.fillText(wmText.toUpperCase(), 0, 0);
          ctx.restore();
        }
      };

      if (!activeSrc) {
        // Sample UIDAI Masked Aadhaar Card preview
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
        ctx.fillText("GOVERNMENT OF INDIA — SAMPLE AADHAAR", w / 2, 102);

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
        ctx.fillText("Name: Rahul Kumar", 260, 180);
        ctx.font = "20px sans-serif";
        ctx.fillText("DOB: 15/08/1998", 260, 225);
        ctx.fillText("Gender: MALE", 260, 265);

        ctx.font = "bold 30px monospace";
        ctx.fillText("4829 7310 1234", 260, 420);

        drawOverlay();
        return;
      }

      const img = new Image();
      img.onload = () => {
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.rotate((rotation * Math.PI) / 180);
        if (rotation % 180 === 0) {
          ctx.drawImage(img, -w / 2, -h / 2, w, h);
        } else {
          ctx.drawImage(img, -h / 2, -w / 2, h, w);
        }
        ctx.restore();
        drawOverlay();
      };
      img.src = activeSrc;
    },
    [activeSide, frontSrc, backSrc, rotation, maskPattern, maskText, posX, posY, boxW, boxH, useWatermark, wmColor, wmText]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = 1011;
    canvas.height = 638;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    renderCard(ctx, 1011, 638);
  }, [renderCard]);

  const downloadPng = () => {
    const c = canvasRef.current;
    if (!c) return;
    const a = document.createElement("a");
    a.download = `masked-id-${activeSide}.png`;
    a.href = c.toDataURL("image/png");
    a.click();
  };

  const downloadPdf = async () => {
    const c = canvasRef.current;
    if (!c) return;
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    doc.addImage(c.toDataURL("image/png"), "PNG", 15, 18, 85.6, 54);
    if (sheetLayout === "top-2") {
      doc.addImage(c.toDataURL("image/png"), "PNG", 108, 18, 85.6, 54);
    }
    doc.save("masked-aadhaar-pan-a4.pdf");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[720px]">
      {/* Left Sidebar */}
      <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] bg-[var(--color-surface-muted)] flex flex-col justify-between max-h-[780px] no-print">
        <div className="p-4 space-y-5 overflow-y-auto flex-1">
          {/* 1. Upload */}
          <div className="space-y-2">
            <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10.5px] flex items-center justify-center">
                1
              </span>
              <span>Upload ID Card Document</span>
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <label className="py-2 px-2.5 rounded-[var(--radius-xs)] border border-dashed border-[var(--color-border-strong)] hover:border-[var(--color-accent)] text-center text-[11px] font-bold text-[var(--color-text-primary)] cursor-pointer inline-flex items-center justify-center gap-1">
                <Upload className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                <span>Upload Front *</span>
                <input type="file" accept="image/*" onChange={onFile("front")} className="sr-only" />
              </label>
              <label className="py-2 px-2.5 rounded-[var(--radius-xs)] border border-dashed border-[var(--color-border-strong)] hover:border-[var(--color-accent)] text-center text-[11px] font-bold text-[var(--color-text-primary)] cursor-pointer inline-flex items-center justify-center gap-1">
                <Upload className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                <span>Upload Back</span>
                <input type="file" accept="image/*" onChange={onFile("back")} className="sr-only" />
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
                <select
                  value={maskPattern}
                  onChange={(e) => setMaskPattern(e.target.value as MaskPattern)}
                  className="w-full px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
                >
                  <option value="uidai">UIDAI (XXXX XXXX)</option>
                  <option value="black">Solid Black Bar</option>
                  <option value="blur">Pixelate Blur</option>
                  <option value="white">Clean Whiteout</option>
                </select>
              </div>
              <div>
                <label className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1">
                  Mask Text
                </label>
                <input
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
              <select
                value={useWatermark ? "yes" : "no"}
                onChange={(e) => setUseWatermark(e.target.value === "yes")}
                className="px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              >
                <option value="yes">Stamp KYC Watermark</option>
                <option value="no">No Watermark</option>
              </select>
              <select
                value={wmColor}
                onChange={(e) => setWmColor(e.target.value as WatermarkColor)}
                className="px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              >
                <option value="red">Security Red</option>
                <option value="blue">Deep Blue</option>
                <option value="black">Carbon Black</option>
              </select>
            </div>
            <input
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
            <select
              value={sheetLayout}
              onChange={(e) => setSheetLayout(e.target.value as SheetLayout)}
              className="w-full px-2.5 py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
            >
              <option value="top-1">Top 1 Pair (Conserves 75% Paper)</option>
              <option value="top-2">Top 2 Pairs (Conserves 50% Paper)</option>
              <option value="single-pvc">Single Card PVC Sized (86 × 54 mm)</option>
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
            onClick={() => void downloadPdf()}
            className="py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] font-bold"
          >
            PDF
          </button>
          <button
            type="button"
            onClick={() => window.print()}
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
            <button type="button" onClick={() => setZoom((z) => Math.max(70, z - 10))}>
              −
            </button>
            <span>{zoom}%</span>
            <button type="button" onClick={() => setZoom((z) => Math.min(120, z + 10))}>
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
            UIDAI Masked Aadhaar Standard (XXXX-XXXX-1234)
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-1.5 rounded-[var(--radius-xs)] bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[11.5px] font-bold inline-flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Print Sheet Directly
            </button>
            <button
              type="button"
              onClick={() => void downloadPdf()}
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
