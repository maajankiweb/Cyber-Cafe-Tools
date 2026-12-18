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

// Syllable-aware Hinglish -> Devanagari transliteration.
// Consonant + vowel becomes consonant + matra (e.g. "ki" -> कि);
// a consonant followed by another consonant gets a halant (e.g. "namaste" -> नमस्ते);
// a word-final consonant is written without halant (e.g. "bharat" -> भरत).
// This is an approximation of spoken Hindi, not a dictionary: e.g. "hindi" -> हिन्दी.
const CONSONANTS: Array<[string, string]> = [
  ["ksh", "क्ष"], ["gy", "ज्ञ"], ["shr", "श्र"], ["tr", "त्र"],
  ["kh", "ख"], ["gh", "घ"], ["chh", "छ"], ["ch", "च"], ["jh", "झ"],
  ["th", "थ"], ["dh", "ध"], ["ph", "फ"], ["bh", "भ"], ["sh", "श"],
  ["k", "क"], ["g", "ग"], ["j", "ज"], ["t", "त"], ["d", "द"],
  ["n", "न"], ["p", "प"], ["b", "ब"], ["m", "म"], ["y", "य"],
  ["r", "र"], ["l", "ल"], ["v", "व"], ["w", "व"], ["s", "स"], ["h", "ह"],
  ["c", "च"], ["q", "क़"], ["z", "ज़"], ["f", "फ़"], ["x", "क्स"],
];
// [latin, independent vowel, matra]
const VOWELS: Array<[string, string, string]> = [
  ["aa", "आ", "ा"], ["ee", "ई", "ी"], ["ii", "ई", "ी"], ["oo", "ऊ", "ू"], ["uu", "ऊ", "ू"],
  ["ai", "ऐ", "ै"], ["au", "औ", "ौ"], ["ri", "ऋ", "ृ"],
  ["a", "अ", ""], ["i", "इ", "ि"], ["u", "उ", "ु"], ["e", "ए", "े"], ["o", "ओ", "ो"],
];

function matchAt<T extends [string, ...unknown[]]>(table: T[], input: string, pos: number): T | null {
  for (const entry of table) {
    if (input.startsWith(entry[0], pos)) return entry;
  }
  return null;
}

