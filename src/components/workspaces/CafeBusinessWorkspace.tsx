"use client";

import { useState } from "react";
import { Copy, Plus, Printer, Trash2 } from "lucide-react";

// KrutiDev 010 <-> Unicode (Mangal) conversion.
// KrutiDev stores Hindi in visual order: the ि matra key (f) is typed BEFORE its
// consonant cluster and the reph (Z) AFTER the syllable it sits on, so a plain
// character swap produces wrong text (कि -> िक, कर्म -> कमZ). Both directions
// below parse syllables and reorder ि / reph, and map half letters + common
// conjuncts (क्ष त्र ज्ञ श्र द्ध द्य द्व ...). Rare conjuncts fall back to
// half-letter + full-letter; Devanagari digits become ASCII digits.
type KrutiUnit = { u: string; t: "cons" | "half" | "conj" | "matra" | "sign" | "vowel" | "other" | "i" | "reph" | "joiner" };

const KRUTI_TOKENS: Array<[string, string, KrutiUnit["t"]]> = [
  // conjuncts / special glyphs
  ["{k", "क्ष", "conj"], ["=", "त्र", "conj"], ["K", "ज्ञ", "conj"], ["J", "श्र", "conj"],
  [")", "द्ध", "conj"], ["|", "द्य", "conj"], ["}", "द्व", "conj"], ["ä", "क्त", "conj"],
  ["Ùk", "त्त", "conj"], ["ô", "क्क", "conj"], ["í", "द्द", "conj"], ["ê", "ट्ट", "conj"],
  ["Ø", "क्र", "conj"], ["à", "ह्न", "conj"], ["á", "ह्य", "conj"], ["ã", "ह्म", "conj"],
  ["Ñ", "कृ", "cons"], ["#", "रु", "cons"], [":", "रू", "cons"], ["â", "हृ", "cons"],
  // independent vowels (longest first matters: vkS / vks / vk before v)
  ["vkS", "औ", "vowel"], ["vks", "ओ", "vowel"], ["vk", "आ", "vowel"], ["bZ", "ई", "vowel"],
  [",s", "ऐ", "vowel"], ["v‚", "ऑ", "vowel"], ["v", "अ", "vowel"], ["b", "इ", "vowel"],
  ["m", "उ", "vowel"], ["Å", "ऊ", "vowel"], ["_", "ऋ", "vowel"], [",", "ए", "vowel"],
  // consonants with stem (half key + k) before the half keys themselves
  ["[k", "ख", "cons"], ["?k", "घ", "cons"], [".k", "ण", "cons"], ["Fk", "थ", "cons"],
  ["/k", "ध", "cons"], ["Hk", "भ", "cons"], ["'k", "श", "cons"], ['"k', "ष", "cons"],
  ["d", "क", "cons"], ["x", "ग", "cons"], ["p", "च", "cons"], ["N", "छ", "cons"],
  ["t", "ज", "cons"], [">", "झ", "cons"], ["V", "ट", "cons"], ["B", "ठ", "cons"],
  ["M", "ड", "cons"], ["<", "ढ", "cons"], ["r", "त", "cons"], ["n", "द", "cons"],
  ["u", "न", "cons"], ["i", "प", "cons"], ["Q", "फ", "cons"], ["c", "ब", "cons"],
  ["e", "म", "cons"], [";", "य", "cons"], ["j", "र", "cons"], ["y", "ल", "cons"],
  ["o", "व", "cons"], ["l", "स", "cons"], ["g", "ह", "cons"], ["³", "ङ", "cons"],
  ["¥", "ञ", "cons"],
  // half letters
  ["D", "क्", "half"], ["[", "ख्", "half"], ["X", "ग्", "half"], ["P", "च्", "half"],
  ["T", "ज्", "half"], ["R", "त्", "half"], ["F", "थ्", "half"], ["/", "ध्", "half"],
  ["U", "न्", "half"], ["I", "प्", "half"], ["C", "ब्", "half"], ["E", "म्", "half"],
  ["Y", "ल्", "half"], ["O", "व्", "half"], ["'", "श्", "half"], ["L", "स्", "half"],
  // matras / signs (ks, kS before k)
  ["ks", "ो", "matra"], ["kS", "ौ", "matra"], ["k", "ा", "matra"], ["h", "ी", "matra"],
  ["q", "ु", "matra"], ["w", "ू", "matra"], ["s", "े", "matra"], ["S", "ै", "matra"],
  ["`", "ृ", "matra"], ["‚", "ॉ", "matra"],
  ["a", "ं", "sign"], ["¡", "ँ", "sign"], ["%", "ः", "sign"], ["~", "्", "sign"],
  ["+", "़", "sign"],
  // reorder markers + ra-phala
  ["f", "ि", "i"], ["Z", "र्", "reph"], ["z", "्र", "joiner"], ["ª", "्र", "joiner"],
  // punctuation as stored by KrutiDev
  ["A", "।", "other"], ["]", ",", "other"], ["-", ".", "other"], ["\\", "?", "other"],
  ["&", "-", "other"], ["@", "/", "other"],
];
const KRUTI_SORTED = [...KRUTI_TOKENS].sort((a, b) => b[0].length - a[0].length);

