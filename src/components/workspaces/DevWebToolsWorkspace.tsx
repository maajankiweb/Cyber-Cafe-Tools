"use client";

import { useState } from "react";
import { Copy, RefreshCw, CheckCircle2, AlertCircle } from "lucide-react";

export type DevWebToolMode =
  | "password-generator-checker"
  | "random-uuid-generator"
  | "base64-url-html-encoder"
  | "json-xml-formatter"
  | "code-minifier"
  | "color-converter"
  | "number-converter"
  | "lorem-slug-meta-generator";

function numberToIndianWords(n: number): string {
  if (!Number.isFinite(n) || n < 0) return "Enter a non-negative integer";
  const num = Math.floor(n);
  if (num === 0) return "Zero";
  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  const twoDigits = (x: number) => (x < 20 ? ones[x] : `${tens[Math.floor(x / 10)]}${x % 10 ? " " + ones[x % 10] : ""}`);
  const parts: string[] = [];
  const crore = Math.floor(num / 10000000);
  const lakh = Math.floor((num % 10000000) / 100000);
  const thousand = Math.floor((num % 100000) / 1000);
  const hundred = Math.floor((num % 1000) / 100);
  const rest = num % 100;
  if (crore) parts.push(`${twoDigits(crore)} Crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} Thousand`);
  if (hundred) parts.push(`${ones[hundred]} Hundred`);
  if (rest) parts.push(twoDigits(rest));
  return parts.join(" ");
}

function toRoman(num: number): string {
  if (num < 1 || num > 3999) return "1–3999 only";
  const map: Array<[number, string]> = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
    [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
  ];
  let res = "";
  let n = Math.floor(num);
  for (const [v, s] of map) {
    while (n >= v) { res += s; n -= v; }
  }
  return res;
}

