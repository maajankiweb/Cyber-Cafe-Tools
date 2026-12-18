"use client";

import React, { useState } from "react";
import {
  FileText,
  Copy,
  Download,
  Printer,
  RotateCcw,
  Maximize2,
  Minimize2,
  Check,
} from "lucide-react";
import { jsPDF } from "jspdf";

type LetterPreset = "govt" | "corp" | "operator" | "teaching";
type FontStyle = "Times New Roman, serif" | "Georgia, serif" | "Arial, sans-serif";

const PRESETS: Record<
  LetterPreset,
  {
    label: string;
    recipient: string;
    subject: string;
    salutation: string;
    body: string;
  }
> = {
  govt: {
    label: "Government / PSU",
    recipient: "The Recruitment Officer,\nDepartment of Personnel & Training,\nPatna, Bihar - 800001",
    subject: "Application for the post of Data Entry Operator / Office Assistant.",
    salutation: "Respected Sir/Madam,",
    body: "With reference to your recent recruitment notification, I wish to submit my candidature for the post of Data Entry Operator.\n\nI have completed my graduation and hold a valid Diploma in Computer Applications (DCA) with 45 WPM English and 35 WPM Hindi typing speed. I assure you of my sincere dedication and timely execution of all official duties.\n\nKindly consider my application favorably. My updated biodata and self-attested testimonials are enclosed herewith.",
  },
  corp: {
    label: "Corporate Executive",
    recipient: "The HR Manager,\nTechCorp Solutions Pvt. Ltd.,\nBengaluru - 560001",
    subject: "Application for the position of Accounts & Operations Executive.",
    salutation: "Dear Hiring Manager,",
    body: "I am writing to express my keen interest in the Accounts & Operations Executive role at your esteemed organization.\n\nWith hands-on experience in GST filing, Tally Prime, MS Excel reporting, and client coordination, I am confident in my ability to add immediate value to your operations team.\n\nI would welcome the opportunity to discuss my qualifications in an interview. Thank you for your time and consideration.",
  },
  operator: {
    label: "Typist / Operator",
    recipient: "The Center Head,\nDistrict e-Governance & CSC Center,\nPatna, Bihar - 800001",
    subject: "Application for the post of Senior Computer / CSC Operator.",
    salutation: "Respected Sir,",
    body: "I hereby apply for the position of Senior Computer Operator at your center. I am well-versed in online government portal filings (RTPS, EPDS, Passport, PAN, Aadhaar), Photoshop/ID printing, and Hindi-English typing.\n\nI have 2+ years of practical counter experience handling customer documentation accurately and politely.\n\nI request you to grant me an opportunity to prove my skills.",
  },
  teaching: {
    label: "Teaching / Faculty",
    recipient: "The Principal,\nSt. Xavier's Public School,\nPatna, Bihar - 800001",
    subject: "Application for the post of TGT / Computer Science Teacher.",
    salutation: "Respected Madam/Sir,",
    body: "I wish to apply for the post of TGT / Computer Science Faculty in your reputed institution.\n\nI hold a Bachelor's degree in Education (B.Ed.) along with M.Sc. (IT) and have 3 years of classroom teaching experience. I am passionate about mentoring students with clear conceptual guidance.\n\nPlease find my enclosed CV and academic certificates for your kind perusal.",
  },
};

const ENCLOSURES_LIST = [
  "Updated Resume / Biodata",
  "10th & 12th Marksheets",
  "Graduation Certificate",
  "Aadhaar Card Copy",
  "Passport Size Photographs (2)",
  "Experience / Typing Certificate",
  "Caste / Residence Certificate",
];

