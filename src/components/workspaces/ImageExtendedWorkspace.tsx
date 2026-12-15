"use client";

import { useEffect, useRef, useState } from "react";
import {
  Upload,
  Download,
  RotateCw,
  FlipHorizontal,
  FlipVertical,
  CheckCircle2,
  AlertCircle,
  Copy,
  Sparkles,
  Trash2,
} from "lucide-react";
import { downloadBlob } from "@/lib/pdfjs";

export type ImageExtendedMode =
  | "jpg-to-png"
  | "png-to-jpg"
  | "webp-to-jpg"
  | "jpg-to-webp"
  | "png-to-webp"
  | "image-format-converter"
  | "image-rotator-flipper"
  | "image-background-remover"
  | "signature-maker"
  | "photo-collage-maker"
  | "photo-dpi-calculator"
  | "image-color-picker"
  | "image-watermark-tool"
  | "image-border-maker"
  | "photo-enhancer"
  | "image-grayscale-converter"
  | "image-blur-tool"
  | "image-metadata-viewer";

export function ImageExtendedWorkspace({
  mode,
  title,
}: {
  mode: ImageExtendedMode;
  title: string;
}) {
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [imgFile, setImgFile] = useState<File | null>(null);
  const [imgUrl, setImgUrl] = useState("");
  const [naturalSize, setNaturalSize] = useState({ w: 0, h: 0 });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Format Converter
  const defaultTarget =
    mode === "jpg-to-png"
      ? "image/png"
      : mode === "jpg-to-webp" || mode === "png-to-webp"
      ? "image/webp"
      : "image/jpeg";
  const [targetFormat, setTargetFormat] = useState<"image/png" | "image/jpeg" | "image/webp">(defaultTarget);
  const [quality, setQuality] = useState(92);

  // Rotator & Flipper
  const [angle, setAngle] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);

  // BG Remover
  const [tolerance, setTolerance] = useState(38);
  const [bgPreviewUrl, setBgPreviewUrl] = useState("");

  // Signature Maker
  const sigCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [sigDrawing, setSigDrawing] = useState(false);
  const [penColor, setPenColor] = useState("#0F172A");
  const [penWidth, setPenWidth] = useState(3);
  const [typedSig, setTypedSig] = useState("");

  // Collage Maker
  const [collageFiles, setCollageFiles] = useState<string[]>([]);
  const [collageGrid, setCollageGrid] = useState<"2x2" | "3x3" | "1x2" | "2x1">("2x2");
  const [collageGap, setCollageGap] = useState(16);
  const [collageBg, setCollageBg] = useState("#FFFFFF");

  // DPI Calculator
  const [dpiVal, setDpiVal] = useState(300);
  const [targetMmW, setTargetMmW] = useState(35);
  const [targetMmH, setTargetMmH] = useState(45);

  // Color Picker
  const [pickedColor, setPickedColor] = useState({ hex: "#059669", rgb: "rgb(5, 150, 105)" });
  const [copiedHex, setCopiedHex] = useState(false);

  // Watermark
  const [wmText, setWmText] = useState("CYBER CAFE SAMPLE");
  const [wmOpacity, setWmOpacity] = useState(35);
  const [wmSize, setWmSize] = useState(32);
  const [wmColor, setWmColor] = useState("#0F172A");

  // Border
  const [borderSize, setBorderSize] = useState(24);
  const [borderColor, setBorderColor] = useState("#FFFFFF");

  // Enhancer
  const [brightness, setBrightness] = useState(105);
  const [contrast, setContrast] = useState(108);
  const [saturate, setSaturate] = useState(105);

  // Grayscale
  const [grayMode, setGrayMode] = useState<"grayscale" | "sepia" | "xerox">("grayscale");

  // Blur
  const [blurPx, setBlurPx] = useState(8);

  const loadImageFile = (file: File) => {
    setError("");
    setStatus("");
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (JPG, PNG, WebP).");
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setImgFile(file);
      setImgUrl(url);
      setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
      setStatus(`Loaded ${file.name} (${img.naturalWidth} × ${img.naturalHeight} px)`);
    };
    img.onerror = () => setError("Could not decode this image.");
    img.src = url;
  };

  // Re-render canvas preview for interactive canvas tools
  useEffect(() => {
    if (!imgUrl || !canvasRef.current) return;
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current!;
      const ctx = canvas.getContext("2d")!;

      if (mode === "image-rotator-flipper") {
        const rad = (angle * Math.PI) / 180;
        const sin = Math.abs(Math.sin(rad));
        const cos = Math.abs(Math.cos(rad));
        canvas.width = Math.round(img.width * cos + img.height * sin);
        canvas.height = Math.round(img.width * sin + img.height * cos);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(rad);
        ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
        ctx.drawImage(img, -img.width / 2, -img.height / 2);
        ctx.restore();
        return;
      }

      if (mode === "image-border-maker") {
        canvas.width = img.width + borderSize * 2;
        canvas.height = img.height + borderSize * 2;
        ctx.fillStyle = borderColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, borderSize, borderSize);
        return;
      }

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (mode === "photo-enhancer") {
        ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%)`;
      } else if (mode === "image-grayscale-converter") {
        ctx.filter =
          grayMode === "grayscale"
            ? "grayscale(100%)"
            : grayMode === "sepia"
            ? "sepia(100%)"
            : "grayscale(100%) contrast(175%) brightness(110%)";
      } else if (mode === "image-blur-tool") {
        ctx.filter = `blur(${blurPx}px)`;
      } else {
        ctx.filter = "none";
      }

      ctx.drawImage(img, 0, 0);
      ctx.filter = "none";

      if (mode === "image-watermark-tool" && wmText.trim()) {
        ctx.save();
        ctx.globalAlpha = wmOpacity / 100;
        ctx.fillStyle = wmColor;
        ctx.font = `bold ${wmSize}px sans-serif`;
        ctx.textAlign = "center";
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(-Math.PI / 6);
        ctx.fillText(wmText, 0, 0);
        ctx.restore();
      }
    };
    img.src = imgUrl;
  }, [
    imgUrl,
    mode,
    angle,
    flipH,
    flipV,
    borderSize,
    borderColor,
    brightness,
    contrast,
    saturate,
    grayMode,
    blurPx,
    wmText,
    wmOpacity,
    wmSize,
    wmColor,
  ]);

  const exportCanvas = (mime: "image/png" | "image/jpeg" | "image/webp" = "image/png", filename = "output.png") => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob(
      (blob) => {
        if (blob) {
          downloadBlob(blob, filename);
          setStatus(`Downloaded ${filename}!`);
        }
      },
      mime,
      quality / 100
    );
  };

  // Smart corner-sampled background removal
  const handleRemoveBg = () => {
    if (!imgUrl) return;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = img.width;
      c.height = img.height;
      const ctx = c.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, c.width, c.height);
      const d = imgData.data;
      // Sample top-left corner pixel as background color
      const bgR = d[0],
        bgG = d[1],
        bgB = d[2];
      for (let i = 0; i < d.length; i += 4) {
        const dist = Math.sqrt((d[i] - bgR) ** 2 + (d[i + 1] - bgG) ** 2 + (d[i + 2] - bgB) ** 2);
        if (dist <= tolerance) {
          d[i + 3] = 0;
        }
      }
      ctx.putImageData(imgData, 0, 0);
      setBgPreviewUrl(c.toDataURL("image/png"));
      setStatus("Background removed! Adjust tolerance if needed and download PNG.");
    };
    img.src = imgUrl;
  };

  // Export Collage
  const handleDownloadCollage = async () => {
    if (!collageFiles.length) return;
    const cols = collageGrid === "3x3" ? 3 : collageGrid === "2x1" ? 1 : 2;
    const rows = collageGrid === "3x3" ? 3 : collageGrid === "1x2" ? 1 : 2;
    const cellW = 500;
    const cellH = 500;
    const c = document.createElement("canvas");
    c.width = cols * cellW + (cols + 1) * collageGap;
    c.height = rows * cellH + (rows + 1) * collageGap;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = collageBg;
    ctx.fillRect(0, 0, c.width, c.height);

    const imgs = await Promise.all(
      collageFiles.slice(0, cols * rows).map(
        (src) =>
          new Promise<HTMLImageElement>((res) => {
            const i = new Image();
            i.onload = () => res(i);
            i.src = src;
          })
      )
    );
    imgs.forEach((im, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = collageGap + col * (cellW + collageGap);
      const y = collageGap + row * (cellH + collageGap);
      const scale = Math.max(cellW / im.width, cellH / im.height);
      const dw = im.width * scale;
      const dh = im.height * scale;
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, cellW, cellH);
      ctx.clip();
      ctx.drawImage(im, x + (cellW - dw) / 2, y + (cellH - dh) / 2, dw, dh);
      ctx.restore();
    });
    c.toBlob((b) => b && downloadBlob(b, "photo-collage.png"), "image/png");
    setStatus("Downloaded photo collage!");
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 sm:p-6 space-y-5">
      <h2 className="text-base font-bold text-[#0F172A]">{title}</h2>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-[10px] bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#DC2626]">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {status && (
        <div className="flex items-center gap-2 p-3 rounded-[10px] bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#047857]">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{status}</span>
        </div>
      )}

      {/* SIGNATURE MAKER */}
      {mode === "signature-maker" && (
        <div className="space-y-4 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs font-semibold flex items-center gap-1.5">
              Ink Color:
              <input type="color" value={penColor} onChange={(e) => setPenColor(e.target.value)} className="h-7 w-10" />
            </label>
            <label className="text-xs font-semibold flex items-center gap-1.5">
              Thickness:
              <input
                type="range"
                min={1}
                max={8}
                value={penWidth}
                onChange={(e) => setPenWidth(Number(e.target.value))}
              />
            </label>
            <button
              type="button"
              onClick={() => {
                const c = sigCanvasRef.current;
                if (c) c.getContext("2d")?.clearRect(0, 0, c.width, c.height);
              }}
              className="text-xs font-bold text-[#DC2626] hover:underline"
            >
              Clear
            </button>
          </div>
          <canvas
            ref={sigCanvasRef}
            width={600}
            height={200}
            onMouseDown={(e) => {
              const c = sigCanvasRef.current!;
              const ctx = c.getContext("2d")!;
              const r = c.getBoundingClientRect();
              ctx.beginPath();
              ctx.moveTo(((e.clientX - r.left) * c.width) / r.width, ((e.clientY - r.top) * c.height) / r.height);
              ctx.strokeStyle = penColor;
              ctx.lineWidth = penWidth;
              ctx.lineCap = "round";
              setSigDrawing(true);
            }}
            onMouseMove={(e) => {
              if (!sigDrawing || !sigCanvasRef.current) return;
              const c = sigCanvasRef.current;
              const ctx = c.getContext("2d")!;
              const r = c.getBoundingClientRect();
              ctx.lineTo(((e.clientX - r.left) * c.width) / r.width, ((e.clientY - r.top) * c.height) / r.height);
              ctx.stroke();
            }}
            onMouseUp={() => setSigDrawing(false)}
            onMouseLeave={() => setSigDrawing(false)}
            className="w-full border-2 border-dashed border-[#CBD5E1] rounded-[12px] bg-white cursor-crosshair"
          />
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={typedSig}
              onChange={(e) => setTypedSig(e.target.value)}
              placeholder="Or type name to render cursive signature..."
              className="flex-1 min-w-[200px] px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
            <button
              type="button"
              onClick={() => {
                const c = sigCanvasRef.current;
                if (!c || !typedSig.trim()) return;
                const ctx = c.getContext("2d")!;
                ctx.clearRect(0, 0, c.width, c.height);
                ctx.fillStyle = penColor;
                ctx.font = "italic 52px Georgia, serif";
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(typedSig, c.width / 2, c.height / 2);
              }}
              className="px-4 py-2 rounded-[10px] bg-[#0F172A] text-white text-xs font-bold"
            >
              Render Text Signature
            </button>
            <button
              type="button"
              onClick={() => {
                sigCanvasRef.current?.toBlob((b) => b && downloadBlob(b, "signature.png"), "image/png");
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
            >
              <Download className="w-4 h-4" /> Download Transparent PNG
            </button>
          </div>
        </div>
      )}

      {/* COLLAGE MAKER */}
      {mode === "photo-collage-maker" && (
        <div className="space-y-4">
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#CBD5E1] rounded-[14px] p-6 cursor-pointer bg-[#F8FAFC] text-center">
            <Upload className="w-6 h-6 text-[#059669] mb-1.5" />
            <span className="text-sm font-bold">Upload 2 to 9 Photos for Collage</span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                const urls = Array.from(e.target.files || []).map((f) => URL.createObjectURL(f));
                setCollageFiles((prev) => [...prev, ...urls].slice(0, 9));
              }}
            />
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={collageGrid}
              onChange={(e) => setCollageGrid(e.target.value as any)}
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs font-semibold"
            >
              <option value="2x2">2×2 Grid (4 Photos)</option>
              <option value="3x3">3×3 Grid (9 Photos)</option>
              <option value="1x2">2 Side-by-Side</option>
              <option value="2x1">2 Stacked Vertical</option>
            </select>
            <label className="text-xs font-semibold flex items-center gap-1.5">
              Gap:
              <input
                type="number"
                min={0}
                max={60}
                value={collageGap}
                onChange={(e) => setCollageGap(Number(e.target.value))}
                className="w-16 px-2 py-1.5 rounded border border-[#CBD5E1] text-xs"
              />
            </label>
            <label className="text-xs font-semibold flex items-center gap-1.5">
              Background:
              <input type="color" value={collageBg} onChange={(e) => setCollageBg(e.target.value)} className="h-8 w-10" />
            </label>
            <button
              type="button"
              onClick={handleDownloadCollage}
              disabled={!collageFiles.length}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold disabled:opacity-50"
            >
              <Download className="w-4 h-4" /> Download Collage
            </button>
            {collageFiles.length > 0 && (
              <button
                type="button"
                onClick={() => setCollageFiles([])}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626]"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear
              </button>
            )}
          </div>
          {collageFiles.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {collageFiles.map((u, i) => (
                <img key={i} src={u} alt="" className="w-full h-24 object-cover rounded-[8px] border border-[#E2E8F0]" />
              ))}
            </div>
          )}
        </div>
      )}

      {/* SINGLE IMAGE UPLOAD FOR ALL OTHER MODES */}
      {mode !== "signature-maker" && mode !== "photo-collage-maker" && (
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#CBD5E1] hover:border-[#10B981] rounded-[14px] p-6 cursor-pointer bg-[#F8FAFC] text-center">
          <Upload className="w-6 h-6 text-[#059669] mb-1.5" />
          <span className="text-sm font-bold text-[#0F172A]">
            {imgFile ? `Loaded: ${imgFile.name} (${naturalSize.w}×${naturalSize.h}px)` : "Click or Drop Image Here"}
          </span>
          <span className="text-xs text-[#64748B] mt-1">Supports JPG, PNG, WebP, BMP</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && loadImageFile(e.target.files[0])}
          />
        </label>
      )}

      {/* DPI CALCULATOR */}
      {mode === "photo-dpi-calculator" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <h3 className="text-xs font-bold uppercase text-[#475569]">Print Size to Pixels Calculator</h3>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[11px] font-semibold mb-1">Width (mm)</label>
                <input
                  type="number"
                  value={targetMmW}
                  onChange={(e) => setTargetMmW(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded border border-[#CBD5E1] text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold mb-1">Height (mm)</label>
                <input
                  type="number"
                  value={targetMmH}
                  onChange={(e) => setTargetMmH(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded border border-[#CBD5E1] text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold mb-1">Target DPI</label>
                <input
                  type="number"
                  value={dpiVal}
                  onChange={(e) => setDpiVal(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded border border-[#CBD5E1] text-xs"
                />
              </div>
            </div>
            <div className="p-3 rounded-[10px] bg-white border border-[#E2E8F0] text-xs">
              Required Pixels:{" "}
              <strong className="text-[#059669]">
                {Math.round((targetMmW / 25.4) * dpiVal)} × {Math.round((targetMmH / 25.4) * dpiVal)} px
              </strong>
            </div>
          </div>
          {naturalSize.w > 0 && (
            <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0] space-y-2 text-xs">
              <h3 className="font-bold text-[#047857]">Uploaded Image Analysis</h3>
              <p>Resolution: <strong>{naturalSize.w} × {naturalSize.h} px</strong> ({((naturalSize.w * naturalSize.h) / 1e6).toFixed(2)} MP)</p>
              <p>Print Size @ 300 DPI: <strong>{((naturalSize.w / 300) * 25.4).toFixed(1)} × {((naturalSize.h / 300) * 25.4).toFixed(1)} mm</strong></p>
              <p>Print Size @ 150 DPI: <strong>{((naturalSize.w / 150) * 25.4).toFixed(1)} × {((naturalSize.h / 150) * 25.4).toFixed(1)} mm</strong></p>
            </div>
          )}
        </div>
      )}

      {/* FORMAT CONVERTER CONTROLS */}
      {(mode === "jpg-to-png" ||
        mode === "png-to-jpg" ||
        mode === "webp-to-jpg" ||
        mode === "jpg-to-webp" ||
        mode === "png-to-webp" ||
        mode === "image-format-converter") &&
        imgUrl && (
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={targetFormat}
              onChange={(e) => setTargetFormat(e.target.value as any)}
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs font-semibold"
            >
              <option value="image/png">PNG (Lossless)</option>
              <option value="image/jpeg">JPG / JPEG</option>
              <option value="image/webp">WebP (Modern Compact)</option>
            </select>
            {targetFormat !== "image/png" && (
              <label className="text-xs font-semibold flex items-center gap-2">
                Quality ({quality}%):
                <input type="range" min={10} max={100} value={quality} onChange={(e) => setQuality(Number(e.target.value))} />
              </label>
            )}
            <button
              type="button"
              onClick={() => {
                const ext = targetFormat === "image/png" ? "png" : targetFormat === "image/webp" ? "webp" : "jpg";
                exportCanvas(targetFormat, `converted.${ext}`);
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
            >
              <Download className="w-4 h-4" /> Convert &amp; Download
            </button>
          </div>
        )}

      {/* ROTATOR & FLIPPER */}
      {mode === "image-rotator-flipper" && imgUrl && (
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setAngle((a) => (a + 90) % 360)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-[#CBD5E1] text-xs font-bold"
          >
            <RotateCw className="w-3.5 h-3.5" /> Rotate 90° ({angle}°)
          </button>
          <button
            type="button"
            onClick={() => setFlipH((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-[#CBD5E1] text-xs font-bold"
          >
            <FlipHorizontal className="w-3.5 h-3.5" /> Flip Horizontal
          </button>
          <button
            type="button"
            onClick={() => setFlipV((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-[#CBD5E1] text-xs font-bold"
          >
            <FlipVertical className="w-3.5 h-3.5" /> Flip Vertical
          </button>
          <button
            type="button"
            onClick={() => exportCanvas("image/png", "rotated-image.png")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Download
          </button>
        </div>
      )}

      {/* BACKGROUND REMOVER */}
      {mode === "image-background-remover" && imgUrl && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs font-semibold flex items-center gap-2">
              Tolerance ({tolerance}):
              <input type="range" min={5} max={120} value={tolerance} onChange={(e) => setTolerance(Number(e.target.value))} />
            </label>
            <button
              type="button"
              onClick={handleRemoveBg}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
            >
              <Sparkles className="w-4 h-4" /> Remove Background
            </button>
            {bgPreviewUrl && (
              <a
                href={bgPreviewUrl}
                download="transparent-bg.png"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#0F172A] text-white text-xs font-bold"
              >
                <Download className="w-4 h-4" /> Download PNG
              </a>
            )}
          </div>
          {bgPreviewUrl && (
            <div className="p-4 rounded-[12px] border border-[#E2E8F0] bg-[linear-gradient(45deg,#f1f5f9_25%,transparent_25%,transparent_75%,#f1f5f9_75%,#f1f5f9),linear-gradient(45deg,#f1f5f9_25%,transparent_25%,transparent_75%,#f1f5f9_75%,#f1f5f9)] bg-[length:16px_16px] bg-[position:0_0,8px_8px]">
              <img src={bgPreviewUrl} alt="Transparent result" className="max-h-80 mx-auto object-contain" />
            </div>
          )}
        </div>
      )}

      {/* COLOR PICKER */}
      {mode === "image-color-picker" && imgUrl && (
        <div className="flex flex-wrap items-center gap-3 p-3 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0]">
          <span className="w-8 h-8 rounded-lg border border-[#CBD5E1]" style={{ backgroundColor: pickedColor.hex }} />
          <div className="text-xs">
            <div className="font-bold">{pickedColor.hex}</div>
            <div className="text-[#64748B]">{pickedColor.rgb}</div>
          </div>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(pickedColor.hex);
              setCopiedHex(true);
              setTimeout(() => setCopiedHex(false), 1500);
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-[#0F172A] text-white text-xs font-bold"
          >
            <Copy className="w-3.5 h-3.5" /> {copiedHex ? "Copied!" : "Copy HEX"}
          </button>
          <span className="text-xs text-[#64748B]">Click anywhere on the image below to pick a color.</span>
        </div>
      )}

      {/* WATERMARK */}
      {mode === "image-watermark-tool" && imgUrl && (
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={wmText}
            onChange={(e) => setWmText(e.target.value)}
            placeholder="Watermark text"
            className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
          />
          <input type="color" value={wmColor} onChange={(e) => setWmColor(e.target.value)} className="h-9 w-10" />
          <label className="text-xs font-semibold flex items-center gap-1.5">
            Size:
            <input type="number" min={12} max={120} value={wmSize} onChange={(e) => setWmSize(Number(e.target.value))} className="w-16 px-2 py-1 rounded border border-[#CBD5E1] text-xs" />
          </label>
          <label className="text-xs font-semibold flex items-center gap-1.5">
            Opacity ({wmOpacity}%):
            <input type="range" min={10} max={100} value={wmOpacity} onChange={(e) => setWmOpacity(Number(e.target.value))} />
          </label>
          <button
            type="button"
            onClick={() => exportCanvas("image/png", "watermarked.png")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Download
          </button>
        </div>
      )}

      {/* BORDER MAKER */}
      {mode === "image-border-maker" && imgUrl && (
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-xs font-semibold flex items-center gap-1.5">
            Border Width ({borderSize}px):
            <input type="range" min={4} max={100} value={borderSize} onChange={(e) => setBorderSize(Number(e.target.value))} />
          </label>
          <label className="text-xs font-semibold flex items-center gap-1.5">
            Color:
            <input type="color" value={borderColor} onChange={(e) => setBorderColor(e.target.value)} className="h-8 w-10" />
          </label>
          <button
            type="button"
            onClick={() => exportCanvas("image/png", "bordered-image.png")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Download
          </button>
        </div>
      )}

      {/* PHOTO ENHANCER */}
      {mode === "photo-enhancer" && imgUrl && (
        <div className="flex flex-wrap items-center gap-4">
          <label className="text-xs font-semibold">
            Brightness ({brightness}%):
            <input type="range" min={50} max={200} value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="ml-2" />
          </label>
          <label className="text-xs font-semibold">
            Contrast ({contrast}%):
            <input type="range" min={50} max={200} value={contrast} onChange={(e) => setContrast(Number(e.target.value))} className="ml-2" />
          </label>
          <label className="text-xs font-semibold">
            Saturation ({saturate}%):
            <input type="range" min={0} max={200} value={saturate} onChange={(e) => setSaturate(Number(e.target.value))} className="ml-2" />
          </label>
          <button
            type="button"
            onClick={() => exportCanvas("image/jpeg", "enhanced-photo.jpg")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Download Enhanced
          </button>
        </div>
      )}

      {/* GRAYSCALE */}
      {mode === "image-grayscale-converter" && imgUrl && (
        <div className="flex flex-wrap items-center gap-3">
          {(["grayscale", "sepia", "xerox"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setGrayMode(m)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border ${
                grayMode === m ? "bg-[#059669] text-white border-[#059669]" : "bg-white border-[#CBD5E1]"
              }`}
            >
              {m === "grayscale" ? "B/W Grayscale" : m === "sepia" ? "Warm Sepia" : "High-Contrast Xerox"}
            </button>
          ))}
          <button
            type="button"
            onClick={() => exportCanvas("image/jpeg", "grayscale-image.jpg")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Download
          </button>
        </div>
      )}

      {/* BLUR TOOL */}
      {mode === "image-blur-tool" && imgUrl && (
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-xs font-semibold flex items-center gap-2">
            Blur Intensity ({blurPx}px):
            <input type="range" min={1} max={30} value={blurPx} onChange={(e) => setBlurPx(Number(e.target.value))} />
          </label>
          <button
            type="button"
            onClick={() => exportCanvas("image/png", "blurred-image.png")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Download Blurred Image
          </button>
        </div>
      )}

      {/* METADATA VIEWER */}
      {mode === "image-metadata-viewer" && imgFile && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="text-[#64748B]">File Name</div>
              <div className="font-bold truncate">{imgFile.name}</div>
            </div>
            <div className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="text-[#64748B]">File Size</div>
              <div className="font-bold">{(imgFile.size / 1024).toFixed(1)} KB</div>
            </div>
            <div className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="text-[#64748B]">Dimensions</div>
              <div className="font-bold">{naturalSize.w} × {naturalSize.h} px</div>
            </div>
            <div className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="text-[#64748B]">MIME Type</div>
              <div className="font-bold">{imgFile.type || "unknown"}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => exportCanvas("image/jpeg", `clean-${imgFile.name}`)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Strip EXIF Metadata &amp; Download Clean Copy
          </button>
        </div>
      )}

      {/* LIVE CANVAS PREVIEW */}
      {imgUrl && mode !== "image-background-remover" && (
        <div className="border border-[#E2E8F0] rounded-[12px] p-3 bg-[#F8FAFC] overflow-auto">
          <canvas
            ref={canvasRef}
            onClick={(e) => {
              if (mode !== "image-color-picker" || !canvasRef.current) return;
              const c = canvasRef.current;
              const rect = c.getBoundingClientRect();
              const x = Math.floor(((e.clientX - rect.left) * c.width) / rect.width);
              const y = Math.floor(((e.clientY - rect.top) * c.height) / rect.height);
              const [r, g, b] = c.getContext("2d")!.getImageData(x, y, 1, 1).data;
              const hex = "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();
              setPickedColor({ hex, rgb: `rgb(${r}, ${g}, ${b})` });
            }}
            className={`max-w-full max-h-[460px] mx-auto rounded shadow-xs ${
              mode === "image-color-picker" ? "cursor-crosshair" : ""
            }`}
          />
        </div>
      )}
    </div>
  );
}
