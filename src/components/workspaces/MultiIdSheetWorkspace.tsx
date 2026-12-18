"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Printer, Trash2, Upload } from "lucide-react";

export function MultiIdSheetWorkspace({ title }: { title: string }) {
  const [images, setImages] = useState<string[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [statusMsg, setStatusMsg] = useState("");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<string[]>([]);
  imagesRef.current = images;

  useEffect(
    () => () => {
      imagesRef.current.forEach((u) => URL.revokeObjectURL(u));
    },
    []
  );

  const acceptFiles = (files: FileList | File[]) => {
    const incoming = Array.from(files);
    const room = 4 - images.length;
    if (room <= 0) {
      setStatusMsg("Sheet is full (4 cards max). Clear it to start again.");
      return;
    }
    let rejected = 0;
    const urls: string[] = [];
    incoming.forEach((f) => {
      if (
        urls.length >= room ||
        !["image/jpeg", "image/png", "image/webp"].includes(f.type) ||
        f.size > 15 * 1024 * 1024
      ) {
        rejected++;
        return;
      }
      urls.push(URL.createObjectURL(f));
    });
    if (urls.length > 0) setImages((prev) => [...prev, ...urls].slice(0, 4));
    setStatusMsg(
      rejected > 0
        ? `${rejected} file(s) skipped: only JPG/PNG/WEBP under 15 MB, up to 4 cards.`
        : ""
    );
  };

  const clearAll = () => {
    images.forEach((u) => URL.revokeObjectURL(u));
    setImages([]);
    setLoadedCount(0);
    setStatusMsg("");
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 2480;
    canvas.height = 3508;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const cardW = 1011; // CR80 85.6 mm @ 300 DPI
    const cardH = 638; // CR80 54.0 mm @ 300 DPI
    const startX = 160;
    const startY = 180;
    const gapX = 138;
    const gapY = 140;

    let cancelled = false;
    let done = 0;
    setLoadedCount(0);
    images.forEach((src, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = startX + col * (cardW + gapX);
      const y = startY + row * (cardH + gapY);

      const img = new Image();
      img.onload = () => {
        if (cancelled) return;
        // Center-crop to CR80 ratio instead of stretching.
        const targetRatio = cardW / cardH;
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
        ctx.drawImage(img, sx, sy, sw, sh, x, y, cardW, cardH);
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, cardW, cardH);
        done++;
        setLoadedCount(done);
      };
      img.onerror = () => {
        if (cancelled) return;
        done++;
        setLoadedCount(done);
        setStatusMsg("One image could not be read and was left blank. Use JPG, PNG, or WEBP.");
      };
      img.src = src;
    });
    return () => {
      cancelled = true;
    };
  }, [images]);

  const ready = images.length > 0 && loadedCount >= images.length;

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas || !ready) return;
    canvas.toBlob((blob) => {
      if (!blob) {
        setStatusMsg("Could not create the PNG. Try smaller images.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.download = "cyber-cafe-multi-id-a4.png";
      a.href = url;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  };

  const printSheet = async () => {
    const canvas = canvasRef.current;
    if (!canvas || !ready) return;
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      doc.addImage(canvas.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, 210, 297);
      doc.autoPrint();
      const win = window.open(doc.output("bloburl"), "_blank", "noopener,noreferrer");
      if (!win) setStatusMsg("Print window was blocked. Allow pop-ups or download the PNG.");
    } catch {
      setStatusMsg("Could not prepare the print sheet. Download the PNG instead.");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 space-y-4 no-print">
        <h2 className="text-sm font-bold text-[#0F172A]">{title}</h2>
        <label
          className="block border-2 border-dashed border-[#CBD5E1] hover:border-[#10B981] rounded-[12px] p-6 text-center cursor-pointer"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            acceptFiles(e.dataTransfer.files);
          }}
        >
          <Upload className="w-6 h-6 text-[#059669] mx-auto mb-2" aria-hidden="true" />
          <span className="text-xs font-bold text-[#0F172A] block">
            Select up to 4 ID Card Images ({images.length}/4)
          </span>
          <span className="text-[11px] text-[#64748B]">
            Arranges cards at CR80 size (85.6 × 54 mm) on one A4 sheet. JPG/PNG/WEBP, max 15 MB each.
          </span>
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            aria-label="Select up to 4 ID card images"
            onChange={(e) => {
              if (e.target.files) acceptFiles(e.target.files);
              e.target.value = "";
            }}
            className="sr-only"
          />
        </label>

        {statusMsg && (
          <p role="alert" className="text-xs font-semibold text-[#DC2626]">
            {statusMsg}
          </p>
        )}

        {images.length > 0 && (
          <div className="flex gap-2">
            <button
              type="button"
              disabled={!ready}
              onClick={download}
              className="flex-1 py-2.5 rounded-[10px] bg-gradient-to-br from-[#10B981] to-[#059669] text-white text-xs font-bold flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              {ready ? "Download A4 PNG" : "Loading images..."}
            </button>
            <button
              type="button"
              disabled={!ready}
              onClick={() => void printSheet()}
              className="px-4 py-2.5 rounded-[10px] border border-[#E2E8F0] text-xs font-bold flex items-center gap-1.5 disabled:opacity-50"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              Print
            </button>
            <button
              type="button"
              onClick={clearAll}
              aria-label="Clear all images"
              className="px-3 py-2.5 rounded-[10px] border border-[#E2E8F0] text-xs font-bold text-[#DC2626] flex items-center"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div className="lg:col-span-2 bg-white border border-[#E2E8F0] rounded-[16px] p-5 flex items-center justify-center min-h-[380px]">
        {images.length === 0 ? (
          <p className="text-xs text-[#64748B]">
            Upload 1 to 4 ID card images to fit them cleanly onto a single A4 print sheet.
          </p>
        ) : (
          <canvas
            ref={canvasRef}
            className="max-w-full max-h-[520px] border border-[#E2E8F0] rounded-lg"
          />
        )}
      </div>
    </div>
  );
}
