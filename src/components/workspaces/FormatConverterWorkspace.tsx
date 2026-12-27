"use client";

import React, { useState, useRef } from "react";
import { Upload, Download, RotateCcw, FileImage, Check } from "lucide-react";
import { getPdfJs } from "@/lib/pdfjs";

type ConverterMode = "pdf-to-jpg" | "jpg-to-png" | "png-to-jpg";

interface ConvertedItem {
  id: string;
  name: string;
  dataUrl: string;
  selected: boolean;
}

export function FormatConverterWorkspace({ mode }: { mode: ConverterMode }) {
  const [items, setItems] = useState<ConvertedItem[]>([]);
  const [dpi, setDpi] = useState<150 | 300>(300);
  const [bgColor, setBgColor] = useState("#ffffff");
  const [quality, setQuality] = useState(92);
  const [transparentWhite, setTransparentWhite] = useState(false);
  const [rangeText, setRangeText] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);
  const lastFilesRef = useRef<File[]>([]);

  const handleFiles = async (files: FileList | File[]) => {
    const arr = Array.from(files);
    if (arr.length === 0) return;
    lastFilesRef.current = arr;
    setIsBusy(true);
    setStatusMsg("Processing in browser...");
    try {
      if (mode === "pdf-to-jpg") {
        const file = arr[0];
        if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
          setStatusMsg("That is not a PDF file. Choose a PDF document.");
          return;
        }
        if (file.size > 50 * 1024 * 1024) {
          setStatusMsg("PDF exceeds 50 MB. Choose a smaller file.");
          return;
        }
        const pdfjs = await getPdfJs();
        const buf = await file.arrayBuffer();
        const pdfTask = pdfjs.getDocument({ data: buf });
        const pdf = await pdfTask.promise;
        const scale = dpi / 72;
        const out: ConvertedItem[] = [];
        const pageLimit = Math.min(pdf.numPages, 30);
        for (let i = 1; i <= pageLimit; i++) {
          const page = await pdf.getPage(i);
          const vp = page.getViewport({ scale });
          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(vp.width);
          canvas.height = Math.floor(vp.height);
          const ctx = canvas.getContext("2d");
          if (!ctx) continue;
          ctx.fillStyle = "rgb(255, 255, 255)";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: ctx, canvas, viewport: vp }).promise;
          out.push({
            id: `p-${i}`,
            name: `${file.name.replace(/\.pdf$/i, "")}-page-${i}.jpg`,
            dataUrl: canvas.toDataURL("image/jpeg", 0.94),
            selected: true,
          });
        }
        await pdfTask.destroy();
        setItems(out);
        setStatusMsg(
          `Rendered ${out.length} page(s) at ${dpi} DPI.` +
            (pdf.numPages > 30 ? ` Only the first 30 of ${pdf.numPages} pages were converted.` : "") +
            (arr.length > 1 ? " Only the first PDF was used." : "")
        );
      } else {
        const out: ConvertedItem[] = [];
        let skipped = 0;
        for (const f of arr.slice(0, 20)) {
          if (
            !["image/jpeg", "image/png", "image/webp"].includes(f.type) ||
            f.size > 15 * 1024 * 1024
          ) {
            skipped++;
            continue;
          }
          const dataUrl = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onerror = () => resolve("");
            reader.onload = () => {
              const img = new Image();
              img.onerror = () => resolve("");
              img.onload = () => {
                const canvas = document.createElement("canvas");
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext("2d");
                if (!ctx) return resolve("");
                if (mode === "png-to-jpg") {
                  ctx.fillStyle = bgColor;
                  ctx.fillRect(0, 0, canvas.width, canvas.height);
                  ctx.drawImage(img, 0, 0);
                  resolve(canvas.toDataURL("image/jpeg", quality / 100));
                } else {
                  ctx.drawImage(img, 0, 0);
                  if (transparentWhite) {
                    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                    const d = imgData.data;
                    for (let i = 0; i < d.length; i += 4) {
                      if (d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235) d[i + 3] = 0;
                    }
                    ctx.putImageData(imgData, 0, 0);
                  }
                  resolve(canvas.toDataURL("image/png"));
                }
              };
              img.src = reader.result as string;
            };
            reader.readAsDataURL(f);
          });
          if (dataUrl) {
            const ext = mode === "jpg-to-png" ? ".png" : ".jpg";
            out.push({
              id: `${Date.now()}-${Math.random()}`,
              name: f.name.replace(/\.(jpg|jpeg|png|webp)$/i, "") + ext,
              dataUrl,
              selected: true,
            });
          } else {
            skipped++;
          }
        }
        if (arr.length > 20) skipped += arr.length - 20;
        setItems(out);
        setStatusMsg(
          out.length > 0
            ? `Converted ${out.length} image(s) locally.` +
                (skipped > 0 ? ` ${skipped} file(s) skipped (JPG/PNG/WEBP, max 15 MB, up to 20).` : "")
            : "No images could be converted. Use JPG, PNG, or WEBP files under 15 MB."
        );
      }
    } catch (err: unknown) {
      const name = (err as { name?: string })?.name;
      setStatusMsg(
        name === "PasswordException"
          ? "This PDF is password-protected. Unlock it first, then convert."
          : "Could not convert that file. It may be corrupt or unsupported."
      );
    } finally {
      setIsBusy(false);
    }
  };

  const applyRange = () => {
    const picked = new Set<number>();
    rangeText.split(",").forEach((part) => {
      const m = part.trim().match(/^(\d+)(?:-(\d+))?$/);
      if (!m) return;
      const start = Number(m[1]);
      const end = m[2] ? Number(m[2]) : start;
      for (let i = start; i <= end; i++) picked.add(i);
    });
    const valid = [...picked].filter((n) => n >= 1 && n <= items.length);
    if (valid.length === 0) {
      setStatusMsg(`Enter a page range between 1 and ${items.length}, e.g. 1-3, 5.`);
      return;
    }
    const validSet = new Set(valid);
    setItems((prev) => prev.map((it, idx) => ({ ...it, selected: validSet.has(idx + 1) })));
    setStatusMsg(`Selected ${valid.length} page(s).`);
  };

  const downloadSelected = () => {
    const count = items.filter((i) => i.selected).length;
    if (count === 0) {
      setStatusMsg("Select at least one image to download.");
      return;
    }
    if (count > 1) {
      setStatusMsg("Downloading one by one — allow multiple downloads if your browser asks.");
    }
    items
      .filter((i) => i.selected)
      .forEach((it, idx) => {
        setTimeout(() => {
          const a = document.createElement("a");
          a.href = it.dataUrl;
          a.download = it.name;
          a.click();
        }, idx * 140);
      });
  };

  const heading =
    mode === "pdf-to-jpg"
      ? "Select or Drop PDF to Extract Images"
      : mode === "jpg-to-png"
      ? "Upload JPG Images to Convert to PNG"
      : "Select or Drop PNG Images to Convert to JPG";

  const btnText =
    mode === "pdf-to-jpg"
      ? "Choose PDF Document"
      : mode === "jpg-to-png"
      ? "Choose JPG Images"
      : "Choose PNG Images (Multi-Select)";

  if (items.length === 0) {
    return (
      <div className="p-6 sm:p-10 bg-[var(--color-surface-muted)]">
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files) void handleFiles(e.dataTransfer.files);
          }}
          className="flex flex-col items-center justify-center rounded-[var(--radius-xl)] border-2 border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-6 py-14 text-center"
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-[var(--radius-xl)] bg-[var(--color-surface-strong)] text-[var(--color-accent)]">
            <FileImage className="h-7 w-7" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-bold text-[var(--color-text-primary)]">{heading}</h3>
          <p className="mt-1.5 max-w-md text-sm text-[var(--color-text-secondary)]">
            {mode === "pdf-to-jpg"
              ? "Convert PDF pages into crisp 150 DPI or 300 DPI JPG images 100% locally."
              : mode === "jpg-to-png"
              ? "Convert JPG to PNG. PNG keeps the current quality (it cannot restore detail lost in JPG). Optional near-white transparency works best on plain white backgrounds and may remove light parts."
              : "Flatten transparent PNGs onto a clean white or custom background JPG."}
          </p>

          {mode === "pdf-to-jpg" && (
            <div className="mt-4 flex items-center gap-2">
              {([150, 300] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDpi(d)}
                  className={`rounded-[var(--radius-md)] px-3 py-1 text-xs font-semibold border ${
                    dpi === d
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  {d} DPI {d === 300 ? "(Print)" : "(Web)"}
                </button>
              ))}
            </div>
          )}

          {mode === "jpg-to-png" && (
            <label className="mt-4 flex items-center gap-2 text-xs font-medium text-[var(--color-text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={transparentWhite}
                onChange={(e) => setTransparentWhite(e.target.checked)}
              />
              Make Near-White Background Transparent (plain backgrounds only)
            </label>
          )}

          {mode === "png-to-jpg" && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
              <label className="flex items-center gap-1.5">
                Background:
                <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} />
              </label>
              <label className="flex items-center gap-1.5">
                Quality ({quality}%):
                <input
                  type="range"
                  min={60}
                  max={100}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                />
              </label>
            </div>
          )}

          {statusMsg && !isBusy && (
            <p role="alert" className="mt-4 text-xs font-semibold text-[var(--color-error-text)]">
              {statusMsg}
            </p>
          )}
          <button
            type="button"
            disabled={isBusy}
            onClick={() => fileRef.current?.click()}
            className="mt-5 inline-flex items-center gap-2 rounded-[var(--radius-lg)] bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-on-accent)] shadow-[var(--shadow-2)] hover:bg-[var(--color-accent-hover)] disabled:opacity-50"
          >
            <Upload className="h-4 w-4" />
            {isBusy ? "Converting..." : btnText}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept={mode === "pdf-to-jpg" ? "application/pdf" : "image/jpeg,image/png,image/webp"}
            multiple={mode !== "pdf-to-jpg"}
            className="sr-only"
            onChange={(e) => { if (e.target.files) void handleFiles(e.target.files); e.target.value = ""; }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[var(--color-surface-muted)] p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-default)] pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[var(--color-text-primary)]">
            {items.filter((i) => i.selected).length} of {items.length} Selected
          </span>
          <button
            type="button"
            onClick={() => setItems((p) => p.map((x) => ({ ...x, selected: true })))}
            className="rounded border border-[var(--color-border-default)] px-2 py-0.5 text-xs"
          >
            All
          </button>
          <button
            type="button"
            onClick={() => setItems((p) => p.map((x) => ({ ...x, selected: false })))}
            className="rounded border border-[var(--color-border-default)] px-2 py-0.5 text-xs"
          >
            None
          </button>
          <button
            type="button"
            onClick={() => setItems((p) => p.map((x) => ({ ...x, selected: !x.selected })))}
            className="rounded border border-[var(--color-border-default)] px-2 py-0.5 text-xs"
          >
            Invert
          </button>
          {mode === "pdf-to-jpg" && (
            <div className="flex items-center gap-1">
              <input
                type="text"
                placeholder="e.g. 1-3, 5"
                value={rangeText}
                onChange={(e) => setRangeText(e.target.value)}
                aria-label="Page range to select"
                className="w-24 rounded border border-[var(--color-border-default)] px-2 py-0.5 text-xs"
              />
              <button
                type="button"
                onClick={applyRange}
                className="rounded bg-[var(--color-surface-strong)] px-2 py-0.5 text-xs font-medium text-[var(--color-accent)]"
              >
                Apply
              </button>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setItems([])}
            className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-2.5 py-1 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={downloadSelected}
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-on-accent)] shadow-[var(--shadow-2)]"
          >
            <Download className="h-3.5 w-3.5" /> Download Selected
          </button>
        </div>
      </div>

      {statusMsg && <p className="text-xs text-[var(--color-text-muted)]">{statusMsg}</p>}

      <div className="flex flex-wrap items-center gap-3 text-xs">
        {mode === "pdf-to-jpg" &&
          ([150, 300] as const).map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={dpi === d}
              onClick={() => setDpi(d)}
              className={`rounded-[var(--radius-md)] px-3 py-1 font-semibold border ${
                dpi === d
                  ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                  : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
              }`}
            >
              {d} DPI
            </button>
          ))}
        {mode === "png-to-jpg" && (
          <>
            <label className="flex items-center gap-1.5">
              Background:
              <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} />
            </label>
            <label className="flex items-center gap-1.5">
              Quality ({quality}%):
              <input type="range" min={60} max={100} value={quality} onChange={(e) => setQuality(Number(e.target.value))} />
            </label>
          </>
        )}
        {mode === "jpg-to-png" && (
          <label className="flex items-center gap-2 font-medium text-[var(--color-text-secondary)] cursor-pointer">
            <input type="checkbox" checked={transparentWhite} onChange={(e) => setTransparentWhite(e.target.checked)} />
            Near-white transparent
          </label>
        )}
        <button
          type="button"
          disabled={isBusy}
          onClick={() => void handleFiles(lastFilesRef.current)}
          className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-3 py-1 font-semibold disabled:opacity-50"
        >
          {isBusy ? "Converting..." : "Re-convert with these settings"}
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
        {items.map((it, idx) => (
          <button
            type="button"
            key={it.id}
            aria-pressed={it.selected}
            aria-label={`${it.selected ? "Deselect" : "Select"} ${it.name}`}
            onClick={() =>
              setItems((prev) =>
                prev.map((x, i) => (i === idx ? { ...x, selected: !x.selected } : x))
              )
            }
            className={`cursor-pointer rounded-[var(--radius-lg)] border p-2 transition-all ${
              it.selected
                ? "border-[var(--color-accent)] bg-[var(--color-surface-tint)] ring-1 ring-[var(--color-accent)]"
                : "border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] opacity-70"
            }`}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded bg-[var(--color-surface-muted)]">
              <img src={it.dataUrl} alt={it.name} className="h-full w-full object-contain" />
              {it.selected && (
                <span className="absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)]">
                  <Check className="h-3 w-3" />
                </span>
              )}
            </div>
            <p className="mt-1.5 truncate text-left text-[11px] font-medium text-[var(--color-text-primary)]">
              {it.name}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