function convertKrutiToUnicode(input: string): string {
  const units: KrutiUnit[] = [];
  let i = 0;
  while (i < input.length) {
    const hit = KRUTI_SORTED.find(([k]) => input.startsWith(k, i));
    if (hit) { units.push({ u: hit[1], t: hit[2] }); i += hit[0].length; }
    else { units.push({ u: input[i], t: "other" }); i += 1; }
  }
  const chunks: string[] = [];
  let pendingI = false;
  for (let idx = 0; idx < units.length; idx++) {
    const un = units[idx];
    if (un.t === "i") { pendingI = true; continue; }
    if (un.t === "reph") {
      if (chunks.length) chunks[chunks.length - 1] = "र्" + chunks[chunks.length - 1];
      else chunks.push("र्");
      continue;
    }
    if (un.t === "cons" || un.t === "half" || un.t === "conj") {
      if (pendingI) {
        // ि belongs after the whole cluster: collect half/conjunct continuations.
        // ि covers the first consonant, extended only when that consonant is
        // itself a half letter / ra-phala cluster (स्थिति, प्रिय) — not into the
        // next syllable (हिन्दी = fg + Unh, विद्यालय = fo + |k...).
        let cluster = un.u;
        let last = un;
        while (idx + 1 < units.length) {
          const nx = units[idx + 1];
          if (nx.t === "sign" && nx.u === "़") { cluster += nx.u; idx++; continue; }
          if (nx.t === "joiner" || last.t === "half") {
            if (nx.t === "cons" || nx.t === "half" || nx.t === "conj" || nx.t === "joiner") {
              cluster += nx.u; last = nx; idx++; continue;
            }
          }
          break;
        }
        chunks.push(cluster + "ि");
        pendingI = false;
        continue;
      }
      if (chunks.length && chunks[chunks.length - 1].endsWith("्")) chunks[chunks.length - 1] += un.u;
      else chunks.push(un.u);
      continue;
    }
    if (un.t === "joiner") {
      if (chunks.length) chunks[chunks.length - 1] += un.u; else chunks.push(un.u);
      continue;
    }
    if (un.t === "matra" || un.t === "sign") {
      if (chunks.length) chunks[chunks.length - 1] += un.u; else chunks.push(un.u);
      continue;
    }
    if (pendingI) { chunks.push("ि"); pendingI = false; }
    chunks.push(un.u);
  }
  if (pendingI) chunks.push("ि");
  return chunks.join("");
}

const UNI_CONS: Record<string, string> = {
  क: "d", ख: "[k", ग: "x", घ: "?k", ङ: "³", च: "p", छ: "N", ज: "t", झ: ">", ञ: "¥",
  ट: "V", ठ: "B", ड: "M", ढ: "<", ण: ".k", त: "r", थ: "Fk", द: "n", ध: "/k", न: "u",
  प: "i", फ: "Q", ब: "c", भ: "Hk", म: "e", य: ";", र: "j", ल: "y", व: "o", श: "'k",
  ष: '"k', स: "l", ह: "g",
};
const UNI_HALF: Record<string, string> = {
  क: "D", ख: "[", ग: "X", च: "P", ज: "T", त: "R", थ: "F", ध: "/", न: "U", प: "I",
  ब: "C", म: "E", ल: "Y", व: "O", श: "'", स: "L",
};
const UNI_CONJ: Record<string, string> = {
  क्ष: "{k", त्र: "=", ज्ञ: "K", श्र: "J", द्ध: ")", द्य: "|", द्व: "}", क्त: "ä",
  त्त: "Ùk", क्क: "ô", द्द: "í", ट्ट: "ê", क्र: "Ø", ह्न: "à", ह्य: "á", ह्म: "ã",
};
const UNI_VOWEL: Record<string, string> = {
  अ: "v", आ: "vk", इ: "b", ई: "bZ", उ: "m", ऊ: "Å", ऋ: "_", ए: ",", ऐ: ",s",
  ओ: "vks", औ: "vkS", ऑ: "v‚",
};
const UNI_MATRA: Record<string, string> = {
  "ा": "k", "ी": "h", "ु": "q", "ू": "w", "े": "s", "ै": "S", "ो": "ks", "ौ": "kS", "ृ": "`", "ॉ": "‚",
};
const UNI_SIGN: Record<string, string> = { "ं": "a", "ँ": "¡", "ः": "%", "़": "+" };
const UNI_PUNCT: Record<string, string> = {
  "।": "A", "॥": "AA", ",": "]", ".": "-", "?": "\\", "-": "&", "/": "@", ":": "%",
};