export function JobApplicationWorkspace() {
  const [preset, setPreset] = useState<LetterPreset>("govt");
  const [dateStr, setDateStr] = useState(new Date().toISOString().slice(0, 10));
  const [recipient, setRecipient] = useState(PRESETS.govt.recipient);
  const [subject, setSubject] = useState(PRESETS.govt.subject);
  const [salutation, setSalutation] = useState(PRESETS.govt.salutation);
  const [body, setBody] = useState(PRESETS.govt.body);
  const [applicantName, setApplicantName] = useState("Rahul Kumar");
  const [applicantContact, setApplicantContact] = useState(
    "Kankarbagh, Patna - 800020\nMob: +91 98765 43210 • rahul.k@example.com"
  );
  const [selectedEnclosures, setSelectedEnclosures] = useState<string[]>([
    "Updated Resume / Biodata",
    "10th & 12th Marksheets",
    "Aadhaar Card Copy",
  ]);
  const [fontStyle, setFontStyle] = useState<FontStyle>("Times New Roman, serif");
  const [lineSpacing, setLineSpacing] = useState<number>(1.5);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);

  const applyPreset = (key: LetterPreset) => {
    setPreset(key);
    setRecipient(PRESETS[key].recipient);
    setSubject(PRESETS[key].subject);
    setSalutation(PRESETS[key].salutation);
    setBody(PRESETS[key].body);
  };

  const toggleEnclosure = (item: string) => {
    setSelectedEnclosures((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const wordCount = `${recipient} ${subject} ${body}`.trim() ? `${recipient} ${subject} ${body}`.trim().split(/\s+/).length : 0;

  const fullPlainText = `To,\n${recipient}\n\nDate: ${dateStr}\n\nSubject: ${subject}\n\n${salutation}\n\n${body}\n\nYours faithfully,\n${applicantName}\n${applicantContact}${
    selectedEnclosures.length > 0
      ? `\n\nEnclosures:\n${selectedEnclosures.map((e, i) => `${i + 1}. ${e}`).join("\n")}`
      : ""
  }`;

  const [copyError, setCopyError] = useState("");
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullPlainText);
      setCopyError("");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyError("Copy failed — select the preview text and press Ctrl+C.");
    }
  };

  const handleExportPdf = (printNow: boolean) => {
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const family = fontStyle.includes("Arial") ? "helvetica" : "times";
    pdf.setFontSize(11.5);
    const left = 22;
    const maxW = 166;
    const lh = lineSpacing * 4.5;
    let y = 24;
    // Page-break before writing a block so long letters never run off the page.
    const ensure = (height: number) => {
      if (y + height > 282) {
        pdf.addPage();
        y = 24;
      }
    };
    const writeLines = (text: string, bold = false) => {
      pdf.setFont(family, bold ? "bold" : "normal");
      for (const rawLine of text.split("\n")) {
        const lines = rawLine ? pdf.splitTextToSize(rawLine, maxW) : [""];
        for (const line of lines) {
          ensure(lh);
          if (line) pdf.text(line, left, y);
          y += lh;
        }
      }
    };

    writeLines("To,");
    writeLines(recipient);
    y += 4;
    writeLines(`Date: ${dateStr}`);
    y += 3;
    writeLines(`Subject: ${subject}`, true);
    y += 4;
    writeLines(salutation);
    y += 2;
    body.split("\n\n").forEach((para) => {
      writeLines(para);
      y += 3;
    });
    y += 6;
    writeLines("Yours faithfully,");
    y += 6;
    writeLines(applicantName, true);
    writeLines(applicantContact);
    if (selectedEnclosures.length > 0) {
      y += 5;
      writeLines("Enclosures:", true);
      selectedEnclosures.forEach((enc, idx) => writeLines(`${idx + 1}. ${enc}`));
    }

    if (printNow) {
      pdf.autoPrint();
      const win = window.open(pdf.output("bloburl"), "_blank", "noopener,noreferrer");
      if (!win) pdf.save(`job-application-${applicantName.trim().replace(/[^a-zA-Z0-9]+/g, "_") || "applicant"}.pdf`);
    } else {
      pdf.save(`job-application-${applicantName.trim().replace(/[^a-zA-Z0-9]+/g, "_") || "applicant"}.pdf`);
    }
  };

  return (
    <div
      className={
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col bg-[var(--color-surface-muted)] overflow-y-auto"
          : "w-full bg-[var(--color-surface-muted)]"
      }
    >
      {/* Top Studio Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="rounded-[var(--radius-md)] bg-[var(--color-surface-strong)] px-2 py-0.5 text-[11px] font-bold tracking-wide text-[var(--color-accent)] border border-[var(--color-border-accent)]">
            LETTER STUDIO
          </span>
          <span className="text-xs font-semibold text-[var(--color-text-primary)]">
            Job Application & Cover Letter Maker
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => applyPreset("govt")}
            className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs"
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            {isFullscreen ? "Exit" : "Full Screen"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Form */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] p-4 space-y-4 max-h-[760px] overflow-y-auto">
          <div>
            <span className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              Official Presets
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(PRESETS) as LetterPreset[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => applyPreset(k)}
                  className={`rounded-[var(--radius-md)] px-2.5 py-1.5 text-xs font-medium border ${
                    preset === k
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  {PRESETS[k].label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[var(--color-text-primary)]">
                Application Date
              </label>
              <button
                type="button"
                onClick={() => setDateStr(new Date().toISOString().slice(0, 10))}
                className="text-[11px] font-medium text-[var(--color-accent)] hover:underline"
              >
                Today
              </button>
            </div>
            <input
              type="date"
              value={dateStr}
              onChange={(e) => setDateStr(e.target.value)}
              className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
              Recipient Designation & Office Address
            </label>
            <textarea
              rows={3}
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
              Subject Line
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
              Body Paragraphs
            </label>
            <textarea
              rows={6}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
                Applicant Name
              </label>
              <input
                type="text"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
                Font & Spacing
              </label>
              <select
                value={fontStyle}
                onChange={(e) => setFontStyle(e.target.value as FontStyle)}
                className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2 py-1.5 text-xs"
              >
                <option value="Times New Roman, serif">Times New Roman</option>
                <option value="Georgia, serif">Georgia</option>
                <option value="Arial, sans-serif">Arial / Calibri</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
              Applicant Address & Contact
            </label>
            <textarea
              rows={2}
              value={applicantContact}
              onChange={(e) => setApplicantContact(e.target.value)}
              className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-xs"
            />
          </div>

          <div>
            <span className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              Enclosures Checklist
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {ENCLOSURES_LIST.map((item) => (
                <label key={item} className="flex items-center gap-1.5 text-xs text-[var(--color-text-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedEnclosures.includes(item)}
                    onChange={() => toggleEnclosure(item)}
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right A4 Live Preview */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-[var(--color-surface-subtle)] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-primary)]">
              <FileText className="h-4 w-4 text-[var(--color-accent)]" />
              Standard A4 Document (210 × 297 mm) • {wordCount} Words
            </span>
            <select
              value={lineSpacing}
              onChange={(e) => setLineSpacing(Number(e.target.value))}
              aria-label="Line spacing"
              className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2 py-1 text-xs"
            >
              <option value={1.3}>Compact (1.3)</option>
              <option value={1.5}>Normal (1.5)</option>
              <option value={1.7}>Relaxed (1.7)</option>
            </select>
          </div>

          <div
            style={{ fontFamily: fontStyle, lineHeight: lineSpacing }}
            className="mx-auto w-full max-w-[540px] rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] p-8 text-[13px] text-[var(--color-text-primary)] shadow-[var(--shadow-1)]"
          >
            <p className="font-semibold">To,</p>
            <p className="whitespace-pre-line">{recipient}</p>
            <p className="mt-4">Date: {dateStr}</p>
            <p className="mt-4 font-bold">Subject: {subject}</p>
            <p className="mt-4">{salutation}</p>
            <div className="mt-3 whitespace-pre-line">{body}</div>
            <p className="mt-6">Yours faithfully,</p>
            <p className="mt-5 font-bold">{applicantName}</p>
            <p className="whitespace-pre-line text-xs text-[var(--color-text-secondary)]">
              {applicantContact}
            </p>
            {selectedEnclosures.length > 0 && (
              <div className="mt-5 border-t border-[var(--color-border-default)] pt-3 text-xs">
                <p className="font-bold">Enclosures:</p>
                <ol className="list-decimal list-inside mt-1 space-y-0.5">
                  {selectedEnclosures.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-[var(--color-border-default)] pt-4">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)]"
            >
              {copied ? <Check className="h-4 w-4 text-[var(--color-accent)]" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied!" : "Copy Text"}
            </button>
            {copyError && <span role="alert" className="text-xs font-semibold text-[var(--color-error-text)]">{copyError}</span>}
            <button
              type="button"
              onClick={() => handleExportPdf(false)}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)]"
            >
              <Download className="h-4 w-4" /> Download A4 PDF
            </button>
            <button
              type="button"
              onClick={() => handleExportPdf(true)}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-[var(--color-on-accent)] shadow-[var(--shadow-2)] hover:bg-[var(--color-accent-hover)]"
            >
              <Printer className="h-4 w-4" /> Print Application (A4)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
