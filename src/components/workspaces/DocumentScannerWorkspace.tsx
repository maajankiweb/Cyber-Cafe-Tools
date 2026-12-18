"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Upload,
  Download,
  Printer,
  RotateCcw,
  RotateCw,
  Scan,
  Trash2,
  Plus,
} from "lucide-react";
import { jsPDF } from "jspdf";

type FilterMode = "original" | "magic" | "xerox" | "grayscale";

interface ScannedPage {
  id: string;
  name: string;
  img: HTMLImageElement;
  src: string;
  rotation: number; // 0 | 90 | 180 | 270, clockwise
}

const MAX_PAGES = 20;
const MAX_FILE_BYTES = 25 * 1024 * 1024;
// ~A4 at 300 DPI on the long edge; larger phone photos only bloat the PDF.
const MAX_EXPORT_EDGE = 3508;
const MAX_PREVIEW_EDGE = 1400;

export function DocumentScannerWorkspace() {
  const [pages, setPages] = useState<ScannedPage[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [filter, setFilter] = useState<FilterMode>("magic");
  const [brightness, setBrightness] = useState(108);
  const [contrast, setContrast] = useState(125);
  const [topAligned, setTopAligned] = useState(true);
  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const loadFiles = async (files: FileList | File[]) => {
    setErrorMsg("");
    const incoming = Array.from(files);
    const problems: string[] = [];
    const room = MAX_PAGES - pages.length;
    if (room <= 0) {
      setErrorMsg(`Maximum ${MAX_PAGES} pages. Remove a page or clear all before adding more.`);
      return;
    }
    const accepted = incoming.slice(0, room);
    if (incoming.length > room) {
      problems.push(
        `Only the first ${room} file(s) were added — the limit is ${MAX_PAGES} pages total.`
      );
    }

    // Load in parallel but keep the user's selection order (the old code
    // appended in load-completion order, shuffling large scans).
    const loaded = await Promise.all(
      accepted.map(
        (f) =>
          new Promise<ScannedPage | null>((resolve) => {
            if (!f.type.startsWith("image/") && !/\.(jpe?g|png|webp|gif|bmp)$/i.test(f.name)) {
              problems.push(`"${f.name}" is not an image and was skipped.`);
              resolve(null);
              return;
            }
            if (f.size === 0) {
              problems.push(`"${f.name}" is empty (0 bytes) and was skipped.`);
              resolve(null);
              return;
            }
            if (f.size > MAX_FILE_BYTES) {
              problems.push(`"${f.name}" is over 25 MB and was skipped.`);
              resolve(null);
              return;
            }
            const reader = new FileReader();
            reader.onerror = () => {
              problems.push(`"${f.name}" could not be read and was skipped.`);
              resolve(null);
            };
            reader.onload = () => {
              const src = reader.result as string;
              const img = new Image();
              img.onload = () =>
                resolve({
                  id: `${Date.now()}-${Math.random()}`,
                  name: f.name,
                  img,
                  src,
                  rotation: 0,
                });
              img.onerror = () => {
                problems.push(
                  `"${f.name}" could not be opened as an image (HEIC photos are not supported — convert to JPG first) and was skipped.`
                );
                resolve(null);
              };
              img.src = src;
            };
            reader.readAsDataURL(f);
          })
      )
    );

    const valid = loaded.filter((p): p is ScannedPage => p !== null);
    if (valid.length > 0) {
      setPages((prev) => [...prev, ...valid].slice(0, MAX_PAGES));
      setStatusMsg(`Added ${valid.length} page(s).`);
    }
    if (problems.length > 0) setErrorMsg(problems.join(" "));
  };

  const getFilterCss = useCallback(() => {
    if (filter === "magic") return `brightness(${brightness}%) contrast(${contrast}%) saturate(1.15)`;
    if (filter === "xerox") return `grayscale(1) brightness(${brightness + 10}%) contrast(185%)`;
    if (filter === "grayscale") return `grayscale(1) brightness(${brightness}%) contrast(${contrast}%)`;
    return `brightness(${brightness}%) contrast(${contrast}%)`;
  }, [filter, brightness, contrast]);

  const selectFilter = (next: FilterMode) => {
    setFilter(next);
    if (next === "original") {
      // "Original" should mean untouched; sliders can still be adjusted after.
      setBrightness(100);
      setContrast(100);
    }
  };

  /** Draw a page (filter + rotation applied) onto a fresh canvas. */
  const renderPageCanvas = useCallback(
    (page: ScannedPage, maxEdge: number): HTMLCanvasElement => {
      const rotated = page.rotation % 180 !== 0;
      const srcW = page.img.naturalWidth || page.img.width;
      const srcH = page.img.naturalHeight || page.img.height;
      const outW = rotated ? srcH : srcW;
      const outH = rotated ? srcW : srcH;
      const scale = Math.min(1, maxEdge / Math.max(outW, outH));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(outW * scale));
      canvas.height = Math.max(1, Math.round(outH * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) return canvas;
      ctx.fillStyle = "rgb(255, 255, 255)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.filter = getFilterCss();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((page.rotation * Math.PI) / 180);
      ctx.drawImage(
        page.img,
        (-srcW * scale) / 2,
        (-srcH * scale) / 2,
        srcW * scale,
        srcH * scale
      );
      return canvas;
    },
    [getFilterCss]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const page = pages[activeIdx];
    if (!canvas || !page) return;
    const rendered = renderPageCanvas(page, MAX_PREVIEW_EDGE);
    canvas.width = rendered.width;
    canvas.height = rendered.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(rendered, 0, 0);
  }, [pages, activeIdx, renderPageCanvas]);

  const exportAllPdf = (printNow: boolean) => {
    if (pages.length === 0) return;
    setErrorMsg("");
    try {
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      pages.forEach((p, idx) => {
        if (idx > 0) pdf.addPage();
        const temp = renderPageCanvas(p, MAX_EXPORT_EDGE);
        const margin = 10;
        const maxW = 210 - margin * 2;
        const maxH = 297 - margin * 2;
        const ratio = Math.min(maxW / temp.width, maxH / temp.height);
        const w = temp.width * ratio;
        const h = temp.height * ratio;
        const x = (210 - w) / 2;
        const y = topAligned ? margin : (297 - h) / 2;
        pdf.addImage(temp.toDataURL("image/jpeg", 0.92), "JPEG", x, y, w, h);
      });
      if (printNow) {
        pdf.autoPrint();
        const win = window.open(pdf.output("bloburl"), "_blank", "noopener,noreferrer");
        if (!win) {
          setErrorMsg(
            "The print window was blocked by the browser popup blocker. Allow popups for this site, or use Download and print the PDF file."
          );
          return;
        }
        setStatusMsg("Opened multi-page scanned PDF for printing.");
      } else {
        pdf.save("scanned-documents-a4.pdf");
        setStatusMsg(`Downloaded ${pages.length}-page A4 PDF (image quality depends on your photos).`);
      }
    } catch {
      setErrorMsg("Could not create the PDF — the images may be too large for browser memory. Try fewer pages at a time.");
    }
  };

  const fileInput = (
    <input
      ref={fileRef}
      type="file"
      accept="image/*"
      multiple
      className="sr-only"
      onChange={(e) => {
        if (e.target.files) loadFiles(e.target.files);
        e.target.value = "";
      }}
    />
  );

  if (pages.length === 0) {
    return (
      <div className="p-6 sm:p-10 bg-[var(--color-surface-muted)]">
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files) loadFiles(e.dataTransfer.files);
          }}
          className="flex flex-col items-center justify-center rounded-[var(--radius-xl)] border-2 border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-6 py-14 text-center"
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-[var(--radius-xl)] bg-[var(--color-surface-strong)] text-[var(--color-accent)]">
            <Scan className="h-7 w-7" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-bold text-[var(--color-text-primary)]">
            Upload Images or Scanned Documents
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-[var(--color-text-secondary)]">
            Select up to 20 phone photos or scanned pages. Apply Magic Color or Xerox B&W and
            export a crisp, top-aligned A4 PDF.
          </p>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="mt-5 inline-flex items-center gap-2 rounded-[var(--radius-lg)] bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-on-accent)] shadow-[var(--shadow-2)] hover:bg-[var(--color-accent-hover)]"
          >
            <Upload className="h-4 w-4" /> Select Documents / Photos
          </button>
          {fileInput}
          {errorMsg && <p className="mt-4 text-xs font-medium text-[#C62F2F]">{errorMsg}</p>}
          <p className="mt-5 text-xs text-[var(--color-text-muted)]">
            100% In-Browser Privacy • Zero Server Storage • Magic Color & Xerox B&W • A4 PDF Export
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full bg-[var(--color-surface-muted)]"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        if (e.dataTransfer.files) loadFiles(e.dataTransfer.files);
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-4 py-2.5">
        <span className="text-xs font-semibold text-[var(--color-text-primary)]">
          Document Scanner Studio • {pages.length} Page(s)
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs"
          >
            <Plus className="h-3.5 w-3.5" /> Add Pages
          </button>
          {fileInput}
          <button
            type="button"
            onClick={() => {
              setPages([]);
              setActiveIdx(0);
              setStatusMsg("");
              setErrorMsg("");
            }}
            className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Clear
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] p-4 space-y-4">
          <div>
            <span className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              Enhancement Filter
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: "magic", label: "Magic Color" },
                { id: "xerox", label: "Xerox B&W" },
                { id: "grayscale", label: "Grayscale" },
                { id: "original", label: "Original" },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => selectFilter(f.id as FilterMode)}
                  className={`rounded-[var(--radius-md)] py-1.5 text-xs font-medium border ${
                    filter === f.id
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span>Brightness</span>
              <span>{brightness}%</span>
            </div>
            <input
              type="range"
              min={70}
              max={150}
              value={brightness}
              onChange={(e) => setBrightness(Number(e.target.value))}
              className="w-full accent-[var(--color-accent)]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span>Contrast</span>
              <span>{contrast}%</span>
            </div>
            <input
              type="range"
              min={80}
              max={180}
              value={contrast}
              onChange={(e) => setContrast(Number(e.target.value))}
              className="w-full accent-[var(--color-accent)]"
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)] cursor-pointer">
            <input
              type="checkbox"
              checked={topAligned}
              onChange={(e) => setTopAligned(e.target.checked)}
            />
            Top-Aligned A4 Print
          </label>

          <button
            type="button"
            onClick={() =>
              setPages((prev) =>
                prev.map((p, i) =>
                  i === activeIdx ? { ...p, rotation: (p.rotation + 90) % 360 } : p
                )
              )
            }
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1.5 text-xs font-medium"
          >
            <RotateCw className="h-3.5 w-3.5" /> Rotate Current Page 90°
          </button>

          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-[var(--color-text-primary)]">
              Scanned Pages
            </span>
            <div className="grid grid-cols-3 gap-2">
              {pages.map((p, idx) => (
                <div
                  key={p.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative cursor-pointer rounded-[var(--radius-md)] border overflow-hidden aspect-[3/4] ${
                    activeIdx === idx
                      ? "border-[var(--color-accent)] ring-2 ring-[var(--color-accent-bright)]"
                      : "border-[var(--color-border-default)]"
                  }`}
                >
                  <img
                    src={p.src}
                    alt={p.name}
                    style={{ transform: `rotate(${p.rotation}deg)` }}
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    aria-label="Remove page"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPages((prev) => prev.filter((_, i) => i !== idx));
                      setActiveIdx(0);
                    }}
                    className="absolute top-1 right-1 rounded-full bg-[var(--color-surface-base)]/75 p-1 text-[var(--color-on-accent)]"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col justify-between bg-[var(--color-surface-subtle)] p-4 sm:p-6">
          <div className="flex justify-center py-2">
            <canvas
              ref={canvasRef}
              className="max-h-[450px] w-auto max-w-full rounded-[var(--radius-lg)] border border-[var(--color-border-default)] shadow-[var(--shadow-1)] bg-[var(--color-surface-muted)]"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-default)] pt-4">
            <span className={`text-xs ${errorMsg ? "font-medium text-[#C62F2F]" : "text-[var(--color-text-muted)]"}`}>
              {errorMsg || statusMsg || "Ready • 100% Client-Side Scanner"}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => exportAllPdf(false)}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)]"
              >
                <Download className="h-4 w-4" /> Download Multi-Page PDF
              </button>
              <button
                type="button"
                onClick={() => exportAllPdf(true)}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-[var(--color-on-accent)] shadow-[var(--shadow-2)] hover:bg-[var(--color-accent-hover)]"
              >
                <Printer className="h-4 w-4" /> Print Scanned PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
