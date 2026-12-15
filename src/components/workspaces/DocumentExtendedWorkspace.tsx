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

async function textLinesToPdfBlob(lines: string[], title = "Document"): Promise<Blob> {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const pageW = 595.28;
  const pageH = 841.89;
  const margin = 45;
  const lineH = 16;
  const maxWidth = pageW - margin * 2;

  let page = pdfDoc.addPage([pageW, pageH]);
  let y = pageH - margin;
  page.drawText(title, { x: margin, y, size: 15, font: bold, color: rgb(0.06, 0.09, 0.16) });
  y -= 26;

  const wrapLine = (text: string): string[] => {
    const clean = text.replace(/[^\x20-\x7E\u00A0-\u00FF]/g, " ");
    const words = clean.split(" ");
    const out: string[] = [];
    let cur = "";
    for (const w of words) {
      const test = cur ? `${cur} ${w}` : w;
      if (font.widthOfTextAtSize(test, 11) > maxWidth) {
        if (cur) out.push(cur);
        cur = w;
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
      page.drawText(wrapped, { x: margin, y, size: 11, font, color: rgb(0.15, 0.2, 0.28) });
      y -= lineH;
    }
  }
  const bytes = await pdfDoc.save();
  return new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
}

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
      if (mode === "word-to-pdf" && name.endsWith(".docx")) {
        const zip = await JSZip.loadAsync(await file.arrayBuffer());
        const xml = await zip.file("word/document.xml")?.async("string");
        if (!xml) throw new Error("Invalid DOCX file.");
        const paragraphs = xml
          .split(/<\/w:p>/)
          .map((p) => p.replace(/<[^>]+>/g, "").trim())
          .filter(Boolean);
        setTextInput(paragraphs.join("\n"));
        setDocTitle(file.name.replace(/\.docx$/i, ""));
        setStatus(`Extracted ${paragraphs.length} paragraphs from ${file.name}.`);
        return;
      }
      if (mode === "excel-to-pdf" && name.endsWith(".xlsx")) {
        const zip = await JSZip.loadAsync(await file.arrayBuffer());
        const sharedXml = (await zip.file("xl/sharedStrings.xml")?.async("string")) || "";
        const shared = Array.from(sharedXml.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)).map((m) => m[1]);
        const sheetXml = (await zip.file("xl/worksheets/sheet1.xml")?.async("string")) || "";
        const rows = Array.from(sheetXml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)).map((r) => {
          const cells = Array.from(r[1].matchAll(/<c([^>]*)>([\s\S]*?)<\/c>/g)).map((c) => {
            const isShared = c[1].includes('t="s"');
            const vMatch = c[2].match(/<v>([^<]*)<\/v>/);
            const val = vMatch ? vMatch[1] : "";
            return isShared ? shared[Number(val)] ?? val : val;
          });
          return cells.join(" | ");
        });
        setTextInput(rows.join("\n"));
        setDocTitle(file.name.replace(/\.xlsx$/i, ""));
        setStatus(`Loaded ${rows.length} rows from ${file.name}.`);
        return;
      }
      if ((mode === "pdf-to-word" || mode === "pdf-to-excel") && name.endsWith(".pdf")) {
        const pdfjs = await getPdfJs();
        const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
        let out = "";
        for (let i = 1; i <= doc.numPages; i++) {
          const page = await doc.getPage(i);
          const content = await page.getTextContent();
          const line = content.items.map((it: any) => ("str" in it ? it.str : "")).join(mode === "pdf-to-excel" ? "," : " ");
          out += line + "\n";
        }
        setTextInput(out.trim());
        setDocTitle(file.name.replace(/\.pdf$/i, ""));
        setStatus(`Extracted ${doc.numPages} page(s) from ${file.name}.`);
        return;
      }
      const raw = await file.text();
      const cleaned =
        mode === "rtf-to-pdf"
          ? raw.replace(/\{\\[^{}]*\}|\\[a-z]+\d*\s?|[{}]/gi, "").trim()
          : mode === "html-to-pdf"
          ? raw.replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
          : raw;
      setTextInput(cleaned);
      setDocTitle(file.name.replace(/\.[^.]+$/, ""));
      setStatus(`Loaded ${file.name} successfully.`);
    } catch (e: any) {
      setError(e?.message || "Failed to read file.");
    }
  };

  const handleExportPdf = async () => {
    try {
      const blob = await textLinesToPdfBlob(textInput.split("\n"), docTitle);
      downloadBlob(blob, `${docTitle.toLowerCase().replace(/\s+/g, "-") || "document"}.pdf`);
      setStatus("PDF exported and downloaded!");
    } catch {
      setError("Failed to generate PDF.");
    }
  };

  const handleExportWord = () => {
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${docTitle}</title></head><body><h1>${docTitle}</h1><pre style="font-family:Calibri,sans-serif;white-space:pre-wrap;">${textInput}</pre></body></html>`;
    downloadBlob(new Blob([html], { type: "application/msword" }), `${docTitle || "document"}.doc`);
    setStatus("Downloaded Word (.doc) file!");
  };

  const handleExportExcelCsv = () => {
    downloadBlob(new Blob([textInput], { type: "text/csv;charset=utf-8" }), `${docTitle || "spreadsheet"}.csv`);
    setStatus("Downloaded Excel-compatible (.csv) file!");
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
                accept=".txt,.html,.htm,.csv,.rtf,.docx,.xlsx,.pdf"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFileImport(e.target.files[0])}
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
                    onChange={(e) => setFontSize(Number(e.target.value))}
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
                    onChange={(e) => setLineHeight(Number(e.target.value))}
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
              onClick={() => {
                navigator.clipboard.writeText(textInput);
                setStatus("Copied text to clipboard!");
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
              value={gstRate}
              onChange={(e) => setGstRate(Number(e.target.value))}
              placeholder="GST %"
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
          </div>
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
                  value={it.qty}
                  onChange={(e) =>
                    setInvItems((p) => p.map((x, i) => (i === idx ? { ...x, qty: Number(e.target.value) } : x)))
                  }
                  className="w-20 px-2.5 py-1.5 rounded border border-[#CBD5E1] text-xs"
                />
                <input
                  type="number"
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
                <p className="text-xs text-[#64748B]">Bill To: {invCustomer}</p>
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
                {invItems.map((it, i) => (
                  <tr key={i} className="border-b border-[#F1F5F9]">
                    <td className="py-2 font-medium">{it.desc}</td>
                    <td className="py-2 text-right">{it.qty}</td>
                    <td className="py-2 text-right">₹{it.price}</td>
                    <td className="py-2 text-right font-bold">₹{(it.qty * it.price).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {(() => {
              const sub = invItems.reduce((s, x) => s + x.qty * x.price, 0);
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
              const blob = await textLinesToPdfBlob(getLetterBody().split("\n"), `${letterType.toUpperCase()} LETTER`);
              downloadBlob(blob, `${letterType}-letter.pdf`);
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
