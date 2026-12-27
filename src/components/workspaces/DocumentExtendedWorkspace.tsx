"use client";

import { useState } from "react";
import JSZip from "jszip";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import {
  Download,
  Upload,
  Printer,
  Copy,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
} from "lucide-react";
import { getPdfJs, downloadBlob } from "@/lib/pdfjs";

export type DocumentExtendedMode =
  | "txt-to-pdf"
  | "html-to-pdf"
  | "csv-to-pdf"
  | "rtf-to-pdf"
  | "word-to-pdf"
  | "excel-to-pdf"
  | "pdf-to-word"
  | "pdf-to-excel"
  | "online-text-editor"
  | "biodata-maker"
  | "invoice-generator"
  | "certificate-maker"
  | "letter-generator"
  | "a4-page-setup-formatter"
  | "word-character-counter";

const decodeXmlEntities = (t: string) =>
  t
    .replace(/&#x([0-9a-fA-F]+);/g, (_m, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_m, d) => String.fromCodePoint(Number(d)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");

const escapeHtml = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const safeFileBase = (t: string, fallback: string) =>
  t.trim().replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") || fallback;

// The built-in Helvetica font only covers Latin text: Devanagari / ₹ etc. cannot
// be drawn and are replaced with spaces. Callers must disclose `dropped`.
async function textLinesToPdfBlob(
  lines: string[],
  title = "Document",
  opts: { fontSize?: number; lineHeight?: number } = {}
): Promise<{ blob: Blob; dropped: number }> {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const pageW = 595.28;
  const pageH = 841.89;
  const margin = 45;
  const size = Math.min(24, Math.max(9, opts.fontSize ?? 11));
  const lineH = size * Math.min(2.5, Math.max(1, opts.lineHeight ?? 1.45));
  const maxWidth = pageW - margin * 2;
  let dropped = 0;
  const clean = (text: string) =>
    text.replace(/[^\x20-\x7E -ÿ]/g, () => {
      dropped += 1;
      return " ";
    });

  let page = pdfDoc.addPage([pageW, pageH]);
  let y = pageH - margin;
  const cleanTitle = clean(title).trim() || "Document";
  page.drawText(cleanTitle.slice(0, 90), { x: margin, y, size: 15, font: bold, color: rgb(0.06, 0.09, 0.16) });
  y -= 26;

  const wrapLine = (text: string): string[] => {
    const words = clean(text).split(" ");
    const out: string[] = [];
    let cur = "";
    const pushWord = (w: string) => {
      // Break a single word longer than the page instead of overflowing.
      while (font.widthOfTextAtSize(w, size) > maxWidth && w.length > 1) {
        let cut = w.length - 1;
        while (cut > 1 && font.widthOfTextAtSize(w.slice(0, cut), size) > maxWidth) cut -= 1;
        out.push(w.slice(0, cut));
        w = w.slice(cut);
      }
      cur = w;
    };
    for (const w of words) {
      const test = cur ? `${cur} ${w}` : w;
      if (font.widthOfTextAtSize(test, size) > maxWidth) {
        if (cur) out.push(cur);
        cur = "";
        pushWord(w);
      } else {
        cur = test;
      }
    }
    if (cur) out.push(cur);
    return out.length ? out : [""];
  };

  for (const raw of lines) {
    for (const wrapped of wrapLine(raw)) {
      if (y < margin + 20) {
        page = pdfDoc.addPage([pageW, pageH]);
        y = pageH - margin;
      }
      if (wrapped) page.drawText(wrapped, { x: margin, y, size, font, color: rgb(0.15, 0.2, 0.28) });
      y -= lineH;
    }
  }
  const bytes = await pdfDoc.save();
  return { blob: new Blob([new Uint8Array(bytes)], { type: "application/pdf" }), dropped };
}

const MODE_LIMITS: Partial<Record<DocumentExtendedMode, string>> = {
  "word-to-pdf":
    "Plain-text extraction: only the words are taken from the .docx — formatting, tables layout, images, headers/footers and Hindi (Devanagari) text are lost in the PDF. Old .doc files are not supported; save as .docx first.",
  "excel-to-pdf":
    "Plain-text extraction from the first sheet only: cell values are listed as text lines — formulas show their last saved result, dates may appear as numbers, and formatting/charts/images are lost. Hindi text is dropped in the PDF.",
  "pdf-to-word":
    "Text-only conversion: extracted text is saved as a Word-compatible .doc (HTML-based). Layout, columns, tables and images are not preserved, and scanned/image PDFs have no text to extract (no OCR).",
  "pdf-to-excel":
    "Text-only conversion: extracted text lines are saved as a .csv (opens in Excel), one text line per row. It does not rebuild the original table columns, and scanned/image PDFs have no text to extract (no OCR).",
  "html-to-pdf":
    "Markup is stripped: only the visible text is kept (styles, layout, links and images are lost), and Hindi text is dropped in the PDF.",
  "rtf-to-pdf":
    "Formatting codes are stripped: only plain text is kept, and Hindi text is dropped in the PDF.",
  "csv-to-pdf":
    "Each CSV row is printed as a text line (commas kept); it is not typeset as a table. Hindi text is dropped in the PDF.",
  "txt-to-pdf": "Plain text is typeset as-is. Hindi (Devanagari) and ₹ symbols cannot be drawn by the PDF font and are dropped.",
  "online-text-editor": "Plain-text editor (no bold/colour formatting). PDF export drops Hindi (Devanagari) text.",
  "a4-page-setup-formatter": "Font size and line spacing apply to the preview and the exported PDF. Hindi (Devanagari) text is dropped in the PDF.",
};

const MODE_ACCEPT: Partial<Record<DocumentExtendedMode, string>> = {
  "txt-to-pdf": ".txt",
  "html-to-pdf": ".html,.htm",
  "csv-to-pdf": ".csv",
  "rtf-to-pdf": ".rtf",
  "word-to-pdf": ".docx",
  "excel-to-pdf": ".xlsx",
  "pdf-to-word": ".pdf",
  "pdf-to-excel": ".pdf",
};

export function DocumentExtendedWorkspace({
  mode,
  title,
}: {
  mode: DocumentExtendedMode;
  title: string;
}) {
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [docTitle, setDocTitle] = useState("Document Title");
  const [textInput, setTextInput] = useState(
    "Welcome to Cyber Cafe Tools.\nReplace this sample text or upload a file to convert and export."
  );

  // Biodata state
  const [bio, setBio] = useState({
    name: "Rahul Sharma",
    dob: "15 Aug 1998",
    height: "5 ft 9 in",
    education: "B.Tech (Computer Science)",
    occupation: "Software Engineer",
    father: "Rajesh Sharma",
    mother: "Sunita Devi",
    address: "Patna, Bihar",
    phone: "+91 98765 43210",
  });

  // Invoice / Quotation state
  const [invType, setInvType] = useState<"TAX INVOICE" | "QUOTATION">("TAX INVOICE");
  const [invShop, setInvShop] = useState("Smart Cyber Cafe & Print Hub");
  const [invCustomer, setInvCustomer] = useState("Customer Name");
  const [gstRate, setGstRate] = useState(18);
  const [invNo, setInvNo] = useState("");
  const [invDate, setInvDate] = useState(new Date().toISOString().slice(0, 10));
  const [invGstin, setInvGstin] = useState("");
  const [invItems, setInvItems] = useState([
    { desc: "Color Laser Printout (A4)", qty: 10, price: 10 },
    { desc: "Online Form Submission & Scanning", qty: 1, price: 100 },
  ]);

  // Certificate state
  const [cert, setCert] = useState({
    org: "National Computer & Skill Institute",
    heading: "CERTIFICATE OF COMPLETION",
    recipient: "Priya Kumari",
    course: "Diploma in Computer Applications (DCA)",
    date: "15 Dec 2026",
    signer: "Director / Authorized Signatory",
  });

  // Letter Generator state
  const [letterType, setLetterType] = useState<"experience" | "joining" | "resignation" | "leave">("leave");
  const [letterName, setLetterName] = useState("Amit Kumar");
  const [letterOrg, setLetterOrg] = useState("ABC Enterprises Pvt. Ltd.");
  const [letterRole, setLetterRole] = useState("Computer Operator");
  const [letterDate, setLetterDate] = useState("2026-12-15");

  // A4 Formatter
  const [fontSize, setFontSize] = useState(14);
  const [lineHeight, setLineHeight] = useState(1.6);

  const handleFileImport = async (file: File) => {
    setError("");
    setStatus("");
    try {
      const name = file.name.toLowerCase();
      const accept = MODE_ACCEPT[mode];
      if (accept && !accept.split(",").some((ext) => name.endsWith(ext))) {
        throw new Error(
          `This tool needs a ${accept} file — “${file.name}” does not match. ` +
            (name.endsWith(".doc") ? "Old .doc files are not supported; open it in Word and Save As .docx." : "")
        );
      }
      if (mode === "word-to-pdf") {
        const zip = await JSZip.loadAsync(await file.arrayBuffer());
        const xml = await zip.file("word/document.xml")?.async("string");
        if (!xml) throw new Error("Invalid DOCX file (word/document.xml not found).");
        const paragraphs = xml
          .split(/<\/w:p>/)
          .map((para) =>
            decodeXmlEntities(
              para
                .replace(/<w:tab[^>]*\/>/g, "\t")
                .replace(/<w:br[^>]*\/>/g, "\n")
                .replace(/<[^>]+>/g, "")
            ).trim()
          )
          .filter(Boolean);
        if (!paragraphs.length) throw new Error("No text found in this DOCX (it may contain only images).");
        setTextInput(paragraphs.join("\n"));
        setDocTitle(file.name.replace(/\.docx$/i, ""));
        setStatus(`Extracted ${paragraphs.length} paragraph(s) of plain text from ${file.name}. Formatting/tables/images are not carried into the PDF — review the text below, then export.`);
        return;
      }
      if (mode === "excel-to-pdf") {
        const zip = await JSZip.loadAsync(await file.arrayBuffer());
        const sharedXml = (await zip.file("xl/sharedStrings.xml")?.async("string")) || "";
        // One shared string = one <si>, which may hold several <t> runs.
        const shared = Array.from(sharedXml.matchAll(/<si>([\s\S]*?)<\/si>/g)).map((si) =>
          decodeXmlEntities(Array.from(si[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)).map((t) => t[1]).join(""))
        );
        const sheetPath =
          Object.keys(zip.files).find((f) => /^xl\/worksheets\/sheet\d+\.xml$/.test(f)) || "xl/worksheets/sheet1.xml";
        const sheetXml = (await zip.file(sheetPath)?.async("string")) || "";
        if (!sheetXml) throw new Error("Invalid XLSX file (no worksheet found).");
        const colIndex = (ref: string) => {
          const letters = ref.replace(/[^A-Z]/g, "");
          let n = 0;
          for (const ch of letters) n = n * 26 + (ch.charCodeAt(0) - 64);
          return n - 1;
        };
        const rows = Array.from(sheetXml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)).map((r) => {
          const cells: string[] = [];
          for (const c of r[1].matchAll(/<c([^>]*)>([\s\S]*?)<\/c>/g)) {
            const ref = /r="([A-Z]+\d+)"/.exec(c[1])?.[1] || "";
            const idx = ref ? colIndex(ref) : cells.length;
            const inline = /<is>([\s\S]*?)<\/is>/.exec(c[2]);
            const vMatch = /<v>([^<]*)<\/v>/.exec(c[2]);
            let val = "";
            if (inline) {
              val = decodeXmlEntities(Array.from(inline[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)).map((t) => t[1]).join(""));
            } else if (vMatch) {
              val = c[1].includes('t="s"')
                ? shared[Number(vMatch[1])] ?? ""
                : c[1].includes('t="b"')
                ? vMatch[1] === "1" ? "TRUE" : "FALSE"
                : decodeXmlEntities(vMatch[1]);
            }
            while (cells.length < idx) cells.push("");
            cells[idx] = val;
          }
          return cells.join(" | ");
        }).filter((row) => row.replace(/[| ]/g, ""));
        if (!rows.length) throw new Error("No cell values found in the first sheet of this XLSX.");
        setTextInput(rows.join("\n"));
        setDocTitle(file.name.replace(/\.xlsx$/i, ""));
        setStatus(`Loaded ${rows.length} row(s) from the first sheet of ${file.name} as plain text. Formatting/charts are not carried into the PDF — review below, then export.`);
        return;
      }
      if (mode === "pdf-to-word" || mode === "pdf-to-excel") {
        const pdfjs = await getPdfJs();
        const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
        const pageTexts: string[] = [];
        for (let i = 1; i <= doc.numPages; i++) {
          const page = await doc.getPage(i);
          const content = await page.getTextContent();
          // Group text fragments into lines by their y position.
          const lines = new Map<number, Array<{ x: number; str: string }>>();
          for (const it of content.items as any[]) {
            if (!("str" in it) || !it.str) continue;
            const y = Math.round(it.transform[5]);
            const key = [...lines.keys()].find((k) => Math.abs(k - y) <= 2) ?? y;
            if (!lines.has(key)) lines.set(key, []);
            lines.get(key)!.push({ x: it.transform[4], str: it.str });
          }
          const sorted = [...lines.entries()]
            .sort((a, b) => b[0] - a[0])
            .map(([, frags]) => frags.sort((a, b) => a.x - b.x).map((f) => f.str).join(" ").replace(/\s+/g, " ").trim())
            .filter(Boolean);
          pageTexts.push(sorted.join("\n"));
        }
        const out = pageTexts.join("\n").trim();
        if (!out) {
          throw new Error("No extractable text in this PDF — it is likely a scanned/image PDF, and this tool does not do OCR.");
        }
        setTextInput(
          mode === "pdf-to-excel"
            ? out.split("\n").map((line) => `"${line.replace(/"/g, '""')}"`).join("\n")
            : out
        );
        setDocTitle(file.name.replace(/\.pdf$/i, ""));
        setStatus(
          mode === "pdf-to-excel"
            ? `Extracted text lines from ${doc.numPages} page(s). Download saves a .csv (one text line per row, original table columns are not rebuilt).`
            : `Extracted text from ${doc.numPages} page(s). Download saves a text-based .doc (layout/tables/images are not preserved).`
        );
        return;
      }
      const raw = await file.text();
      let cleaned = raw;
      if (mode === "rtf-to-pdf") {
        cleaned = raw
          .replace(/\{\\fonttbl[\s\S]*?\}\}/g, "")
          .replace(/\{\\colortbl[^}]*\}/g, "")
          .replace(/\{\\\*[^}]*\}/g, "")
          .replace(/\\par[d]?\b/g, "\n")
          .replace(/\\line\b/g, "\n")
          .replace(/\\tab\b/g, "\t")
          .replace(/\\'([0-9a-fA-F]{2})/g, (_m, h) => String.fromCharCode(parseInt(h, 16)))
          .replace(/\\u(-?\d+)\??/g, (_m, n) => String.fromCodePoint(Number(n) < 0 ? Number(n) + 65536 : Number(n)))
          .replace(/\\[a-zA-Z]+-?\d*\s?/g, "")
          .replace(/[{}]/g, "")
          .replace(/\n{3,}/g, "\n\n")
          .trim();
      } else if (mode === "html-to-pdf") {
        const parsed = new DOMParser().parseFromString(raw, "text/html");
        parsed.querySelectorAll("script,style,noscript").forEach((el) => el.remove());
        parsed.querySelectorAll("br").forEach((el) => el.replaceWith("\n"));
        parsed.querySelectorAll("p,div,li,tr,h1,h2,h3,h4,h5,h6").forEach((el) => el.append("\n"));
        cleaned = (parsed.body?.textContent || "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
      }
      if (!cleaned.trim()) throw new Error(`No readable text found in ${file.name}.`);
      setTextInput(cleaned);
      setDocTitle(file.name.replace(/\.[^.]+$/, ""));
      setStatus(`Loaded ${file.name} as plain text — review below, then export.`);
    } catch (e: any) {
      setError(e?.message || "Failed to read file.");
    }
  };

  const handleExportPdf = async () => {
    if (!textInput.trim()) {
      setError("Nothing to export — type or upload some text first.");
      return;
    }
    try {
      setError("");
      const { blob, dropped } = await textLinesToPdfBlob(textInput.split("\n"), docTitle, {
        fontSize: mode === "a4-page-setup-formatter" ? fontSize : undefined,
        lineHeight: mode === "a4-page-setup-formatter" ? lineHeight : undefined,
      });
      downloadBlob(blob, `${safeFileBase(docTitle, "document")}.pdf`);
      setStatus(
        dropped > 0
          ? `PDF downloaded, but ${dropped} non-Latin character(s) (e.g. Hindi/₹) could not be drawn by the PDF font and were dropped.`
          : "PDF exported and downloaded!"
      );
    } catch {
      setError("Failed to generate PDF.");
    }
  };

  const handleExportWord = () => {
    if (!textInput.trim()) {
      setError("Nothing to export — upload a PDF or type some text first.");
      return;
    }
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${escapeHtml(docTitle)}</title></head><body><h1>${escapeHtml(docTitle)}</h1><pre style="font-family:Calibri,sans-serif;white-space:pre-wrap;">${escapeHtml(textInput)}</pre></body></html>`;
    downloadBlob(new Blob([html], { type: "application/msword" }), `${safeFileBase(docTitle, "document")}.doc`);
    setStatus("Downloaded text-based Word (.doc) file — layout, tables and images from the PDF are not preserved.");
  };

  const handleExportExcelCsv = () => {
    if (!textInput.trim()) {
      setError("Nothing to export — upload a PDF or type some text first.");
      return;
    }
    downloadBlob(new Blob(["\ufeff" + textInput], { type: "text/csv;charset=utf-8" }), `${safeFileBase(docTitle, "spreadsheet")}.csv`);
    setStatus("Downloaded .csv file (opens in Excel) — one extracted text line per row; original table columns are not rebuilt.");
  };

  const getLetterBody = () => {
    if (letterType === "leave") {
      return `Date: ${letterDate}\n\nTo,\nThe Manager / HR,\n${letterOrg}\n\nSubject: Application for Leave\n\nRespected Sir/Madam,\n\nI, ${letterName} (${letterRole}), respectfully request leave from work due to personal/family commitments. Kindly grant me leave and oblige.\n\nThanking you,\nYours sincerely,\n${letterName}`;
    }
    if (letterType === "resignation") {
      return `Date: ${letterDate}\n\nTo,\nThe HR Manager,\n${letterOrg}\n\nSubject: Resignation Letter\n\nDear Sir/Madam,\n\nPlease accept this letter as formal notification that I am resigning from my position as ${letterRole} at ${letterOrg}. I am grateful for the opportunities and support provided during my tenure.\n\nSincerely,\n${letterName}`;
    }
    if (letterType === "joining") {
      return `Date: ${letterDate}\n\nTo,\nThe HR Department,\n${letterOrg}\n\nSubject: Joining Report for the post of ${letterRole}\n\nDear Sir/Madam,\n\nWith reference to my appointment letter, I am pleased to report my joining as ${letterRole} at ${letterOrg} effective from ${letterDate}. I assure you of my best efforts.\n\nYours faithfully,\n${letterName}`;
    }
    return `Date: ${letterDate}\n\nTO WHOMSOEVER IT MAY CONCERN\n\nThis is to certify that ${letterName} worked with ${letterOrg} as a ${letterRole}. During their tenure, their conduct and performance were found to be sincere and satisfactory.\n\nWe wish them all the best in their future endeavors.\n\nFor ${letterOrg},\nAuthorized Signatory`;
  };

  // Word & Character Counter stats
  const words = textInput.trim() ? textInput.trim().split(/\s+/).length : 0;
  const chars = textInput.length;
  const charsNoSpace = textInput.replace(/\s/g, "").length;
  const sentences = textInput.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  const paragraphs = textInput.split(/\n+/).filter((p) => p.trim().length > 0).length;

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 no-print">
        <h2 className="text-base font-bold text-[#0F172A]">{title}</h2>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs font-bold hover:bg-[#F8FAFC]"
        >
          <Printer className="w-3.5 h-3.5" /> Print A4
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-[10px] bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#DC2626] no-print">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {status && (
        <div className="flex items-center gap-2 p-3 rounded-[10px] bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#047857] no-print">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{status}</span>
        </div>
      )}

      {MODE_LIMITS[mode] && (
        <p className="p-3 rounded-[10px] bg-[#FFFBEB] border border-[#FDE68A] text-xs text-[#92400E] no-print">
          <strong>Please note:</strong> {MODE_LIMITS[mode]}
        </p>
      )}

      {/* CONVERTERS, EDITORS, COUNTER & FORMATTER */}
      {(mode === "txt-to-pdf" ||
        mode === "html-to-pdf" ||
        mode === "csv-to-pdf" ||
        mode === "rtf-to-pdf" ||
        mode === "word-to-pdf" ||
        mode === "excel-to-pdf" ||
        mode === "pdf-to-word" ||
        mode === "pdf-to-excel" ||
        mode === "online-text-editor" ||
        mode === "a4-page-setup-formatter" ||
        mode === "word-character-counter") && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 no-print">
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] border border-[#CBD5E1] bg-[#F8FAFC] text-xs font-bold cursor-pointer hover:border-[#059669]">
              <Upload className="w-4 h-4 text-[#059669]" /> Upload File
              <input
                type="file"
                accept={MODE_ACCEPT[mode] || ".txt,.html,.htm,.csv,.rtf,.docx,.xlsx,.pdf"}
                className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) handleFileImport(f); }}
              />
            </label>
            <input
              type="text"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              placeholder="Document Title"
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs font-semibold flex-1 min-w-[180px]"
            />
            {mode === "a4-page-setup-formatter" && (
              <>
                <label className="text-xs font-semibold flex items-center gap-1.5">
                  Font:
                  <input
                    type="number"
                    min={10}
                    max={24}
                    value={fontSize}
                    onChange={(e) => setFontSize(Math.min(24, Math.max(10, Number(e.target.value) || 14)))}
                    className="w-16 px-2 py-1.5 rounded border border-[#CBD5E1] text-xs"
                  />
                </label>
                <label className="text-xs font-semibold flex items-center gap-1.5">
                  Spacing:
                  <input
                    type="number"
                    step={0.1}
                    min={1}
                    max={2.5}
                    value={lineHeight}
                    onChange={(e) => setLineHeight(Math.min(2.5, Math.max(1, Number(e.target.value) || 1.6)))}
                    className="w-16 px-2 py-1.5 rounded border border-[#CBD5E1] text-xs"
                  />
                </label>
              </>
            )}
          </div>

          {mode === "word-character-counter" && (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                ["Words", words],
                ["Characters", chars],
                ["No Spaces", charsNoSpace],
                ["Sentences", sentences],
                ["Paragraphs", paragraphs],
              ].map(([lbl, val]) => (
                <div key={String(lbl)} className="p-3 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0] text-center">
                  <div className="text-xl font-extrabold text-[#047857]">{val}</div>
                  <div className="text-[11px] font-semibold text-[#059669]">{lbl}</div>
                </div>
              ))}
            </div>
          )}

          <textarea
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            rows={13}
            style={{ fontSize: `${fontSize}px`, lineHeight }}
            className="w-full p-4 rounded-[12px] border border-[#CBD5E1] bg-white text-[#0F172A] focus:border-[#059669] outline-none"
          />

          <div className="flex flex-wrap gap-2.5 no-print">
            {mode === "pdf-to-word" ? (
              <button
                type="button"
                onClick={handleExportWord}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
              >
                <Download className="w-4 h-4" /> Download Word (.DOC)
              </button>
            ) : mode === "pdf-to-excel" ? (
              <button
                type="button"
                onClick={handleExportExcelCsv}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
              >
                <Download className="w-4 h-4" /> Download Excel (.CSV)
              </button>
            ) : (
              <button
                type="button"
                onClick={handleExportPdf}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
              >
                <Download className="w-4 h-4" /> Export as PDF
              </button>
            )}
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(textInput);
                  setStatus("Copied text to clipboard!");
                } catch {
                  setError("Copy failed — select the text and press Ctrl+C.");
                }
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#0F172A] text-white text-xs font-bold"
            >
              <Copy className="w-4 h-4" /> Copy Text
            </button>
          </div>
        </div>
      )}

      {/* BIODATA MAKER */}
      {mode === "biodata-maker" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 no-print">
            {Object.entries(bio).map(([k, v]) => (
              <div key={k}>
                <label className="block text-xs font-semibold capitalize mb-1">{k}</label>
                <input
                  type="text"
                  value={v}
                  onChange={(e) => setBio({ ...bio, [k]: e.target.value })}
                  className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
                />
              </div>
            ))}
          </div>
          <div className="border-2 border-[#0F172A] rounded-[12px] p-6 bg-white space-y-3">
            <h3 className="text-center text-lg font-extrabold tracking-wide border-b-2 border-[#059669] pb-2">
              BIODATA
            </h3>
            <div className="space-y-2 text-xs">
              {Object.entries(bio).map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 border-b border-[#F1F5F9] py-1">
                  <span className="font-bold capitalize text-[#475569]">{k}:</span>
                  <span className="col-span-2 font-semibold text-[#0F172A]">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* INVOICE & QUOTATION GENERATOR */}
      {mode === "invoice-generator" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 no-print">
            <select
              value={invType}
              onChange={(e) => setInvType(e.target.value as any)}
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs font-bold"
            >
              <option value="TAX INVOICE">Tax Invoice</option>
              <option value="QUOTATION">Quotation / Estimate</option>
            </select>
            <input
              type="text"
              value={invShop}
              onChange={(e) => setInvShop(e.target.value)}
              placeholder="Shop / Business Name"
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
            <input
              type="text"
              value={invCustomer}
              onChange={(e) => setInvCustomer(e.target.value)}
              placeholder="Customer Name"
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
            <input
              type="number"
              min={0}
              max={100}
              value={gstRate}
              onChange={(e) => setGstRate(Math.min(100, Math.max(0, Number(e.target.value) || 0)))}
              placeholder="GST %"
              aria-label="GST percent"
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 no-print">
            <input type="text" value={invNo} onChange={(e) => setInvNo(e.target.value)} placeholder="Invoice No. (optional)" className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
            <input type="date" value={invDate} onChange={(e) => setInvDate(e.target.value)} aria-label="Invoice date" className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
            <input type="text" value={invGstin} onChange={(e) => setInvGstin(e.target.value.toUpperCase())} placeholder="GSTIN (optional)" className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
          </div>
          <p className="text-xs text-[#64748B] no-print">
            GST is added on top of the subtotal (enter prices excluding GST). For a valid tax invoice,
            fill the invoice number, date and GSTIN, and check the GST rate/split (CGST+SGST vs IGST)
            for your place of supply.
          </p>
          <div className="space-y-2 no-print">
            {invItems.map((it, idx) => (
              <div key={idx} className="flex flex-wrap gap-2 items-center">
                <input
                  type="text"
                  value={it.desc}
                  onChange={(e) =>
                    setInvItems((p) => p.map((x, i) => (i === idx ? { ...x, desc: e.target.value } : x)))
                  }
                  className="flex-1 min-w-[180px] px-3 py-1.5 rounded border border-[#CBD5E1] text-xs"
                />
                <input
                  type="number"
                  min={0}
                  value={it.qty}
                  onChange={(e) =>
                    setInvItems((p) => p.map((x, i) => (i === idx ? { ...x, qty: Number(e.target.value) } : x)))
                  }
                  className="w-20 px-2.5 py-1.5 rounded border border-[#CBD5E1] text-xs"
                />
                <input
                  type="number"
                  min={0}
                  value={it.price}
                  onChange={(e) =>
                    setInvItems((p) => p.map((x, i) => (i === idx ? { ...x, price: Number(e.target.value) } : x)))
                  }
                  className="w-24 px-2.5 py-1.5 rounded border border-[#CBD5E1] text-xs"
                />
                <button
                  type="button"
                  onClick={() => setInvItems((p) => p.filter((_, i) => i !== idx))}
                  className="p-1.5 text-[#DC2626]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => setInvItems((p) => [...p, { desc: "New Service", qty: 1, price: 50 }])}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#059669]"
            >
              <Plus className="w-3.5 h-3.5" /> Add Item
            </button>
          </div>
          <div className="border border-[#E2E8F0] rounded-[12px] p-6 bg-white space-y-4">
            <div className="flex justify-between items-start border-b pb-3">
              <div>
                <h3 className="text-lg font-extrabold text-[#0F172A]">{invShop}</h3>
                {invGstin.trim() && <p className="text-xs text-[#64748B]">GSTIN: {invGstin.trim()}</p>}
                <p className="text-xs text-[#64748B]">Bill To: {invCustomer}</p>
                <p className="text-xs text-[#64748B]">
                  {invNo.trim() ? `Invoice No: ${invNo.trim()} • ` : ""}Date: {invDate}
                </p>
              </div>
              <span className="px-3 py-1 rounded bg-[#ECFDF5] text-[#047857] text-xs font-extrabold">{invType}</span>
            </div>
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b text-left text-[#64748B]">
                  <th className="py-1.5">Description</th>
                  <th className="py-1.5 text-right">Qty</th>
                  <th className="py-1.5 text-right">Rate</th>
                  <th className="py-1.5 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {invItems.map((it, i) => {
                  const qty = Number.isFinite(it.qty) && it.qty > 0 ? it.qty : 0;
                  const price = Number.isFinite(it.price) && it.price > 0 ? it.price : 0;
                  return (
                    <tr key={i} className="border-b border-[#F1F5F9]">
                      <td className="py-2 font-medium">{it.desc}</td>
                      <td className="py-2 text-right">{qty}</td>
                      <td className="py-2 text-right">₹{price.toFixed(2)}</td>
                      <td className="py-2 text-right font-bold">₹{(qty * price).toFixed(2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {(() => {
              const sub = invItems.reduce((s, x) => s + (x.qty > 0 ? x.qty : 0) * (x.price > 0 ? x.price : 0), 0);
              const tax = (sub * gstRate) / 100;
              return (
                <div className="text-right text-xs space-y-1">
                  <div>Subtotal: ₹{sub.toFixed(2)}</div>
                  <div>GST ({gstRate}%): ₹{tax.toFixed(2)}</div>
                  <div className="text-base font-extrabold text-[#047857]">Grand Total: ₹{(sub + tax).toFixed(2)}</div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* CERTIFICATE MAKER */}
      {mode === "certificate-maker" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 no-print">
            {Object.entries(cert).map(([k, v]) => (
              <div key={k}>
                <label className="block text-xs font-semibold capitalize mb-1">{k}</label>
                <input
                  type="text"
                  value={v}
                  onChange={(e) => setCert({ ...cert, [k]: e.target.value })}
                  className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
                />
              </div>
            ))}
          </div>
          <div className="border-8 border-double border-[#047857] rounded-[12px] p-8 bg-[#FFFBEB]/40 text-center space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[#059669]">{cert.org}</div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-wide">{cert.heading}</h3>
            <p className="text-xs text-[#64748B]">This is proudly presented to</p>
            <div className="text-2xl font-bold text-[#047857] underline decoration-[#10B981] underline-offset-4">
              {cert.recipient}
            </div>
            <p className="text-xs text-[#334155] max-w-md mx-auto">
              for successfully completing <strong>{cert.course}</strong>.
            </p>
            <div className="pt-6 flex justify-between items-end max-w-md mx-auto text-xs font-semibold">
              <div>Date: {cert.date}</div>
              <div className="border-t border-[#0F172A] pt-1 px-4">{cert.signer}</div>
            </div>
          </div>
        </div>
      )}

      {/* LETTER GENERATOR */}
      {mode === "letter-generator" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 no-print">
            <select
              value={letterType}
              onChange={(e) => setLetterType(e.target.value as any)}
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs font-bold"
            >
              <option value="leave">Leave Application</option>
              <option value="resignation">Resignation Letter</option>
              <option value="joining">Joining Letter</option>
              <option value="experience">Experience Letter</option>
            </select>
            <input
              type="text"
              value={letterName}
              onChange={(e) => setLetterName(e.target.value)}
              placeholder="Employee / Applicant Name"
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
            <input
              type="text"
              value={letterOrg}
              onChange={(e) => setLetterOrg(e.target.value)}
              placeholder="Organization"
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
            <input
              type="date"
              value={letterDate}
              onChange={(e) => setLetterDate(e.target.value)}
              aria-label="Letter date"
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
            <input
              type="text"
              value={letterRole}
              onChange={(e) => setLetterRole(e.target.value)}
              placeholder="Designation / Role"
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
          </div>
          <pre className="whitespace-pre-wrap p-5 rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] text-xs leading-relaxed font-sans">
            {getLetterBody()}
          </pre>
          <button
            type="button"
            onClick={async () => {
              try {
                const { blob, dropped } = await textLinesToPdfBlob(getLetterBody().split("\n"), `${letterType.toUpperCase()} LETTER`);
                downloadBlob(blob, `${letterType}-letter.pdf`);
                setStatus(dropped > 0 ? `Letter PDF downloaded, but ${dropped} non-Latin character(s) (e.g. Hindi) were dropped by the PDF font.` : "Letter PDF downloaded.");
              } catch {
                setError("Failed to generate the letter PDF.");
              }
            }}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold no-print"
          >
            <Download className="w-4 h-4" /> Download Letter PDF
          </button>
        </div>
      )}
    </div>
  );
}
