"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Upload,
  Download,
  Printer,
  RotateCcw,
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
}

export function DocumentScannerWorkspace() {
  const [pages, setPages] = useState<ScannedPage[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [filter, setFilter] = useState<FilterMode>("magic");
  const [brightness, setBrightness] = useState(108);
  const [contrast, setContrast] = useState(125);
  const [topAligned, setTopAligned] = useState(true);
  const [statusMsg, setStatusMsg] = useState("");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const loadFiles = (files: FileList | File[]) => {
    Array.from(files)
      .slice(0, 20)
      .forEach((f) => {
        if (!f.type.startsWith("image/")) return;
        const reader = new FileReader();
        reader.onload = () => {
          const src = reader.result as string;
          const img = new Image();
          img.onload = () => {
            setPages((prev) => [...prev.slice(0, 19), { id: `${Date.now()}-${Math.random()}`, name: f.name, img, src }]);
          };
          img.src = src;
        };
        reader.readAsDataURL(f);
      });
  };

  const getFilterCss = useCallback(() => {
    if (filter === "magic") return `brightness(${brightness}%) contrast(${contrast}%) saturate(1.15)`;
    if (filter === "xerox") return `grayscale(1) brightness(${brightness + 10}%) contrast(185%)`;
    if (filter === "grayscale") return `grayscale(1) brightness(${brightness}%) contrast(${contrast}%)`;
    return "none";
  }, [filter, brightness, contrast]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const page = pages[activeIdx];
    if (!canvas || !page) return;
    canvas.width = page.img.width;
    canvas.height = page.img.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "rgb(255, 255, 255)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.filter = getFilterCss();
    ctx.drawImage(page.img, 0, 0);
  }, [pages, activeIdx, getFilterCss]);

  const exportAllPdf = (printNow: boolean) => {
    if (pages.length === 0) return;
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    pages.forEach((p, idx) => {
      if (idx > 0) pdf.addPage();
      const temp = document.createElement("canvas");
      temp.width = p.img.width;
      temp.height = p.img.height;
      const ctx = temp.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "rgb(255, 255, 255)";
        ctx.fillRect(0, 0, temp.width, temp.height);
        ctx.filter = getFilterCss();
        ctx.drawImage(p.img, 0, 0);
      }
      const margin = 10;
      const maxW = 210 - margin * 2;
      const maxH = 297 - margin * 2;
      const ratio = Math.min(maxW / p.img.width, maxH / p.img.height);
      const w = p.img.width * ratio;
      const h = p.img.height * ratio;
      const x = (210 - w) / 2;
      const y = topAligned ? margin : (297 - h) / 2;
      pdf.addImage(temp.toDataURL("image/jpeg", 0.92), "JPEG", x, y, w, h);
    });
    if (printNow) {
      pdf.autoPrint();
      window.open(pdf.output("bloburl"), "_blank", "noopener,noreferrer");
      setStatusMsg("Opened multi-page scanned PDF for printing.");
    } else {
      pdf.save("scanned-documents-a4.pdf");
      setStatusMsg(`Exported ${pages.length}-page 300 DPI PDF.`);
    }
  };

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
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={(e) => e.target.files && loadFiles(e.target.files)}
          />
          <p className="mt-5 text-xs text-[var(--color-text-muted)]">
            100% In-Browser Privacy • Zero Server Storage • Magic Color & Xerox B&W • 300 DPI Vector PDF
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[var(--color-surface-muted)]">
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
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={(e) => e.target.files && loadFiles(e.target.files)}
          />
          <button
            type="button"
            onClick={() => {
              setPages([]);
              setActiveIdx(0);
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
                  onClick={() => setFilter(f.id as FilterMode)}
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
                  <img src={p.src} alt={p.name} className="h-full w-full object-cover" />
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
              className="max-h-[450px] w-auto rounded-[var(--radius-lg)] border border-[var(--color-border-default)] shadow-[var(--shadow-1)] bg-[var(--color-surface-muted)]"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-default)] pt-4">
            <span className="text-xs text-[var(--color-text-muted)]">
              {statusMsg || "Ready • 100% Client-Side Scanner"}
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