export function DevWebToolsWorkspace({ mode, title }: { mode: DevWebToolMode; title: string }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  // Password
  const [pwLen, setPwLen] = useState(14);
  const [pwUpper, setPwUpper] = useState(true);
  const [pwNum, setPwNum] = useState(true);
  const [pwSym, setPwSym] = useState(true);
  const [password, setPassword] = useState("Cyber@2026#Safe");

  // Random & UUID
  const [uuids, setUuids] = useState<string[]>(() => [crypto.randomUUID()]);
  const [randMin, setRandMin] = useState(1);
  const [randMax, setRandMax] = useState(100);
  const [randNum, setRandNum] = useState(42);

  // Encoders
  const [encInput, setEncInput] = useState("https://cybercafetools.in/?tool=qr&name=Cyber Cafe");
  const [encOutput, setEncOutput] = useState("");

  // JSON / XML
  const [codeIn, setCodeIn] = useState('{"site":"Cyber Cafe Tools","free":true,"tools":100}');
  const [codeOut, setCodeOut] = useState("");

  // Color
  const [hex, setHex] = useState("#059669");

  // Number
  const [numVal, setNumVal] = useState(2026);

  // Lorem / Slug / Meta
  const [slugIn, setSlugIn] = useState("Passport Size Photo Maker Online Free!");
  const [metaTitle, setMetaTitle] = useState("Cyber Cafe Tools - Free Online Utilities");
  const [metaDesc, setMetaDesc] = useState("Passport photo, PDF tools, Aadhaar print & Indian portal shortcuts.");
  const [loremCount, setLoremCount] = useState(2);

  const copy = (val: string) => {
    navigator.clipboard.writeText(val);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  const generatePassword = () => {
    let chars = "abcdefghijklmnopqrstuvwxyz";
    if (pwUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (pwNum) chars += "0123456789";
    if (pwSym) chars += "!@#$%^&*()-_=+";
    const arr = new Uint32Array(pwLen);
    crypto.getRandomValues(arr);
    setPassword(Array.from(arr, (x) => chars[x % chars.length]).join(""));
  };

  const pwStrength = (() => {
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score <= 2 ? "Weak" : score <= 3 ? "Medium" : "Strong";
  })();

  const hexClean = hex.replace("#", "");
  const r = parseInt(hexClean.slice(0, 2) || "00", 16);
  const g = parseInt(hexClean.slice(2, 4) || "00", 16);
  const b = parseInt(hexClean.slice(4, 6) || "00", 16);

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 sm:p-6 max-w-4xl mx-auto space-y-5">
      <h2 className="text-base font-bold text-[#0F172A]">{title}</h2>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-[10px] bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#DC2626]">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {status && (
        <div className="flex items-center gap-2 p-3 rounded-[10px] bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#047857]">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{status}</span>
        </div>
      )}

      {mode === "password-generator-checker" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <input type="text" value={password} onChange={(e) => setPassword(e.target.value)} className="flex-1 min-w-[200px] px-3.5 py-2.5 rounded-[10px] border border-[#CBD5E1] font-mono text-sm" />
            <button type="button" onClick={generatePassword} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold">
              <RefreshCw className="w-4 h-4" /> Generate
            </button>
            <button type="button" onClick={() => copy(password)} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#0F172A] text-white text-xs font-bold">
              <Copy className="w-4 h-4" /> {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <label>Length ({pwLen}): <input type="range" min={6} max={32} value={pwLen} onChange={(e) => setPwLen(Number(e.target.value))} /></label>
            <label className="flex items-center gap-1"><input type="checkbox" checked={pwUpper} onChange={(e) => setPwUpper(e.target.checked)} /> Uppercase</label>
            <label className="flex items-center gap-1"><input type="checkbox" checked={pwNum} onChange={(e) => setPwNum(e.target.checked)} /> Numbers</label>
            <label className="flex items-center gap-1"><input type="checkbox" checked={pwSym} onChange={(e) => setPwSym(e.target.checked)} /> Symbols</label>
            <span className={`px-3 py-1 rounded-full font-bold ${pwStrength === "Strong" ? "bg-[#ECFDF5] text-[#047857]" : pwStrength === "Medium" ? "bg-[#FFFBEB] text-[#B45309]" : "bg-[#FEF2F2] text-[#DC2626]"}`}>
              Strength: {pwStrength}
            </span>
          </div>
        </div>
      )}

      {mode === "random-uuid-generator" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <h3 className="text-xs font-bold">UUID v4 Generator</h3>
            <button type="button" onClick={() => setUuids(Array.from({ length: 5 }, () => crypto.randomUUID()))} className="px-4 py-2 rounded-[8px] bg-[#059669] text-white text-xs font-bold">
              Generate 5 UUIDs
            </button>
            <textarea readOnly rows={5} value={uuids.join("\n")} className="w-full p-2.5 rounded border border-[#CBD5E1] font-mono text-xs bg-white" />
          </div>
          <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <h3 className="text-xs font-bold">Random Number Generator</h3>
            <div className="flex gap-2">
              <input type="number" value={randMin} onChange={(e) => setRandMin(Number(e.target.value))} className="w-24 px-2.5 py-1.5 rounded border text-xs" />
              <input type="number" value={randMax} onChange={(e) => setRandMax(Number(e.target.value))} className="w-24 px-2.5 py-1.5 rounded border text-xs" />
              <button
                type="button"
                onClick={() => setRandNum(Math.floor(Math.random() * (randMax - randMin + 1)) + randMin)}
                className="px-4 py-1.5 rounded bg-[#0F172A] text-white text-xs font-bold"
              >
                Pick
              </button>
            </div>
            <div className="text-3xl font-extrabold text-[#047857]">{randNum}</div>
          </div>
        </div>
      )}

      {mode === "base64-url-html-encoder" && (
        <div className="space-y-3">
          <textarea rows={4} value={encInput} onChange={(e) => setEncInput(e.target.value)} className="w-full p-3 rounded-[10px] border border-[#CBD5E1] text-xs font-mono" />
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { setError(""); setEncOutput(btoa(unescape(encodeURIComponent(encInput)))); }} className="px-3 py-1.5 rounded bg-[#059669] text-white text-xs font-bold">Base64 Encode</button>
            <button type="button" onClick={() => { try { setError(""); setEncOutput(decodeURIComponent(escape(atob(encInput)))); } catch { setError("Invalid Base64"); } }} className="px-3 py-1.5 rounded border border-[#CBD5E1] text-xs font-bold">Base64 Decode</button>
            <button type="button" onClick={() => { setError(""); setEncOutput(encodeURIComponent(encInput)); }} className="px-3 py-1.5 rounded bg-[#059669] text-white text-xs font-bold">URL Encode</button>
            <button type="button" onClick={() => { try { setError(""); setEncOutput(decodeURIComponent(encInput)); } catch { setError("Invalid URL string"); } }} className="px-3 py-1.5 rounded border border-[#CBD5E1] text-xs font-bold">URL Decode</button>
            <button type="button" onClick={() => setEncOutput(encInput.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"))} className="px-3 py-1.5 rounded bg-[#0F172A] text-white text-xs font-bold">HTML Encode</button>
          </div>
          <textarea readOnly rows={4} value={encOutput} placeholder="Result..." className="w-full p-3 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-mono" />
        </div>
      )}

      {(mode === "json-xml-formatter" || mode === "code-minifier") && (
        <div className="space-y-3">
          <textarea rows={6} value={codeIn} onChange={(e) => setCodeIn(e.target.value)} className="w-full p-3 rounded-[10px] border border-[#CBD5E1] text-xs font-mono" />
          <div className="flex flex-wrap gap-2">
            {mode === "json-xml-formatter" ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    try {
                      setError("");
                      setCodeOut(JSON.stringify(JSON.parse(codeIn), null, 2));
                      setStatus("Valid JSON formatted!");
                    } catch (e: any) {
                      setError(e?.message || "Invalid JSON");
                    }
                  }}
                  className="px-4 py-2 rounded-[8px] bg-[#059669] text-white text-xs font-bold"
                >
                  Format &amp; Validate JSON
                </button>
                <button
                  type="button"
                  onClick={() => {
                    try {
                      setError("");
                      setCodeOut(JSON.stringify(JSON.parse(codeIn)));
                    } catch (e: any) {
                      setError(e?.message || "Invalid JSON");
                    }
                  }}
                  className="px-4 py-2 rounded-[8px] border border-[#CBD5E1] text-xs font-bold"
                >
                  Minify JSON
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  const min = codeIn.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").trim();
                  setCodeOut(min);
                  setStatus(`Minified: ${codeIn.length} → ${min.length} chars`);
                }}
                className="px-4 py-2 rounded-[8px] bg-[#059669] text-white text-xs font-bold"
              >
                Minify HTML / CSS / JS
              </button>
            )}
          </div>
          <textarea readOnly rows={6} value={codeOut} className="w-full p-3 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-mono" />
        </div>
      )}

      {mode === "color-converter" && (
        <div className="flex flex-wrap items-center gap-6">
          <input type="color" value={hex} onChange={(e) => setHex(e.target.value.toUpperCase())} className="w-24 h-24 rounded-xl cursor-pointer" />
          <div className="space-y-2 text-xs">
            <div className="font-bold">HEX: <span className="font-mono">{hex}</span></div>
            <div className="font-bold">RGB: <span className="font-mono">rgb({r}, {g}, {b})</span></div>
            <button type="button" onClick={() => copy(hex)} className="px-3 py-1.5 rounded bg-[#059669] text-white font-bold">
              {copied ? "Copied!" : "Copy HEX"}
            </button>
          </div>
        </div>
      )}

      {mode === "number-converter" && (
        <div className="space-y-4">
          <input type="number" value={numVal} onChange={(e) => setNumVal(Number(e.target.value))} className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#CBD5E1] text-sm font-bold" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0]"><strong>Binary:</strong> <span className="font-mono">{Math.floor(numVal).toString(2)}</span></div>
            <div className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0]"><strong>Hexadecimal:</strong> <span className="font-mono">{Math.floor(numVal).toString(16).toUpperCase()}</span></div>
            <div className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0]"><strong>Roman Numeral:</strong> <span className="font-mono">{toRoman(numVal)}</span></div>
            <div className="p-3 rounded-[10px] bg-[#ECFDF5] border border-[#A7F3D0]"><strong>In Words (Indian):</strong> {numberToIndianWords(numVal)}</div>
          </div>
        </div>
      )}

      {mode === "lorem-slug-meta-generator" && (
        <div className="space-y-4">
          <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
            <label className="block text-xs font-bold">URL Slug Generator</label>
            <input type="text" value={slugIn} onChange={(e) => setSlugIn(e.target.value)} className="w-full px-3 py-2 rounded border text-xs" />
            <div className="text-xs font-mono text-[#047857]">
              Slug: {slugIn.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}
            </div>
          </div>
          <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
            <label className="block text-xs font-bold">SEO Meta Tag Generator</label>
            <input type="text" value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} className="w-full px-3 py-2 rounded border text-xs" />
            <input type="text" value={metaDesc} onChange={(e) => setMetaDesc(e.target.value)} className="w-full px-3 py-2 rounded border text-xs" />
            <pre className="p-3 rounded bg-white border text-[11px] overflow-x-auto">{`<title>${metaTitle}</title>\n<meta name="description" content="${metaDesc}" />`}</pre>
          </div>
          <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
            <div className="flex items-center gap-2">
              <label className="text-xs font-bold">Lorem Ipsum Paragraphs:</label>
              <input type="number" min={1} max={10} value={loremCount} onChange={(e) => setLoremCount(Number(e.target.value))} className="w-16 px-2 py-1 rounded border text-xs" />
            </div>
            <p className="text-xs text-[#475569]">
              {Array.from({ length: loremCount }, () => "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.").join(" ")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
