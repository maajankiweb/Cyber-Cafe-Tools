"use client";

import React, { useState } from "react";
import { Copy, Check, Download, Printer, RotateCcw, Type } from "lucide-react";

const SAMPLES: Record<string, string> = {
  "Notice Title": "IMPORTANT NOTICE: ONLINE FORM SUBMISSION LAST DATE",
  "Address / Name": "maa janki cyber cafe, station road, sitamarhi, bihar - 843302",
  "WhatsApp Bio": "CSC Digital Seva | Aadhaar Print | Passport Photo | Online Forms",
  Paragraph:
    "All applicants are requested to bring their original Aadhaar card, 10th marksheet, and passport size photograph before 5:00 PM.",
};

const toAlternating = (s: string) => {
  let letterIdx = 0;
  return Array.from(s)
    .map((c) => {
      if (!/[a-zA-Z]/.test(c)) return c;
      const out = letterIdx % 2 === 0 ? c.toLowerCase() : c.toUpperCase();
      letterIdx += 1;
      return out;
    })
    .join("");
};

// Reverse by grapheme cluster so Devanagari matras / emoji are not torn apart.
const reverseGraphemes = (s: string) => {
  const Seg = (Intl as any).Segmenter;
  if (Seg) {
    return Array.from(new Seg(undefined, { granularity: "grapheme" }).segment(s), (x: any) => x.segment)
      .reverse()
      .join("");
  }
  return Array.from(s).reverse().join("");
};

const toTitleCase = (s: string) =>
  s
    .toLowerCase()
    .replace(/(^|[^a-zA-Z'])([a-z])/g, (_m, pre, c) => pre + c.toUpperCase());

const toSentenceCase = (s: string) =>
  s.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase());

export function FontConverterWorkspace() {
  const [inputText, setInputText] = useState(SAMPLES["Notice Title"]);
  const [outputText, setOutputText] = useState(SAMPLES["Notice Title"]);
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState("");

  const applyTransform = (fn: (s: string) => string) => {
    setOutputText(fn(inputText));
  };

  const handleCopy = async () => {
    if (!outputText) { setNotice("Nothing to copy — output is empty."); return; }
    try {
      await navigator.clipboard.writeText(outputText);
      setNotice("");
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setNotice("Copy failed — select the output text and copy it manually (Ctrl+C).");
    }
  };

  const downloadTxt = () => {
    if (!outputText) { setNotice("Nothing to download — output is empty."); return; }
    const blob = new Blob([outputText], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    const url = URL.createObjectURL(blob);
    a.href = url;
    a.download = "converted-text.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="w-full bg-[var(--color-surface-muted)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-4 py-2.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-primary)]">
          <Type className="h-4 w-4 text-[var(--color-accent)]" />
          TEXT STUDIO • Font & Text Case Converter
        </span>
        <button
          type="button"
          onClick={() => {
            setInputText("");
            setOutputText("");
          }}
          className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Clear
        </button>
      </div>

      <div className="p-4 sm:p-6 space-y-4">
        {/* Quick Sample Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-[var(--color-text-muted)] mr-1">Samples:</span>
          {Object.entries(SAMPLES).map(([label, val]) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                setInputText(val);
                setOutputText(val);
              }}
              className="rounded-full border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-3 py-1 text-xs font-medium text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]"
            >
              {label}
            </button>
          ))}
        </div>

        <p className="text-xs text-[var(--color-text-muted)]">
          Note: this tool changes letter case and text formatting only — it does not convert
          KrutiDev ↔ Unicode Hindi fonts (use the Hindi Font Converter tool for that).
          Transformations apply to the <strong>Input</strong> text; use “Transfer Back” to chain
          another transform on the result. Slug / snake_case keep only ASCII letters and digits,
          so Hindi text is removed by those two options.
        </p>
        {notice && (
          <p role="alert" className="text-xs font-semibold text-[var(--color-error-text)]">{notice}</p>
        )}

        {/* Input & Output Boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              Input Text ({inputText.length} chars)
            </label>
            <textarea
              rows={6}
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                setOutputText(e.target.value);
              }}
              placeholder="Paste or type your text here..."
              className="w-full rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] p-3 text-sm text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              Converted Output ({outputText.length} chars)
            </label>
            <textarea
              rows={6}
              readOnly
              value={outputText}
              className="w-full rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] p-3 text-sm text-[var(--color-text-primary)]"
            />
          </div>
        </div>

        {/* Case Transformations */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold text-[var(--color-text-primary)]">
            Case & Formatting Transformations
          </span>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: "UPPERCASE ALL CAPS", fn: (s: string) => s.toUpperCase() },
              { label: "lowercase all small", fn: (s: string) => s.toLowerCase() },
              { label: "Title Case", fn: toTitleCase },
              { label: "Sentence case", fn: toSentenceCase },
              { label: "aLtErNaTiNg", fn: toAlternating },
              {
                label: "slug-hyphen",
                fn: (s: string) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
              },
              {
                label: "snake_case",
                fn: (s: string) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/(^_|_$)/g, ""),
              },
              { label: "Remove Extra Spaces", fn: (s: string) => s.replace(/\s+/g, " ").trim() },
              { label: "Join into 1 Line", fn: (s: string) => s.replace(/\r?\n+/g, " ").trim() },
              {
                label: "Sort Lines (A-Z)",
                fn: (s: string) => s.split(/\r?\n/).sort((a, b) => a.localeCompare(b)).join("\n"),
              },
              {
                label: "Remove Duplicate Lines",
                fn: (s: string) => Array.from(new Set(s.split(/\r?\n/))).join("\n"),
              },
              { label: "Strip HTML Tags", fn: (s: string) => s.replace(/<[^>]*>/g, "") },
              { label: "Reverse Characters", fn: reverseGraphemes },
            ].map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={() => applyTransform(btn.fn)}
                className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-strong)] hover:text-[var(--color-accent)]"
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[var(--color-border-default)] pt-4">
          <button
            type="button"
            onClick={() => setInputText(outputText)}
            className="rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)]"
          >
            Transfer Back
          </button>
          <button
            type="button"
            onClick={downloadTxt}
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)]"
          >
            <Download className="h-4 w-4" /> Save .TXT
          </button>
          <button
            type="button"
            onClick={() => {
              if (!outputText) { setNotice("Nothing to print — output is empty."); return; }
              const win = window.open("", "_blank", "noopener,noreferrer");
              if (!win) { setNotice("Print window was blocked — allow popups, or copy the text instead."); return; }
              const esc = outputText.replace(/&/g, "&amp;").replace(/</g, "&lt;");
              win.document.write(`<html><head><title>Converted Text</title></head><body><pre style="font-family:sans-serif;white-space:pre-wrap;font-size:14pt">${esc}</pre></body></html>`);
              win.document.close();
              win.focus();
              win.print();
            }}
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)]"
          >
            <Printer className="h-4 w-4" /> Print
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-[var(--color-on-accent)] shadow-[var(--shadow-2)] hover:bg-[var(--color-accent-hover)]"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied Result!" : "Copy Result"}
          </button>
        </div>
      </div>
    </div>
  );
}
