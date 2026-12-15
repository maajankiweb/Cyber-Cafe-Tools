"use client";

import { useEffect, useState } from "react";
import { Copy, Download, RotateCcw } from "lucide-react";
import { downloadBlob } from "@/lib/pdfjs";

export type TypingToolMode =
  | "hindi-typing-tool"
  | "hindi-english-translator"
  | "case-converter"
  | "text-cleaner-sorter"
  | "typing-speed-test"
  | "text-compare-diff";

const PHONETIC_MAP: Array<[string, string]> = [
  ["ksh", "क्ष"], ["gya", "ज्ञ"], ["tra", "त्र"], ["shr", "श्र"],
  ["aa", "आ"], ["ee", "ई"], ["oo", "ऊ"], ["ai", "ऐ"], ["au", "औ"],
  ["kh", "ख"], ["gh", "घ"], ["chh", "छ"], ["ch", "च"], ["jh", "झ"],
  ["th", "थ"], ["dh", "ध"], ["ph", "फ"], ["bh", "भ"], ["sh", "श"],
  ["a", "अ"], ["i", "इ"], ["u", "उ"], ["e", "ए"], ["o", "ओ"],
  ["k", "क"], ["g", "ग"], ["j", "ज"], ["t", "त"], ["d", "द"],
  ["n", "न"], ["p", "प"], ["b", "ब"], ["m", "म"], ["y", "य"],
  ["r", "र"], ["l", "ल"], ["v", "व"], ["w", "व"], ["s", "स"], ["h", "ह"],
];

function transliteratePhonetic(input: string): string {
  let out = input;
  for (const [lat, dev] of PHONETIC_MAP) {
    out = out.split(lat).join(dev);
  }
  return out;
}

const PHRASE_DICT: Array<{ en: string; hi: string }> = [
  { en: "Applicant Name", hi: "आवेदक का नाम" },
  { en: "Father's Name", hi: "पिता का नाम" },
  { en: "Mother's Name", hi: "माता का नाम" },
  { en: "Date of Birth", hi: "जन्म तिथि" },
  { en: "Permanent Address", hi: "स्थायी पता" },
  { en: "Caste Certificate", hi: "जाति प्रमाण पत्र" },
  { en: "Income Certificate", hi: "आय प्रमाण पत्र" },
  { en: "Residence Certificate", hi: "निवास प्रमाण पत्र" },
  { en: "Character Certificate", hi: "चरित्र प्रमाण पत्र" },
  { en: "Application Form", hi: "आवेदन पत्र" },
  { en: "Identity Card", hi: "पहचान पत्र" },
  { en: "Signature of Applicant", hi: "आवेदक के हस्ताक्षर" },
  { en: "Bank Passbook", hi: "बैंक पासबुक" },
  { en: "Mobile Number", hi: "मोबाइल नंबर" },
  { en: "Verification Pending", hi: "सत्यापन लंबित" },
  { en: "Approved", hi: "स्वीकृत" },
];

const TYPING_PASSAGES = [
  "Cyber cafes and digital seva kendras play a vital role in helping citizens apply for government certificates, exam forms, PAN cards, and scholarship portals accurately and quickly.",
  "Consistent daily typing practice improves speed and accuracy for competitive examinations like SSC CHSL, CGL, CPCT, and state clerk recruitment tests.",
];