function convertUnicodeToKruti(input: string): string {
  const chars = Array.from(input.normalize("NFC"));
  let out = "";
  let i = 0;
  const isCons = (c?: string) => !!c && c in UNI_CONS;
  while (i < chars.length) {
    const c = chars[i];
    if (isCons(c)) {
      // Parse one syllable: [र् reph] cluster [ि] [matra] [signs]
      let reph = false;
      const cluster: Array<{ cons: string; nukta: boolean }> = [];
      let j = i;
      if (c === "र" && chars[j + 1] === "्" && isCons(chars[j + 2])) { reph = true; j += 2; }
      while (isCons(chars[j])) {
        const cons = chars[j];
        const nukta = chars[j + 1] === "़";
        cluster.push({ cons, nukta });
        j += nukta ? 2 : 1;
        if (chars[j] === "्" && isCons(chars[j + 1])) { j += 1; continue; }
        break;
      }
      const trailingHalant = chars[j] === "्";
      if (trailingHalant) j += 1;
      let iMatra = false;
      let matra = "";
      if (chars[j] === "ि") { iMatra = true; j += 1; }
      else if (chars[j] && chars[j] in UNI_MATRA) { matra = chars[j]; j += 1; }
      let signs = "";
      while (chars[j] && chars[j] in UNI_SIGN && chars[j] !== "़") { signs += UNI_SIGN[chars[j]]; j += 1; }

      const clusterStr = cluster.map((x) => x.cons).join("्");
      let glyph: string;
      if (cluster.length === 1 && !cluster[0].nukta && matra === "ु" && clusterStr === "र") { glyph = "#"; matra = ""; }
      else if (cluster.length === 1 && !cluster[0].nukta && matra === "ू" && clusterStr === "र") { glyph = ":"; matra = ""; }
      else if (cluster.length === 1 && !cluster[0].nukta && matra === "ृ" && clusterStr === "क") { glyph = "Ñ"; matra = ""; }
      else if (cluster.length === 1 && !cluster[0].nukta && matra === "ृ" && clusterStr === "ह") { glyph = "â"; matra = ""; }
      else if (
        cluster.length > 1 && !cluster[cluster.length - 1].nukta &&
        ((cluster[cluster.length - 1].cons === "क" && matra === "ृ") ||
          (cluster[cluster.length - 1].cons === "र" && (matra === "ु" || matra === "ू")) ||
          (cluster[cluster.length - 1].cons === "ह" && matra === "ृ"))
      ) {
        const lastCons = cluster[cluster.length - 1].cons;
        const special = lastCons === "क" ? "Ñ" : lastCons === "ह" ? "â" : matra === "ु" ? "#" : ":";
        glyph =
          cluster.slice(0, -1).map((x) => (!x.nukta && UNI_HALF[x.cons] ? UNI_HALF[x.cons] : UNI_CONS[x.cons] + (x.nukta ? "+" : "") + "~")).join("") +
          special;
        matra = "";
      }
      else if (UNI_CONJ[clusterStr] && cluster.every((x) => !x.nukta)) glyph = UNI_CONJ[clusterStr];
      else if (cluster.length === 2 && cluster[1].cons === "र" && cluster.every((x) => !x.nukta)) {
        glyph = UNI_CONS[cluster[0].cons] + (cluster[0].cons === "ट" || cluster[0].cons === "ड" ? "ª" : "z");
      } else {
        glyph = cluster
          .map((x, k) => {
            const base = UNI_CONS[x.cons] + (x.nukta ? "+" : "");
            if (k < cluster.length - 1 || trailingHalant) {
              return !x.nukta && UNI_HALF[x.cons] ? UNI_HALF[x.cons] : base + "~";
            }
            return base;
          })
          .join("");
      }
      out += (iMatra ? "f" : "") + glyph + (matra ? UNI_MATRA[matra] : "") + signs + (reph ? "Z" : "");
      i = j;
      continue;
    }
    if (c in UNI_VOWEL) {
      out += UNI_VOWEL[c];
      i += 1;
      while (chars[i] && chars[i] in UNI_SIGN && chars[i] !== "़") { out += UNI_SIGN[chars[i]]; i += 1; }
      continue;
    }
    if (c >= "०" && c <= "९") { out += String(c.charCodeAt(0) - "०".charCodeAt(0)); i += 1; continue; }
    out += UNI_PUNCT[c] ?? UNI_MATRA[c] ?? UNI_SIGN[c] ?? c;
    i += 1;
  }
  return out;
}

