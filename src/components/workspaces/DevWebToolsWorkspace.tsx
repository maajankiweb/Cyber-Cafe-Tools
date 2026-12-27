"use client";

import { useEffect, useState } from "react";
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
  if (!Number.isSafeInteger(n) || n < 0) return "Enter a non-negative whole number (up to 9007199254740991)";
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
  if (crore) parts.push(`${crore < 100 ? twoDigits(crore) : numberToIndianWords(crore)} Crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} Thousand`);
  if (hundred) parts.push(`${ones[hundred]} Hundred`);
  if (rest) parts.push(twoDigits(rest));
  return parts.join(" ");
}

function toRoman(num: number): string {
  if (!Number.isInteger(num) || num < 1 || num > 3999) return "Whole numbers 1–3999 only";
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

// Unbiased random integer in [0, maxExclusive) via rejection sampling.
function secureRandomInt(maxExclusive: number): number {
  const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
  const buf = new Uint32Array(1);
  do {
    crypto.getRandomValues(buf);
  } while (buf[0] >= limit);
  return buf[0] % maxExclusive;
}

function formatXml(xml: string): string {
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  const err = doc.querySelector("parsererror");
  if (err) throw new Error("Invalid XML: " + (err.textContent || "").trim().split("\n")[0]);
  const lines: string[] = [];
  const walk = (node: Node, depth: number) => {
    const pad = "  ".repeat(depth);
    if (node.nodeType === Node.TEXT_NODE) {
      const t = (node.textContent || "").trim();
      if (t) lines.push(pad + t);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as Element;
    const attrs = Array.from(el.attributes).map((a) => ` ${a.name}="${a.value}"`).join("");
    const children = Array.from(el.childNodes).filter(
      (c) => c.nodeType === Node.ELEMENT_NODE || (c.textContent || "").trim() !== ""
    );
    if (children.length === 0) {
      lines.push(`${pad}<${el.tagName}${attrs} />`);
    } else if (children.length === 1 && children[0].nodeType === Node.TEXT_NODE) {
      lines.push(`${pad}<${el.tagName}${attrs}>${(children[0].textContent || "").trim()}</${el.tagName}>`);
    } else {
      lines.push(`${pad}<${el.tagName}${attrs}>`);
      children.forEach((c) => walk(c, depth + 1));
      lines.push(`${pad}</${el.tagName}>`);
    }
  };
  walk(doc.documentElement, 0);
  return lines.join("\n");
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
  const [password, setPassword] = useState("");

  // Random & UUID
  const [uuids, setUuids] = useState<string[]>([]);
  const [randMin, setRandMin] = useState(1);
  const [randMax, setRandMax] = useState(100);
  const [randNum, setRandNum] = useState(42);

  // Encoders
  const [encInput, setEncInput] = useState("https://cyber-cafe-tool.vercel.app/?tool=qr&name=Cyber Cafe");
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

  const copy = async (val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setError("");
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      setError("Copy failed — browser blocked clipboard access. Select and copy manually (Ctrl+C).");
    }
  };

  const buildPassword = (len: number, upper: boolean, num: boolean, sym: boolean) => {
    const classes = ["abcdefghijklmnopqrstuvwxyz"];
    if (upper) classes.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    if (num) classes.push("0123456789");
    if (sym) classes.push("!@#$%^&*()-_=+");
    const all = classes.join("");
    const out: string[] = classes.map((c) => c[secureRandomInt(c.length)]); // guarantee each selected type
    while (out.length < len) out.push(all[secureRandomInt(all.length)]);
    for (let i = out.length - 1; i > 0; i--) {
      const j = secureRandomInt(i + 1);
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out.slice(0, len).join("");
  };
  const generatePassword = () => setPassword(buildPassword(pwLen, pwUpper, pwNum, pwSym));

  // Generate fresh values after mount (avoids a known default password and SSR hydration mismatch).
  useEffect(() => {
    setPassword(buildPassword(14, true, true, true));
    setUuids([crypto.randomUUID()]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
  const hexValid = /^[0-9A-Fa-f]{6}$/.test(hexClean);
  const r = hexValid ? parseInt(hexClean.slice(0, 2), 16) : 0;
  const g = hexValid ? parseInt(hexClean.slice(2, 4), 16) : 0;
  const b = hexValid ? parseInt(hexClean.slice(4, 6), 16) : 0;
  const hsl = (() => {
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    if (max === min) return `hsl(0, 0%, ${Math.round(l * 100)}%)`;
    const d = max - min;
    const sat = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h = 0;
    if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
    else if (max === gn) h = ((bn - rn) / d + 2) * 60;
    else h = ((rn - gn) / d + 4) * 60;
    return `hsl(${Math.round(h)}, ${Math.round(sat * 100)}%, ${Math.round(l * 100)}%)`;
  })();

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
            <textarea readOnly rows={5} value={uuids.join("\n")} placeholder="Generating…" className="w-full p-2.5 rounded border border-[#CBD5E1] font-mono text-xs bg-white" />
            <button type="button" onClick={() => copy(uuids.join("\n"))} className="px-3 py-1.5 rounded bg-white border border-[#CBD5E1] text-xs font-bold">{copied ? "Copied!" : "Copy UUIDs"}</button>
          </div>
          <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <h3 className="text-xs font-bold">Random Number Generator</h3>
            <div className="flex gap-2">
              <input type="number" value={randMin} onChange={(e) => setRandMin(Number(e.target.value))} className="w-24 px-2.5 py-1.5 rounded border text-xs" />
              <input type="number" value={randMax} onChange={(e) => setRandMax(Number(e.target.value))} className="w-24 px-2.5 py-1.5 rounded border text-xs" />
              <button
                type="button"
                onClick={() => {
                  const lo = Math.ceil(Math.min(randMin, randMax));
                  const hi = Math.floor(Math.max(randMin, randMax));
                  if (!Number.isFinite(lo) || !Number.isFinite(hi) || hi - lo > 1e9) {
                    setError("Enter a valid whole-number range (max span 1,000,000,000).");
                    return;
                  }
                  setError("");
                  setRandNum(lo + secureRandomInt(hi - lo + 1));
                }}
                className="px-4 py-1.5 rounded bg-[#0F172A] text-white text-xs font-bold"
              >
                Pick
              </button>
            </div>
            <div className="text-3xl font-extrabold text-[#047857]">{randNum}</div>
            <p className="text-[11px] text-[#64748B]">Inclusive of both Min and Max; uses secure randomness (crypto.getRandomValues). If Min &gt; Max the range is swapped automatically.</p>
          </div>
        </div>
      )}

      {mode === "base64-url-html-encoder" && (
        <div className="space-y-3">
          <textarea rows={4} value={encInput} onChange={(e) => setEncInput(e.target.value)} className="w-full p-3 rounded-[10px] border border-[#CBD5E1] text-xs font-mono" />
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => {
              try {
                setError("");
                const bytes = new TextEncoder().encode(encInput);
                let bin = "";
                bytes.forEach((byte) => { bin += String.fromCharCode(byte); });
                setEncOutput(btoa(bin));
              } catch { setEncOutput(""); setError("Could not Base64-encode this text."); }
            }} className="px-3 py-1.5 rounded bg-[#059669] text-white text-xs font-bold">Base64 Encode</button>
            <button type="button" onClick={() => {
              try {
                setError("");
                const bin = atob(encInput.trim());
                const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
                setEncOutput(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
              } catch { setEncOutput(""); setError("Invalid Base64 — check the input contains only Base64 characters and correct padding."); }
            }} className="px-3 py-1.5 rounded border border-[#CBD5E1] text-xs font-bold">Base64 Decode</button>
            <button type="button" onClick={() => { setError(""); setEncOutput(encodeURIComponent(encInput)); }} className="px-3 py-1.5 rounded bg-[#059669] text-white text-xs font-bold">URL Encode</button>
            <button type="button" onClick={() => { try { setError(""); setEncOutput(decodeURIComponent(encInput.trim())); } catch { setEncOutput(""); setError("Invalid URL encoding — a % must be followed by two hex digits."); } }} className="px-3 py-1.5 rounded border border-[#CBD5E1] text-xs font-bold">URL Decode</button>
            <button type="button" onClick={() => { setError(""); setEncOutput(encInput.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")); }} className="px-3 py-1.5 rounded bg-[#0F172A] text-white text-xs font-bold">HTML Encode</button>
            <button type="button" onClick={() => {
              setError("");
              const ta = document.createElement("textarea");
              ta.innerHTML = encInput;
              setEncOutput(ta.value);
            }} className="px-3 py-1.5 rounded border border-[#CBD5E1] text-xs font-bold">HTML Decode</button>
            <button type="button" disabled={!encOutput} onClick={() => copy(encOutput)} className="px-3 py-1.5 rounded bg-white border border-[#CBD5E1] text-xs font-bold disabled:opacity-50">{copied ? "Copied!" : "Copy Result"}</button>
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
                      setStatus("");
                      setError("Invalid JSON: " + (e?.message || "parse error"));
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
                      setStatus("Valid JSON minified!");
                    } catch (e: any) {
                      setStatus("");
                      setError(e?.message || "Invalid JSON");
                    }
                  }}
                  className="px-4 py-2 rounded-[8px] border border-[#CBD5E1] text-xs font-bold"
                >
                  Minify JSON
                </button>
                <button
                  type="button"
                  onClick={() => {
                    try {
                      setError("");
                      setCodeOut(formatXml(codeIn));
                      setStatus("Valid XML formatted!");
                    } catch (e: any) {
                      setStatus("");
                      setError(e?.message || "Invalid XML");
                    }
                  }}
                  className="px-4 py-2 rounded-[8px] bg-[#0F172A] text-white text-xs font-bold"
                >
                  Format &amp; Validate XML
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  // Safe basic minifier: trims indentation and blank lines only.
                  // It does NOT strip comments or join lines, so JS line comments,
                  // strings and automatic semicolon insertion cannot be broken.
                  const min = codeIn.split("\n").map((l) => l.trim()).filter(Boolean).join("\n");
                  setError("");
                  setCodeOut(min);
                  setStatus(`Minified: ${codeIn.length} → ${min.length} chars. Basic whitespace minifier — always test the output before deploying.`);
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
          <input type="color" value={hexValid ? `#${hexClean}` : "#059669"} onChange={(e) => setHex(e.target.value.toUpperCase())} className="w-24 h-24 rounded-xl cursor-pointer" />
          <div className="space-y-2 text-xs">
            <div className="font-bold flex items-center gap-2">HEX:
              <input type="text" value={hex} onChange={(e) => setHex(e.target.value.toUpperCase())} className="w-28 px-2 py-1 rounded border border-[#CBD5E1] font-mono" aria-label="Hex color" />
            </div>
            {hexValid ? (
              <>
                <div className="font-bold">RGB: <span className="font-mono">rgb({r}, {g}, {b})</span></div>
                <div className="font-bold">HSL: <span className="font-mono">{hsl}</span></div>
              </>
            ) : (
              <div className="font-bold text-[#DC2626]">Enter a 6-digit hex color like #059669.</div>
            )}
            <div className="flex gap-2">
              <button type="button" disabled={!hexValid} onClick={() => copy(hex)} className="px-3 py-1.5 rounded bg-[#059669] text-white font-bold disabled:opacity-50">
                {copied ? "Copied!" : "Copy HEX"}
              </button>
              <button type="button" disabled={!hexValid} onClick={() => copy(`rgb(${r}, ${g}, ${b})`)} className="px-3 py-1.5 rounded bg-white border border-[#CBD5E1] font-bold disabled:opacity-50">Copy RGB</button>
            </div>
          </div>
        </div>
      )}

      {mode === "number-converter" && (
        <div className="space-y-4">
          <input type="number" value={numVal} onChange={(e) => setNumVal(Number(e.target.value))} className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#CBD5E1] text-sm font-bold" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0]"><strong>Binary:</strong> <span className="font-mono">{Number.isSafeInteger(numVal) ? numVal.toString(2) : "Enter a whole number"}</span></div>
            <div className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0]"><strong>Octal:</strong> <span className="font-mono">{Number.isSafeInteger(numVal) ? numVal.toString(8) : "Enter a whole number"}</span></div>
            <div className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0]"><strong>Hexadecimal:</strong> <span className="font-mono">{Number.isSafeInteger(numVal) ? numVal.toString(16).toUpperCase() : "Enter a whole number"}</span></div>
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
              Slug: {slugIn.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "(empty — slug uses English letters/numbers only)"}
            </div>
          </div>
          <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
            <label className="block text-xs font-bold">SEO Meta Tag Generator</label>
            <input type="text" value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} className="w-full px-3 py-2 rounded border text-xs" />
            <input type="text" value={metaDesc} onChange={(e) => setMetaDesc(e.target.value)} className="w-full px-3 py-2 rounded border text-xs" />
            <div className="text-[11px] text-[#64748B]">Title: {metaTitle.length} chars (aim ~50–60) • Description: {metaDesc.length} chars (aim ~140–160)</div>
            <pre className="p-3 rounded bg-white border text-[11px] overflow-x-auto">{`<title>${metaTitle.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</title>\n<meta name="description" content="${metaDesc.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}" />`}</pre>
            <button type="button" onClick={() => copy(`<title>${metaTitle}</title>\n<meta name="description" content="${metaDesc}" />`)} className="px-3 py-1.5 rounded bg-white border border-[#CBD5E1] text-xs font-bold">{copied ? "Copied!" : "Copy Meta Tags"}</button>
          </div>
          <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
            <div className="flex items-center gap-2">
              <label className="text-xs font-bold">Lorem Ipsum Paragraphs:</label>
              <input type="number" min={1} max={10} value={loremCount} onChange={(e) => setLoremCount(Number(e.target.value))} className="w-16 px-2 py-1 rounded border text-xs" />
            </div>
            {Number.isInteger(loremCount) && loremCount >= 1 && loremCount <= 10 ? (
              <div className="text-xs text-[#475569] space-y-2">
                {Array.from({ length: loremCount }, (_, i) => (
                  <p key={i}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                ))}
              </div>
            ) : (
              <p className="text-xs font-semibold text-[#DC2626]">Enter a paragraph count between 1 and 10.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
