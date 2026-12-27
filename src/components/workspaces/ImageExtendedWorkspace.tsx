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
  const [hasSig, setHasSig] = useState(false);
  const imgElRef = useRef<HTMLImageElement | null>(null);

  const loadImageFile = (file: File) => {
    setError("");
    setStatus("");
    if (!["image/jpeg", "image/png", "image/webp", "image/bmp"].includes(file.type)) {
      setError("Please select a JPG, PNG, WebP, or BMP image.");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setError("File exceeds 15 MB. Choose a smaller image.");
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      imgElRef.current = img;
      setImgFile(file);
      setImgUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setBgPreviewUrl("");
      setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
      setStatus(`Loaded ${file.name} (${img.naturalWidth} × ${img.naturalHeight} px)`);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError("Could not decode this image. Try a JPG or PNG.");
    };
    img.src = url;
  };

  // Re-render canvas preview for interactive canvas tools
  useEffect(() => {
    if (!imgUrl || !canvasRef.current || !imgElRef.current) return;
    const img = imgElRef.current;
    {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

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

      if (mode === "image-blur-tool") {
        // Draw slightly enlarged so blur does not fade to transparent edges.
        const pad = blurPx * 2;
        ctx.drawImage(img, -pad, -pad, canvas.width + pad * 2, canvas.height + pad * 2);
      } else {
        ctx.drawImage(img, 0, 0);
      }
      ctx.filter = "none";

      if (mode === "image-watermark-tool" && wmText.trim()) {
        ctx.save();
        ctx.globalAlpha = wmOpacity / 100;
        ctx.fillStyle = wmColor;
        ctx.font = `bold ${wmSize}px sans-serif`;
        ctx.textAlign = "center";
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(-Math.PI / 6);
        ctx.fillText(wmText, 0, 0, canvas.width * 0.92);
        ctx.restore();
      }
    }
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
    let source: HTMLCanvasElement = canvas;
    if (mime === "image/jpeg") {
      // JPEG has no transparency: flatten onto white, not black.
      const flat = document.createElement("canvas");
      flat.width = canvas.width;
      flat.height = canvas.height;
      const fctx = flat.getContext("2d");
      if (fctx) {
        fctx.fillStyle = "#ffffff";
        fctx.fillRect(0, 0, flat.width, flat.height);
        fctx.drawImage(canvas, 0, 0);
        source = flat;
      }
    }
    source.toBlob(
      (blob) => {
        if (!blob) {
          setError("Could not create the output file. Try a smaller image.");
          return;
        }
        if (blob.type !== mime) {
          setError(
            `Your browser cannot encode ${mime.replace("image/", "").toUpperCase()}; it produced ${blob.type.replace("image/", "").toUpperCase()} instead, so nothing was downloaded.`
          );
          return;
        }
        setError("");
        downloadBlob(blob, filename);
        setStatus(`Downloaded ${filename}`);
      },
      mime,
      quality / 100
    );
  };

  // Solid-color background removal: samples the border color and makes
  // similar pixels transparent. This is not AI segmentation.
  const handleRemoveBg = () => {
    const img = imgElRef.current;
    if (!imgUrl || !img) return;
    const maxDim = 4000;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * scale);
    c.height = Math.round(img.height * scale);
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, c.width, c.height);
    let imgData: ImageData;
    try {
      imgData = ctx.getImageData(0, 0, c.width, c.height);
    } catch {
      setError("Could not process this image. Try a smaller JPG or PNG.");
      return;
    }
    const d = imgData.data;
    // Average border pixels (top/bottom rows, left/right columns sampled).
    let rSum = 0, gSum = 0, bSum = 0, count = 0;
    const sample = (x: number, y: number) => {
      const i = (y * c.width + x) * 4;
      rSum += d[i]; gSum += d[i + 1]; bSum += d[i + 2]; count++;
    };
    for (let x = 0; x < c.width; x += Math.max(1, Math.floor(c.width / 60))) {
      sample(x, 0);
      sample(x, c.height - 1);
    }
    for (let y = 0; y < c.height; y += Math.max(1, Math.floor(c.height / 60))) {
      sample(0, y);
      sample(c.width - 1, y);
    }
    const bgR = rSum / count, bgG = gSum / count, bgB = bSum / count;
    const feather = 24;
    for (let i = 0; i < d.length; i += 4) {
      const dist = Math.sqrt((d[i] - bgR) ** 2 + (d[i + 1] - bgG) ** 2 + (d[i + 2] - bgB) ** 2);
      if (dist <= tolerance) {
        d[i + 3] = 0;
      } else if (dist < tolerance + feather) {
        d[i + 3] = Math.round(d[i + 3] * ((dist - tolerance) / feather));
      }
    }
    ctx.putImageData(imgData, 0, 0);
    setBgPreviewUrl(c.toDataURL("image/png"));
    setStatus(
      scale < 1
        ? `Done. Output was reduced to ${c.width} × ${c.height} px for processing. Similar-colored parts of the subject may also become transparent — check the preview.`
        : "Done. Similar-colored parts of the subject may also become transparent — check the preview and adjust tolerance."
    );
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

    const wanted = cols * rows;
    if (collageFiles.length < wanted) {
      setStatus(`Only ${collageFiles.length} of ${wanted} cells will be filled; the rest stay blank.`);
    }
    const imgs = await Promise.all(
      collageFiles.slice(0, wanted).map(
        (src) =>
          new Promise<HTMLImageElement | null>((res) => {
            const i = new Image();
            i.onload = () => res(i);
            i.onerror = () => res(null);
            i.src = src;
          })
      )
    );
    imgs.forEach((im, idx) => {
      if (!im) return;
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
    c.toBlob((b) => {
      if (b) {
        downloadBlob(b, "photo-collage.png");
        setStatus("Downloaded photo collage.");
      } else {
        setError("Could not create the collage. Try fewer/smaller photos.");
      }
    }, "image/png");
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
                setHasSig(false);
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
            onPointerDown={(e) => {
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
            onPointerMove={(e) => {
              if (!sigDrawing || !sigCanvasRef.current) return;
              const c = sigCanvasRef.current;
              const ctx = c.getContext("2d")!;
              const r = c.getBoundingClientRect();
              ctx.lineTo(((e.clientX - r.left) * c.width) / r.width, ((e.clientY - r.top) * c.height) / r.height);
              ctx.stroke();
              setHasSig(true);
            }}
            onPointerUp={() => setSigDrawing(false)}
            onPointerLeave={() => setSigDrawing(false)}
            className="w-full border-2 border-dashed border-[#CBD5E1] rounded-[12px] bg-white cursor-crosshair touch-none"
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
                let fontSize = 52;
                ctx.font = `italic ${fontSize}px Georgia, serif`;
                while (ctx.measureText(typedSig).width > c.width - 40 && fontSize > 16) {
                  fontSize -= 4;
                  ctx.font = `italic ${fontSize}px Georgia, serif`;
                }
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(typedSig, c.width / 2, c.height / 2);
                setHasSig(true);
              }}
              className="px-4 py-2 rounded-[10px] bg-[#0F172A] text-white text-xs font-bold"
            >
              Render Text Signature
            </button>
            <button
              type="button"
              onClick={() => {
                if (!hasSig) {
                  setError("Draw or type a signature first.");
                  return;
                }
                setError("");
                sigCanvasRef.current?.toBlob((b) => {
                  if (b) {
                    downloadBlob(b, "signature.png");
                    setStatus("Downloaded signature.png");
                  } else {
                    setError("Could not create the signature PNG.");
                  }
                }, "image/png");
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
              accept="image/jpeg,image/png,image/webp"
              multiple
              className="hidden"
              onChange={(e) => {
                const files = Array.from(e.target.files || []);
                e.target.value = "";
                let skipped = 0;
                const urls: string[] = [];
                files.forEach((f) => {
                  if (
                    !["image/jpeg", "image/png", "image/webp"].includes(f.type) ||
                    f.size > 15 * 1024 * 1024 ||
                    collageFiles.length + urls.length >= 9
                  ) {
                    skipped++;
                    return;
                  }
                  urls.push(URL.createObjectURL(f));
                });
                if (urls.length) setCollageFiles((prev) => [...prev, ...urls].slice(0, 9));
                setError(
                  skipped > 0
                    ? `${skipped} file(s) skipped: JPG/PNG/WEBP under 15 MB, up to 9 photos.`
                    : ""
                );
              }}
            />
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <select aria-label="Collage grid"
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
                onChange={(e) => setCollageGap(Math.min(60, Math.max(0, Number(e.target.value) || 0)))}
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
                onClick={() => {
                  collageFiles.forEach((u) => URL.revokeObjectURL(u));
                  setCollageFiles([]);
                }}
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
        <label
          className="flex flex-col items-center justify-center border-2 border-dashed border-[#CBD5E1] hover:border-[#10B981] rounded-[14px] p-6 cursor-pointer bg-[#F8FAFC] text-center"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const f = e.dataTransfer.files?.[0];
            if (f) loadImageFile(f);
          }}
        >
          <Upload className="w-6 h-6 text-[#059669] mb-1.5" />
          <span className="text-sm font-bold text-[#0F172A]">
            {imgFile ? `Loaded: ${imgFile.name} (${naturalSize.w}×${naturalSize.h}px)` : "Click or Drop Image Here"}
          </span>
          <span className="text-xs text-[#64748B] mt-1">Supports JPG, PNG, WebP, BMP</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/bmp"
            className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) loadImageFile(f); }}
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
                  min={1} value={targetMmW}
                  onChange={(e) => setTargetMmW(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded border border-[#CBD5E1] text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold mb-1">Height (mm)</label>
                <input
                  type="number"
                  min={1} value={targetMmH}
                  onChange={(e) => setTargetMmH(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded border border-[#CBD5E1] text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold mb-1">Target DPI</label>
                <input
                  type="number"
                  min={1} value={dpiVal}
                  onChange={(e) => setDpiVal(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded border border-[#CBD5E1] text-xs"
                />
              </div>
            </div>
            <div className="p-3 rounded-[10px] bg-white border border-[#E2E8F0] text-xs">
              {targetMmW > 0 && targetMmH > 0 && dpiVal > 0 ? (
                <>
                  Required Pixels:{" "}
                  <strong className="text-[#059669]">
                    {Math.round((targetMmW / 25.4) * dpiVal)} × {Math.round((targetMmH / 25.4) * dpiVal)} px
                  </strong>
                </>
              ) : (
                <span className="text-[#DC2626] font-semibold">
                  Enter width, height, and DPI greater than zero.
                </span>
              )}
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
            <select aria-label="Target format"
              value={targetFormat}
              onChange={(e) => setTargetFormat(e.target.value as any)}
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs font-semibold"
            >
              <option value="image/png">PNG</option>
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
                exportCanvas(targetFormat, `${(imgFile?.name || "converted").replace(/\.[^.]+$/, "")}.${ext}`);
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
          <p className="text-xs text-[#475569]">
            This is solid-color removal, not AI: it makes pixels similar to the border
            color transparent. It works best on plain, solid backgrounds (white/blue
            studio backdrops). Busy or gradient backgrounds will not remove cleanly.
          </p>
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
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(pickedColor.hex);
                setCopiedHex(true);
                setTimeout(() => setCopiedHex(false), 1500);
              } catch {
                setError("Clipboard copy was blocked. Copy the HEX value manually.");
              }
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
            <input type="number" min={12} max={120} value={wmSize} onChange={(e) => setWmSize(Math.min(200, Math.max(8, Number(e.target.value) || 32)))} className="w-16 px-2 py-1 rounded border border-[#CBD5E1] text-xs" />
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
          <p className="w-full text-xs text-[#475569]">
            Basic brightness, contrast, and saturation adjustment only — this does not
            upscale, sharpen, or restore detail.
          </p>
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
          <p className="text-xs text-[#475569]">
            Basic file information is shown below. EXIF fields (camera, GPS) are not
            displayed; downloading a re-encoded copy removes embedded metadata.
          </p>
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
            onClick={() => exportCanvas("image/jpeg", `clean-${imgFile.name.replace(/\.[^.]+$/, "")}.jpg`)}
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
              const x = Math.min(c.width - 1, Math.max(0, Math.floor(((e.clientX - rect.left) * c.width) / rect.width)));
              const y = Math.min(c.height - 1, Math.max(0, Math.floor(((e.clientY - rect.top) * c.height) / rect.height)));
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