function transliteratePhonetic(raw: string): string {
  const input = raw.toLowerCase();
  let out = "";
  let i = 0;
  while (i < input.length) {
    const cons = matchAt(CONSONANTS, input, i);
    if (cons) {
      i += cons[0].length;
      const vowel = matchAt(VOWELS, input, i);
      if (vowel) {
        out += cons[1] + vowel[2];
        i += vowel[0].length;
      } else if (i < input.length && matchAt(CONSONANTS, input, i)) {
        out += cons[1] + "्"; // halant before next consonant
      } else {
        out += cons[1]; // word-final consonant
      }
      continue;
    }
    const vowel = matchAt(VOWELS, input, i);
    if (vowel) {
      out += vowel[1];
      i += vowel[0].length;
      continue;
    }
    out += input[i]; // spaces, digits, punctuation pass through
    i++;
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
  const [hindiOutput, setHindiOutput] = useState(() => transliteratePhonetic("namaste bharat"));

  // Dictionary filter
  const [dictQuery, setDictQuery] = useState("");

  // Find & Replace
  const [findStr, setFindStr] = useState("");
  const [replaceMsg, setReplaceMsg] = useState("");
  const [replaceStr, setReplaceStr] = useState("");

  // Typing Speed Test
  const [passageIdx, setPassageIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [duration, setDuration] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const [, setTick] = useState(0);

  // Compare Diff
  const [textA, setTextA] = useState("Line 1: Cyber Cafe Tools\nLine 2: Passport Photo\nLine 3: PDF Merger");
  const [textB, setTextB] = useState("Line 1: Cyber Cafe Tools\nLine 2: Passport Photo HD\nLine 3: PDF Merger\nLine 4: QR Generator");

  useEffect(() => {
    if (!running || startedAt === null) return;
    const id = setInterval(() => {
      const left = duration - Math.floor((Date.now() - startedAt) / 1000);
      setTimeLeft(Math.max(0, left));
      setTick((t) => t + 1);
      if (left <= 0) {
        setRunning(false);
        setFinishedAt(startedAt + duration * 1000);
      }
    }, 250);
    return () => clearInterval(id);
  }, [running, startedAt, duration]);

  const [copyError, setCopyError] = useState("");
  const copyText = async (val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopyError("");
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopyError("Copy failed — your browser blocked clipboard access. Select the text and copy manually (Ctrl+C).");
    }
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 sm:p-6 max-w-4xl mx-auto space-y-5">
      <h2 className="text-base font-bold text-[#0F172A]">{title}</h2>
      {copyError && <div className="p-3 rounded-[10px] bg-[#FEF2F2] border border-[#FECACA] text-xs font-semibold text-[#DC2626]">{copyError}</div>}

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
              <label className="block text-xs font-semibold mb-1">Hindi Output (Unicode, editable)</label>
              <textarea
                rows={6}
                value={hindiOutput}
                onChange={(e) => setHindiOutput(e.target.value)}
                className="w-full p-3 rounded-[10px] border border-[#CBD5E1] text-sm bg-[#F8FAFC]"
              />
            </div>
          </div>
          <p className="text-[11px] text-[#64748B]">Phonetic approximation: type as you speak (e.g. <em>meraa naam raam hai</em> → मेरा नाम राम है (double vowels for long sounds: aa, ee, oo)). Spellings like <em>hindi</em> may come out as हिन्दी instead of हिंदी — check and edit the output before use. Use the letter buttons below to insert characters manually.</p>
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
          <p className="text-[11px] text-[#64748B]">This is a <strong>phrase helper for common government-form terms</strong>, not a full sentence translator. Search the built-in list below and copy the Hindi wording for your form. For full sentences, use the Hindi Typing tool or a translation service.</p>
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
          {PHRASE_DICT.filter((p) => !dictQuery.trim() || p.en.toLowerCase().includes(dictQuery.toLowerCase()) || p.hi.includes(dictQuery)).length === 0 && (
            <p className="text-xs font-semibold text-[#DC2626]">No matching phrase in the built-in list. Try a shorter search like “certificate” or “name”.</p>
          )}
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
                () => setText(text.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "")),
              ],
              [
                "kebab-case",
                () => setText(text.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")),
              ],
              [
                "camelCase",
                () => setText(text.trim().toLowerCase().replace(/[^a-z0-9]+(.)/g, (_, c: string) => c.toUpperCase())),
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
          <p className="text-[11px] text-[#64748B]">{text.length} characters • {text.trim() ? text.trim().split(/\s+/).length : 0} words. snake_case / kebab-case / camelCase keep English letters and numbers only.</p>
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
            <button type="button" onClick={() => {
              const seg = typeof Intl !== "undefined" && "Segmenter" in Intl
                ? Array.from(new (Intl as any).Segmenter(undefined, { granularity: "grapheme" }).segment(text), (x: any) => x.segment)
                : Array.from(text);
              setText(seg.reverse().join(""));
            }} className="px-3 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs font-bold">Reverse Text</button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input type="text" value={findStr} onChange={(e) => setFindStr(e.target.value)} placeholder="Find..." className="px-3 py-1.5 rounded border border-[#CBD5E1] text-xs" />
            <input type="text" value={replaceStr} onChange={(e) => setReplaceStr(e.target.value)} placeholder="Replace with..." className="px-3 py-1.5 rounded border border-[#CBD5E1] text-xs" />
            <button type="button" onClick={() => {
              if (!findStr) { setReplaceMsg("Type something in Find first."); return; }
              const count = text.split(findStr).length - 1;
              setText(text.split(findStr).join(replaceStr));
              setReplaceMsg(count ? `Replaced ${count} occurrence${count === 1 ? "" : "s"}.` : "Not found — nothing replaced.");
            }} className="px-4 py-1.5 rounded-[8px] bg-[#059669] text-white text-xs font-bold">Replace All</button>
            {replaceMsg && <span className="text-xs font-semibold text-[#047857]">{replaceMsg}</span>}
          </div>
        </div>
      )}

      {mode === "typing-speed-test" && (() => {
        const target = TYPING_PASSAGES[passageIdx];
        const elapsedSec = startedAt === null ? 0 : Math.max(0, ((finishedAt ?? Date.now()) - startedAt) / 1000);
        let correct = 0;
        for (let i = 0; i < typed.length; i++) {
          if (typed[i] === target[i]) correct++;
        }
        // Standard typing-test math: 1 word = 5 characters.
        const grossWpm = elapsedSec >= 3 ? Math.round(typed.length / 5 / (elapsedSec / 60)) : 0;
        const netWpm = elapsedSec >= 3 ? Math.round(correct / 5 / (elapsedSec / 60)) : 0;
        const acc = typed.length ? Math.round((correct / typed.length) * 100) : 100;
        const finished = finishedAt !== null;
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
                      setStartedAt(null);
                      setFinishedAt(null);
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
                <span className="px-3 py-1 rounded bg-[#EFF6FF] text-[#1D4ED8]">Net WPM: {netWpm} (Gross {grossWpm})</span>
                <span className="px-3 py-1 rounded bg-[#FFFBEB] text-[#B45309]">Accuracy: {acc}%</span>
              </div>
            </div>
            <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] text-sm leading-relaxed select-none">
              {target}
            </div>
            <textarea
              rows={5}
              disabled={finished}
              value={typed}
              onPaste={(e) => e.preventDefault()}
              onChange={(e) => {
                if (finished) return;
                if (startedAt === null) {
                  setStartedAt(Date.now());
                  setRunning(true);
                }
                const val = e.target.value.slice(0, target.length);
                setTyped(val);
                if (val.length >= target.length) {
                  setRunning(false);
                  setFinishedAt(Date.now());
                }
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
                setStartedAt(null);
                setFinishedAt(null);
                setPassageIdx((i) => (i + 1) % TYPING_PASSAGES.length);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#0F172A] text-white text-xs font-bold"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset / Next Passage
            </button>
            <p className="text-[11px] text-[#64748B]">{finished ? `Test finished in ${elapsedSec.toFixed(0)}s — Net WPM ${netWpm}, Gross WPM ${grossWpm}, Accuracy ${acc}%. ` : ""}WPM uses the standard 5 characters = 1 word; net WPM counts only correctly typed characters. Pasting is disabled.</p>
          </div>
        );
      })()}

      {mode === "text-compare-diff" && (() => {
        const linesA = textA.split("\n");
        const linesB = textB.split("\n");
        const tooBig = linesA.length > 400 || linesB.length > 400;
        type Row = { kind: "same" | "del" | "add"; a: string; b: string };
        const rows: Row[] = [];
        if (!tooBig) {
          // LCS-based line diff so inserted/removed lines don't mark everything below as changed.
          const m = linesA.length, n = linesB.length;
          const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
          for (let i = m - 1; i >= 0; i--)
            for (let j = n - 1; j >= 0; j--)
              dp[i][j] = linesA[i] === linesB[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
          let i = 0, j = 0;
          while (i < m && j < n) {
            if (linesA[i] === linesB[j]) { rows.push({ kind: "same", a: linesA[i], b: linesB[j] }); i++; j++; }
            else if (dp[i + 1][j] >= dp[i][j + 1]) { rows.push({ kind: "del", a: linesA[i], b: "" }); i++; }
            else { rows.push({ kind: "add", a: "", b: linesB[j] }); j++; }
          }
          while (i < m) rows.push({ kind: "del", a: linesA[i++], b: "" });
          while (j < n) rows.push({ kind: "add", a: "", b: linesB[j++] });
        }
        const added = rows.filter((r) => r.kind === "add").length;
        const removed = rows.filter((r) => r.kind === "del").length;
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label className="block text-xs font-semibold mb-1">Original Text</label>
              <textarea rows={6} value={textA} onChange={(e) => setTextA(e.target.value)} className="w-full p-3 rounded-[10px] border border-[#CBD5E1] text-xs font-mono" /></div>
              <div><label className="block text-xs font-semibold mb-1">Changed Text</label>
              <textarea rows={6} value={textB} onChange={(e) => setTextB(e.target.value)} className="w-full p-3 rounded-[10px] border border-[#CBD5E1] text-xs font-mono" /></div>
            </div>
            {tooBig ? (
              <p className="text-xs font-semibold text-[#DC2626]">Too many lines to compare in the browser (limit 400 lines each). Split the text into smaller parts.</p>
            ) : (
              <>
                <p className="text-xs font-bold text-[#475569]">{added === 0 && removed === 0 ? "Both texts are identical line by line." : `${added} line(s) added, ${removed} line(s) removed/changed.`}</p>
                <div className="border border-[#E2E8F0] rounded-[12px] overflow-hidden text-xs font-mono">
                  {rows.map((r, idx) => (
                    <div key={idx} className={`grid grid-cols-2 border-b border-[#F1F5F9] ${r.kind === "same" ? "bg-white" : r.kind === "add" ? "bg-[#ECFDF5]" : "bg-[#FEF2F2]"}`}>
                      <div className="p-2 border-r border-[#E2E8F0] whitespace-pre-wrap break-all">{r.kind === "del" ? "- " : ""}{r.a || "—"}</div>
                      <div className="p-2 whitespace-pre-wrap break-all">{r.kind === "add" ? "+ " : ""}{r.b || "—"}</div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        );
      })()}
    </div>
  );
}
