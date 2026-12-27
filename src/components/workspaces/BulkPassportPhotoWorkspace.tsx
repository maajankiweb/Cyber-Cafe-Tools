"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { jsPDF } from "jspdf";
import { Upload, Download, Trash2, Printer, Users, FileDown } from "lucide-react";

interface CustomerPhoto {
  id: string;
  name: string;
  dataUrl: string;
  copies: number;
  label: string;
}

const PAPER_SIZES = {
  "4x6": { label: "4×6 inch Glossy", widthMm: 101.6, heightMm: 152.4 },
  "6x4": { label: "6×4 inch Landscape", widthMm: 152.4, heightMm: 101.6 },
  a4: { label: "A4 Sheet (210×297mm)", widthMm: 210, heightMm: 297 },
} as const;

const PHOTO_SIZES = {
  passport: { label: "Passport (35×45 mm)", wMm: 35, hMm: 45 },
  stamp: { label: "Stamp (25×35 mm)", wMm: 25, hMm: 35 },
  visa: { label: "Visa (50×50 mm)", wMm: 50, hMm: 50 },
} as const;

const MM_TO_PX_300DPI = 300 / 25.4;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function BulkPassportPhotoWorkspace() {
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [photos, setPhotos] = useState<CustomerPhoto[]>([]);
  const [paperKey, setPaperKey] = useState<keyof typeof PAPER_SIZES>("a4");
  const [sizeKey, setSizeKey] = useState<keyof typeof PHOTO_SIZES>("passport");
  const [gapMm, setGapMm] = useState(3);
  const [showBorder, setShowBorder] = useState(true);
  const [showLabels, setShowLabels] = useState(false);

  const paper = PAPER_SIZES[paperKey];
  const photoSpec = PHOTO_SIZES[sizeKey];

  const expandedList = useMemo(() => {
    const list: CustomerPhoto[] = [];
    for (const p of photos) {
      for (let i = 0; i < p.copies; i++) list.push(p);
    }
    return list;
  }, [photos]);

  const capacity = useMemo(() => {
    const margin = 5;
    const cols = Math.max(1, Math.floor((paper.widthMm - margin * 2 + gapMm) / (photoSpec.wMm + gapMm)));
    const rows = Math.max(1, Math.floor((paper.heightMm - margin * 2 + gapMm) / (photoSpec.hMm + gapMm)));
    return { cols, rows, maxPerSheet: cols * rows };
  }, [paper, photoSpec, gapMm]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const scale = 0.35; // preview scale
    const wPx = Math.round(paper.widthMm * MM_TO_PX_300DPI * scale);
    const hPx = Math.round(paper.heightMm * MM_TO_PX_300DPI * scale);
    canvas.width = wPx;
    canvas.height = hPx;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, wPx, hPx);

    const drawAll = async () => {
      const marginPx = 5 * MM_TO_PX_300DPI * scale;
      const gapPx = gapMm * MM_TO_PX_300DPI * scale;
      const cellW = photoSpec.wMm * MM_TO_PX_300DPI * scale;
      const cellH = photoSpec.hMm * MM_TO_PX_300DPI * scale;

      const cache = new Map<string, HTMLImageElement>();
      for (const p of photos) {
        try {
          cache.set(p.id, await loadImage(p.dataUrl));
        } catch {
          // ignore bad image
        }
      }

      const items = expandedList.slice(0, capacity.maxPerSheet);
      items.forEach((item, idx) => {
        const col = idx % capacity.cols;
        const row = Math.floor(idx / capacity.cols);
        const x = marginPx + col * (cellW + gapPx);
        const y = marginPx + row * (cellH + gapPx);
        const img = cache.get(item.id);
        if (img) {
          // cover fit
          const imgRatio = img.width / img.height;
          const cellRatio = cellW / cellH;
          let sx = 0;
          let sy = 0;
          let sw = img.width;
          let sh = img.height;
          if (imgRatio > cellRatio) {
            sw = img.height * cellRatio;
            sx = (img.width - sw) / 2;
          } else {
            sh = img.width / cellRatio;
            sy = (img.height - sh) / 2;
          }
          ctx.drawImage(img, sx, sy, sw, sh, x, y, cellW, cellH);
        }
        if (showLabels && item.label) {
          const stripH = Math.max(12, cellH * 0.14);
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(x, y + cellH - stripH, cellW, stripH);
          ctx.fillStyle = "#0F172A";
          ctx.font = `bold ${Math.max(8, Math.round(stripH * 0.55))}px sans-serif`;
          ctx.textAlign = "center";
          ctx.fillText(item.label, x + cellW / 2, y + cellH - stripH * 0.3, cellW - 4);
        }
        if (showBorder) {
          ctx.strokeStyle = "#94A3B8";
          ctx.lineWidth = 1;
          ctx.strokeRect(x, y, cellW, cellH);
        }
      });
    };

    drawAll();
  }, [photos, expandedList, paper, photoSpec, gapMm, showBorder, showLabels, capacity]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).slice(0, 12).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setPhotos((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            name: file.name,
            dataUrl: String(reader.result),
            copies: 4,
            label: "",
          },
        ]);
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const renderHighResCanvas = async (): Promise<HTMLCanvasElement> => {
    const c = document.createElement("canvas");
    const wPx = Math.round(paper.widthMm * MM_TO_PX_300DPI);
    const hPx = Math.round(paper.heightMm * MM_TO_PX_300DPI);
    c.width = wPx;
    c.height = hPx;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, wPx, hPx);

    const marginPx = 5 * MM_TO_PX_300DPI;
    const gapPx = gapMm * MM_TO_PX_300DPI;
    const cellW = photoSpec.wMm * MM_TO_PX_300DPI;
    const cellH = photoSpec.hMm * MM_TO_PX_300DPI;

    const cache = new Map<string, HTMLImageElement>();
    for (const p of photos) {
      cache.set(p.id, await loadImage(p.dataUrl));
    }

    expandedList.slice(0, capacity.maxPerSheet).forEach((item, idx) => {
      const col = idx % capacity.cols;
      const row = Math.floor(idx / capacity.cols);
      const x = marginPx + col * (cellW + gapPx);
      const y = marginPx + row * (cellH + gapPx);
      const img = cache.get(item.id);
      if (img) {
        const imgRatio = img.width / img.height;
        const cellRatio = cellW / cellH;
        let sx = 0,
          sy = 0,
          sw = img.width,
          sh = img.height;
        if (imgRatio > cellRatio) {
          sw = img.height * cellRatio;
          sx = (img.width - sw) / 2;
        } else {
          sh = img.width / cellRatio;
          sy = (img.height - sh) / 2;
        }
        ctx.drawImage(img, sx, sy, sw, sh, x, y, cellW, cellH);
      }
      if (showLabels && item.label) {
        const stripH = Math.round(cellH * 0.14);
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(x, y + cellH - stripH, cellW, stripH);
        ctx.fillStyle = "#0F172A";
        ctx.font = `bold ${Math.round(stripH * 0.55)}px sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(item.label, x + cellW / 2, y + cellH - stripH * 0.3, cellW - 8);
      }
      if (showBorder) {
        ctx.strokeStyle = "#64748B";
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, cellW, cellH);
      }
    });

    return c;
  };

  const downloadPng = async () => {
    const c = await renderHighResCanvas();
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = `bulk-passport-${paperKey}-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const downloadPdf = async () => {
    const c = await renderHighResCanvas();
    const orientation = paper.widthMm > paper.heightMm ? "landscape" : "portrait";
    const doc = new jsPDF({
      orientation,
      unit: "mm",
      format: [paper.widthMm, paper.heightMm],
    });
    doc.addImage(c.toDataURL("image/jpeg", 0.96), "JPEG", 0, 0, paper.widthMm, paper.heightMm);
    doc.save(`bulk-passport-${paperKey}-${Date.now()}.pdf`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Left Controls */}
      <div className="lg:col-span-5 space-y-4">
        <div className="bg-white rounded-[16px] border border-[#E2E8F0] p-4 space-y-3.5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#047857]" />
              <h3 className="text-sm font-bold text-[#0F172A]">Upload Multiple Customers</h3>
            </div>
            <span className="text-[11px] font-bold text-[#047857] bg-[#ECFDF5] px-2 py-0.5 rounded-full">
              {expandedList.length} / {capacity.maxPerSheet} slots
            </span>
          </div>

          <input
            ref={inputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="w-full py-5 rounded-[12px] border-2 border-dashed border-[#10B981]/60 bg-[#ECFDF5]/50 hover:bg-[#ECFDF5] text-xs font-bold text-[#047857] flex flex-col items-center gap-1.5"
          >
            <Upload className="w-5 h-5" />
            <span>Add 1–12 Customer Photos</span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                Paper Size
              </label>
              <select
                value={paperKey}
                onChange={(e) => setPaperKey(e.target.value as keyof typeof PAPER_SIZES)}
                className="w-full rounded-[8px] border border-[#CBD5E1] px-2 py-1.5 text-xs"
              >
                {Object.entries(PAPER_SIZES).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                Photo Size
              </label>
              <select
                value={sizeKey}
                onChange={(e) => setSizeKey(e.target.value as keyof typeof PHOTO_SIZES)}
                className="w-full rounded-[8px] border border-[#CBD5E1] px-2 py-1.5 text-xs"
              >
                {Object.entries(PHOTO_SIZES).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#334155]">
            <label className="inline-flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={showBorder}
                onChange={(e) => setShowBorder(e.target.checked)}
              />
              Cut lines
            </label>
            <label className="inline-flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={showLabels}
                onChange={(e) => setShowLabels(e.target.checked)}
              />
              Name/Date strip
            </label>
            <label className="inline-flex items-center gap-1.5">
              <span>Gap (mm)</span>
              <input
                type="number"
                min={0}
                max={10}
                value={gapMm}
                onChange={(e) => setGapMm(Math.max(0, Math.min(10, Number(e.target.value) || 0)))}
                className="w-12 rounded border border-[#CBD5E1] px-1.5 py-0.5 text-xs"
              />
            </label>
          </div>
        </div>

        {/* Customer List */}
        {photos.length > 0 && (
          <div className="bg-white rounded-[16px] border border-[#E2E8F0] p-4 space-y-2.5 max-h-[340px] overflow-y-auto shadow-xs">
            {photos.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-2.5 rounded-[10px] border border-[#E2E8F0] p-2 bg-[#FAFBFD]"
              >
                <img
                  src={p.dataUrl}
                  alt={p.name}
                  className="w-11 h-14 object-cover rounded-[6px] border border-[#CBD5E1] shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold text-[#0F172A] truncate flex-1">
                      {p.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPhotos((prev) => prev.filter((x) => x.id !== p.id))}
                      className="text-[#94A3B8] hover:text-[#DC2626]"
                      aria-label="Remove photo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-[10px] text-[#64748B]">Copies:</label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={p.copies}
                      onChange={(e) =>
                        setPhotos((prev) =>
                          prev.map((x) =>
                            x.id === p.id
                              ? { ...x, copies: Math.max(1, Math.min(30, Number(e.target.value) || 1)) }
                              : x
                          )
                        )
                      }
                      className="w-14 rounded border border-[#CBD5E1] px-1.5 py-0.5 text-xs font-bold"
                    />
                    {showLabels && (
                      <input
                        type="text"
                        placeholder="Name / DOP"
                        value={p.label}
                        onChange={(e) =>
                          setPhotos((prev) =>
                            prev.map((x) => (x.id === p.id ? { ...x, label: e.target.value } : x))
                          )
                        }
                        className="flex-1 min-w-0 rounded border border-[#CBD5E1] px-1.5 py-0.5 text-[11px]"
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right Preview */}
      <div className="lg:col-span-7 bg-white rounded-[16px] border border-[#E2E8F0] p-5 flex flex-col gap-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-[#0F172A]">Live Sheet Preview (300 DPI Export)</h3>
            <p className="text-[11px] text-[#64748B]">
              {paper.label} • Fits up to {capacity.maxPerSheet} photos ({capacity.cols}×{capacity.rows})
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={expandedList.length === 0}
              onClick={downloadPng}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] border border-[#047857] text-[#047857] hover:bg-[#ECFDF5] text-xs font-bold disabled:opacity-40"
            >
              <Download className="w-3.5 h-3.5" />
              PNG
            </button>
            <button
              type="button"
              disabled={expandedList.length === 0}
              onClick={downloadPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#047857] hover:bg-[#065F46] text-white text-xs font-bold disabled:opacity-40"
            >
              <FileDown className="w-3.5 h-3.5" />
              Download PDF
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#F1F5F9] rounded-[12px] p-4 flex items-center justify-center min-h-[380px] overflow-auto">
          {expandedList.length === 0 ? (
            <div className="text-center text-xs text-[#64748B] space-y-2">
              <Printer className="w-8 h-8 mx-auto text-[#94A3B8]" />
              <p>Upload customer photos to combine them onto one single sheet and save glossy paper!</p>
            </div>
          ) : (
            <canvas
              ref={canvasRef}
              className="max-w-full max-h-[540px] shadow-md bg-white border border-[#CBD5E1]"
            />
          )}
        </div>
      </div>
    </div>
  );
}