export function TypingToolsWorkspace({
  mode,
  title,
}: {
  mode: TypingToolMode;
  title: string;
}) {
  const [text, setText] = useState("Welcome to Cyber Cafe Tools. Practice typing or format text cleanly.");
  const [copied, setCopied] = useState(false);

  // Hindi Typing
  const [phoneticInput, setPhoneticInput] = useState("namaste bharat");
  const [hindiOutput, setHindiOutput] = useState("नमस्ते भरत");

  // Dictionary filter
  const [dictQuery, setDictQuery] = useState("");

  // Find & Replace
  const [findStr, setFindStr] = useState("");
  const [replaceStr, setReplaceStr] = useState("");

  // Typing Speed Test
  const [passageIdx, setPassageIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [duration, setDuration] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [running, setRunning] = useState(false);

  // Compare Diff
  const [textA, setTextA] = useState("Line 1: Cyber Cafe Tools\nLine 2: Passport Photo\nLine 3: PDF Merger");
  const [textB, setTextB] = useState("Line 1: Cyber Cafe Tools\nLine 2: Passport Photo HD\nLine 3: PDF Merger\nLine 4: QR Generator");

  useEffect(() => {
    if (!running) return;
    if (timeLeft <= 0) {
      setRunning(false);
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [running, timeLeft]);

  const copyText = (val: string) => {
    navigator.clipboard.writeText(val);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 sm:p-6 max-w-4xl mx-auto space-y-5">
      <h2 className="text-base font-bold text-[#0F172A]">{title}</h2>

      {mode === "hindi-typing-tool" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Type in English (Phonetic)</label>
              <textarea
                rows={6}
                value={phoneticInput}
                onChange={(e) => {
                  setPhoneticInput(e.target.value);
                  setHindiOutput(transliteratePhonetic(e.target.value));
                }}
                className="w-full p-3 rounded-[10px] border border-[#CBD5E1] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Hindi Output (Unicode Mangal)</label>
              <textarea
                rows={6}
                value={hindiOutput}
                onChange={(e) => setHindiOutput(e.target.value)}
                className="w-full p-3 rounded-[10px] border border-[#CBD5E1] text-sm bg-[#F8FAFC]"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["अ", "आ", "इ", "ई", "उ", "ऊ", "ए", "ऐ", "ओ", "औ", "क", "ख", "ग", "घ", "च", "ज", "त", "द", "न", "प", "ब", "म", "य", "र", "ल", "व", "स", "ह", "ा", "ि", "ी", "ु", "ू", "े", "ै", "ो", "ौ", "ं", "्", "।"].map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setHindiOutput((p) => p + ch)}
                className="w-8 h-8 rounded border border-[#CBD5E1] bg-white hover:bg-[#ECFDF5] text-sm font-bold"
              >
                {ch}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => copyText(hindiOutput)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold">
              <Copy className="w-3.5 h-3.5" /> {copied ? "Copied!" : "Copy Hindi Text"}
            </button>
            <button type="button" onClick={() => downloadBlob(new Blob([hindiOutput], { type: "text/plain;charset=utf-8" }), "hindi-text.txt")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#0F172A] text-white text-xs font-bold">
              <Download className="w-3.5 h-3.5" /> Download .TXT
            </button>
          </div>
        </div>
      )}

      {mode === "hindi-english-translator" && (
        <div className="space-y-4">
          <input
            type="text"
            value={dictQuery}
            onChange={(e) => setDictQuery(e.target.value)}
            placeholder="Search English or Hindi form terms (e.g. Caste, Father, Application)..."
            className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#CBD5E1] text-xs"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PHRASE_DICT.filter(
              (p) =>
                !dictQuery.trim() ||
                p.en.toLowerCase().includes(dictQuery.toLowerCase()) ||
                p.hi.includes(dictQuery)
            ).map((p) => (
              <div key={p.en} className="flex items-center justify-between p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0] text-xs">
                <div>
                  <div className="font-bold text-[#0F172A]">{p.en}</div>
                  <div className="text-[#047857] font-semibold mt-0.5">{p.hi}</div>
                </div>
                <button type="button" onClick={() => copyText(p.hi)} className="px-2.5 py-1 rounded bg-white border border-[#CBD5E1] font-semibold">
                  Copy
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === "case-converter" && (
        <div className="space-y-4">
          <textarea rows={7} value={text} onChange={(e) => setText(e.target.value)} className="w-full p-3.5 rounded-[12px] border border-[#CBD5E1] text-xs" />
          <div className="flex flex-wrap gap-2">
            {[
              ["UPPERCASE", () => setText(text.toUpperCase())],
              ["lowercase", () => setText(text.toLowerCase())],
              [
                "Title Case",
                () => setText(text.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())),
              ],
              [
                "Sentence case",
                () => setText(text.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase())),
              ],
              [
                "snake_case",
                () => setText(text.trim().toLowerCase().replace(/\s+/g, "_")),
              ],
            ].map(([label, fn]: any) => (
              <button key={label} type="button" onClick={fn} className="px-3.5 py-2 rounded-[10px] border border-[#CBD5E1] hover:border-[#059669] text-xs font-bold">
                {label}
              </button>
            ))}
            <button type="button" onClick={() => copyText(text)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold">
              <Copy className="w-3.5 h-3.5" /> {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>
      )}

      {mode === "text-cleaner-sorter" && (
        <div className="space-y-4">
          <textarea rows={8} value={text} onChange={(e) => setText(e.target.value)} className="w-full p-3.5 rounded-[12px] border border-[#CBD5E1] text-xs" />
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setText(text.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim())} className="px-3 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs font-bold">Remove Extra Spaces</button>
            <button type="button" onClick={() => setText(Array.from(new Set(text.split("\n"))).join("\n"))} className="px-3 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs font-bold">Remove Duplicate Lines</button>
            <button type="button" onClick={() => setText(text.split("\n").sort((a, b) => a.localeCompare(b)).join("\n"))} className="px-3 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs font-bold">Sort A → Z</button>
            <button type="button" onClick={() => setText(text.split("\n").sort((a, b) => b.localeCompare(a)).join("\n"))} className="px-3 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs font-bold">Sort Z → A</button>
            <button type="button" onClick={() => setText(text.split("").reverse().join(""))} className="px-3 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs font-bold">Reverse Text</button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input type="text" value={findStr} onChange={(e) => setFindStr(e.target.value)} placeholder="Find..." className="px-3 py-1.5 rounded border border-[#CBD5E1] text-xs" />
            <input type="text" value={replaceStr} onChange={(e) => setReplaceStr(e.target.value)} placeholder="Replace with..." className="px-3 py-1.5 rounded border border-[#CBD5E1] text-xs" />
            <button type="button" onClick={() => findStr && setText(text.split(findStr).join(replaceStr))} className="px-4 py-1.5 rounded-[8px] bg-[#059669] text-white text-xs font-bold">Replace All</button>
          </div>
        </div>
      )}

      {mode === "typing-speed-test" && (() => {
        const target = TYPING_PASSAGES[passageIdx];
        const elapsedSec = Math.max(1, duration - timeLeft);
        const wordsTyped = typed.trim() ? typed.trim().split(/\s+/).length : 0;
        const wpm = Math.round((wordsTyped / elapsedSec) * 60);
        let correct = 0;
        for (let i = 0; i < typed.length; i++) {
          if (typed[i] === target[i]) correct++;
        }
        const acc = typed.length ? Math.round((correct / typed.length) * 100) : 100;
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                {[60, 180, 300].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => {
                      setDuration(sec);
                      setTimeLeft(sec);
                      setTyped("");
                      setRunning(false);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                      duration === sec ? "bg-[#059669] text-white border-[#059669]" : "bg-white border-[#CBD5E1]"
                    }`}
                  >
                    {sec / 60} Min
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3 text-xs font-bold">
                <span className="px-3 py-1 rounded bg-[#ECFDF5] text-[#047857]">Time: {timeLeft}s</span>
                <span className="px-3 py-1 rounded bg-[#EFF6FF] text-[#1D4ED8]">WPM: {wpm}</span>
                <span className="px-3 py-1 rounded bg-[#FFFBEB] text-[#B45309]">Accuracy: {acc}%</span>
              </div>
            </div>
            <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] text-sm leading-relaxed select-none">
              {target}
            </div>
            <textarea
              rows={5}
              disabled={timeLeft <= 0}
              value={typed}
              onChange={(e) => {
                if (!running && timeLeft > 0) setRunning(true);
                setTyped(e.target.value);
              }}
              placeholder="Start typing the passage above to begin timer..."
              className="w-full p-3.5 rounded-[12px] border border-[#CBD5E1] text-sm"
            />
            <button
              type="button"
              onClick={() => {
                setTyped("");
                setTimeLeft(duration);
                setRunning(false);
                setPassageIdx((i) => (i + 1) % TYPING_PASSAGES.length);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#0F172A] text-white text-xs font-bold"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset / Next Passage
            </button>
          </div>
        );
      })()}

      {mode === "text-compare-diff" && (() => {
        const linesA = textA.split("\n");
        const linesB = textB.split("\n");
        const maxLen = Math.max(linesA.length, linesB.length);
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <textarea rows={6} value={textA} onChange={(e) => setTextA(e.target.value)} className="p-3 rounded-[10px] border border-[#CBD5E1] text-xs font-mono" />
              <textarea rows={6} value={textB} onChange={(e) => setTextB(e.target.value)} className="p-3 rounded-[10px] border border-[#CBD5E1] text-xs font-mono" />
            </div>
            <div className="border border-[#E2E8F0] rounded-[12px] overflow-hidden text-xs font-mono">
              {Array.from({ length: maxLen }).map((_, i) => {
                const a = linesA[i] ?? "";
                const b = linesB[i] ?? "";
                const same = a === b;
                return (
                  <div key={i} className={`grid grid-cols-2 border-b border-[#F1F5F9] ${same ? "bg-white" : "bg-[#FEF2F2]"}`}>
                    <div className="p-2 border-r border-[#E2E8F0]">{a || "—"}</div>
                    <div className="p-2">{b || "—"}</div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