export function CafeBusinessWorkspace({
  mode,
  title,
}: {
  mode: "cash-receipt" | "age-calculator" | "hindi-converter" | "rate-card";
  title: string;
}) {
  // Cash Receipt state
  const [shopName, setShopName] = useState("Cyber Cafe Tools Counter");
  const [customerName, setCustomerName] = useState("Amit Kumar");
  const [items, setItems] = useState([
    { name: "Passport Size Photo (8 Copies)", qty: 1, rate: 50 },
    { name: "Online Form Submission", qty: 1, rate: 100 },
    { name: "Color Printout & Lamination", qty: 2, rate: 25 },
  ]);

  // Age Calculator state
  const [dob, setDob] = useState("2002-05-15");
  const [cutoff, setCutoff] = useState("2026-01-01");

  // Hindi Converter state
  const [unicodeText, setUnicodeText] = useState("नमस्ते साइबर कैफे");
  const [krutiText, setKrutiText] = useState("ueLrs lkbcj dSQs");
  const [copyMsg, setCopyMsg] = useState("");
  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyMsg(`${label} copied.`);
    } catch {
      setCopyMsg(`Copy failed — select the ${label} text and press Ctrl+C.`);
    }
  };

  // Rate Card state
  const [rates, setRates] = useState([
    { service: "B/W Printout / Xerox (Per Page)", price: "₹3" },
    { service: "Color Printout (A4)", price: "₹10" },
    { service: "Passport Photo (8 Copies 4×6)", price: "₹50" },
    { service: "PVC / Aadhaar Lamination Print", price: "₹40" },
    { service: "Online Job / Scholarship Form", price: "₹100" },
    { service: "PAN Card New / Correction", price: "₹200" },
  ]);

  if (mode === "age-calculator") {
    const d1 = new Date(dob + "T00:00:00");
    const d2 = new Date(cutoff + "T00:00:00");
    const valid =
      !!dob && !!cutoff && !Number.isNaN(d1.getTime()) && !Number.isNaN(d2.getTime()) && d2 >= d1;
    // Calendar age via anniversary arithmetic (borrowing days from the previous
    // month gives negative days for e.g. DOB 31 Jan, cutoff 1 Mar).
    let years = 0;
    let months = 0;
    let days = 0;
    if (valid) {
      // Add months with the day clamped to the target month (31 Jan + 1 month
      // = 28 Feb, not 3 Mar as raw Date arithmetic would overflow to).
      const addMonths = (base: Date, n: number) => {
        const target = new Date(base.getFullYear(), base.getMonth() + n, 1);
        const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
        return new Date(target.getFullYear(), target.getMonth(), Math.min(base.getDate(), lastDay));
      };
      years = d2.getFullYear() - d1.getFullYear();
      if (addMonths(d1, years * 12) > d2) years -= 1;
      const yearMark = addMonths(d1, years * 12);
      months = (d2.getFullYear() - yearMark.getFullYear()) * 12 + (d2.getMonth() - yearMark.getMonth());
      let monthMark = addMonths(yearMark, months);
      if (monthMark > d2) {
        months -= 1;
        monthMark = addMonths(yearMark, months);
      }
      days = Math.round((d2.getTime() - monthMark.getTime()) / 86400000);
    }
    const totalDays = valid ? Math.floor((d2.getTime() - d1.getTime()) / 86400000) : 0;

    return (
      <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-6 max-w-xl mx-auto space-y-5">
        <h2 className="text-base font-bold text-[#0F172A]">{title}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#0F172A] mb-1">Date of Birth</label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0F172A] mb-1">
              Age As On (Exam Cutoff Date)
            </label>
            <input
              type="date"
              value={cutoff}
              onChange={(e) => setCutoff(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
          </div>
        </div>

        <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-[14px] p-5 text-center">
          {valid ? (
            <>
              <div className="text-xs font-semibold text-[#047857] uppercase tracking-wider">
                Exact Eligibility Age
              </div>
              <div className="text-2xl font-extrabold text-[#0F172A] mt-1">
                {years} Years, {months} Months, {days} Days
              </div>
              <div className="text-xs text-[#475569] mt-1">
                Total: {totalDays.toLocaleString("en-IN")} days
              </div>
            </>
          ) : (
            <div className="text-xs font-semibold text-[#C62F2F]">
              Please ensure Cutoff Date is after Date of Birth.
            </div>
          )}
        </div>
      </div>
    );
  }

  if (mode === "hindi-converter") {
    return (
      <div className="space-y-3">
      <p className="text-xs text-[#475569]">
        Converts KrutiDev 010 ↔ Unicode (Mangal), including ि-matra and reph reordering and common
        conjuncts (क्ष, त्र, ज्ञ, श्र). Rare conjuncts and non-standard KrutiDev variants may differ —
        proofread names and official text once. KrutiDev output only displays as Hindi where the
        KrutiDev 010 font is installed; Devanagari digits become 0–9.
      </p>
      {copyMsg && <p role="status" className="text-xs font-semibold text-[#047857]">{copyMsg}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#0F172A]">Unicode (Mangal)</h2>
            <button
              type="button"
              onClick={() => copyText(unicodeText, "Unicode")}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#059669]"
            >
              <Copy className="w-3.5 h-3.5" /> Copy
            </button>
          </div>
          <textarea
            rows={7}
            value={unicodeText}
            onChange={(e) => setUnicodeText(e.target.value)}
            className="w-full p-3 rounded-[10px] border border-[#CBD5E1] text-xs"
          />
          <button
            type="button"
            onClick={() => setKrutiText(convertUnicodeToKruti(unicodeText))}
            className="w-full py-2.5 rounded-[10px] bg-gradient-to-br from-[#10B981] to-[#059669] text-white text-xs font-bold"
          >
            Convert Unicode → KrutiDev ↓
          </button>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#0F172A]">KrutiDev 010</h2>
            <button
              type="button"
              onClick={() => copyText(krutiText, "KrutiDev")}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#059669]"
            >
              <Copy className="w-3.5 h-3.5" /> Copy
            </button>
          </div>
          <textarea
            rows={7}
            value={krutiText}
            onChange={(e) => setKrutiText(e.target.value)}
            className="w-full p-3 rounded-[10px] border border-[#CBD5E1] text-xs font-mono"
          />
          <button
            type="button"
            onClick={() => setUnicodeText(convertKrutiToUnicode(krutiText))}
            className="w-full py-2.5 rounded-[10px] bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-xs font-bold"
          >
            Convert KrutiDev → Unicode ↑
          </button>
        </div>
      </div>
      </div>
    );
  }

  if (mode === "rate-card") {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 space-y-4 no-print">
          <h2 className="text-sm font-bold text-[#0F172A]">Edit Shop Rate Card</h2>
          <input
            type="text"
            value={shopName}
            onChange={(e) => setShopName(e.target.value)}
            className="w-full px-3.5 py-2 rounded-[10px] border border-[#CBD5E1] text-xs font-semibold"
          />
          <div className="space-y-2">
            {rates.map((r, i) => (
              <div key={i} className="flex gap-2">
                <input
                  type="text"
                  value={r.service}
                  onChange={(e) =>
                    setRates(rates.map((x, idx) => (idx === i ? { ...x, service: e.target.value } : x)))
                  }
                  className="flex-1 px-3 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs"
                />
                <input
                  type="text"
                  value={r.price}
                  onChange={(e) =>
                    setRates(rates.map((x, idx) => (idx === i ? { ...x, price: e.target.value } : x)))
                  }
                  className="w-20 px-3 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs font-bold"
                />
                <button
                  type="button"
                  aria-label="Remove service"
                  onClick={() => setRates(rates.filter((_, idx) => idx !== i))}
                  className="text-[#C62F2F] p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setRates([...rates, { service: "New Service", price: "₹50" }])}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#059669]"
          >
            <Plus className="w-3.5 h-3.5" /> Add Service Row
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="w-full py-2.5 rounded-[10px] bg-gradient-to-br from-[#10B981] to-[#059669] text-white text-xs font-bold flex items-center justify-center gap-2"
          >
            <Printer className="w-4 h-4" /> Print Rate Card
          </button>
        </div>

        <div className="bg-white border-2 border-[#059669] rounded-[16px] overflow-hidden shadow-sm">
          <div className="bg-[#059669] text-white px-6 py-4 text-center">
            <h3 className="text-lg font-extrabold">{shopName}</h3>
            <p className="text-xs opacity-90">Official Counter Service Rate List</p>
          </div>
          <div className="p-5 divide-y divide-[#E2E8F0]">
            {rates.map((r, i) => (
              <div key={i} className="py-2.5 flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0F172A]">{r.service}</span>
                <span className="font-extrabold text-[#059669]">{r.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Cash Receipt Generator (negative / NaN qty or rate count as 0, never a negative bill)
  const safeItems = items.map((it) => ({
    ...it,
    qty: Number.isFinite(it.qty) && it.qty > 0 ? it.qty : 0,
    rate: Number.isFinite(it.rate) && it.rate > 0 ? it.rate : 0,
  }));
  const total = safeItems.reduce((s, it) => s + it.qty * it.rate, 0);
  const inr = (n: number) =>
    "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 space-y-4 no-print">
        <h2 className="text-sm font-bold text-[#0F172A]">{title}</h2>
        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            value={shopName}
            onChange={(e) => setShopName(e.target.value)}
            placeholder="Shop Name"
            className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
          />
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Customer Name"
            className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
          />
        </div>
        <div className="space-y-2">
          {items.map((it, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input
                type="text"
                value={it.name}
                onChange={(e) =>
                  setItems(items.map((x, idx) => (idx === i ? { ...x, name: e.target.value } : x)))
                }
                className="flex-1 px-2.5 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs"
              />
              <input
                type="number"
                value={it.qty}
                min={0}
                onChange={(e) =>
                  setItems(items.map((x, idx) => (idx === i ? { ...x, qty: Number(e.target.value) } : x)))
                }
                className="w-14 px-2 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs"
              />
              <input
                type="number"
                value={it.rate}
                min={0}
                onChange={(e) =>
                  setItems(items.map((x, idx) => (idx === i ? { ...x, rate: Number(e.target.value) } : x)))
                }
                className="w-16 px-2 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs"
              />
              <button
                type="button"
                aria-label="Remove item"
                onClick={() => setItems(items.filter((_, idx) => idx !== i))}
                className="text-[#C62F2F] p-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setItems([...items, { name: "Printout", qty: 1, rate: 10 }])}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#059669]"
        >
          <Plus className="w-3.5 h-3.5" /> Add Item
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="w-full py-2.5 rounded-[10px] bg-gradient-to-br from-[#10B981] to-[#059669] text-white text-xs font-bold flex items-center justify-center gap-2"
        >
          <Printer className="w-4 h-4" /> Print Receipt ({inr(total)})
        </button>
      </div>

      <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-6 shadow-xs space-y-4">
        <div className="border-b border-[#E2E8F0] pb-3 flex justify-between items-start">
          <div>
            <h3 className="text-base font-extrabold text-[#0F172A]">{shopName}</h3>
            <p className="text-xs text-[#64748B]">Customer: {customerName}</p>
          </div>
          <span className="text-xs font-bold text-[#059669] text-right">CASH RECEIPT<br /><span className="font-semibold text-[#64748B]">{new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span></span>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-[#E2E8F0] text-[#64748B]">
              <th className="py-2 text-left">Item</th>
              <th className="py-2 text-right">Qty</th>
              <th className="py-2 text-right">Rate</th>
              <th className="py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {safeItems.map((it, i) => (
              <tr key={i}>
                <td className="py-2 font-medium text-[#0F172A]">{it.name}</td>
                <td className="py-2 text-right">{it.qty}</td>
                <td className="py-2 text-right">{inr(it.rate)}</td>
                <td className="py-2 text-right font-bold">{inr(it.qty * it.rate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="border-t-2 border-[#059669] pt-3 flex justify-between text-sm font-extrabold text-[#0F172A]">
          <span>Total Paid</span>
          <span className="text-[#059669]">{inr(total)}</span>
        </div>
      </div>
    </div>
  );
}
