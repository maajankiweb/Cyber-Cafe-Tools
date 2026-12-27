"use client";

import { useEffect, useState } from "react";
import JSZip from "jszip";
import { PDFDocument } from "pdf-lib";
import {
  Download,
  Upload,
  Plus,
  Trash2,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Mic,
  MicOff,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { downloadBlob } from "@/lib/pdfjs";

export type CafeOpsTimeUtilityMode =
  | "printing-cost-calculator"
  | "paper-size-margin-calculator"
  | "print-page-counter"
  | "cafe-income-expense-tracker"
  | "customer-token-queue-manager"
  | "printing-job-order-register"
  | "computer-usage-timer"
  | "digital-clock-world-clock"
  | "stopwatch-countdown-timer"
  | "timezone-converter"
  | "holiday-calendar"
  | "file-size-converter"
  | "zip-creator-extractor"
  | "file-inspector-hash"
  | "text-to-speech-stt"
  | "device-screen-browser-info"
  | "internet-speed-test"
  | "online-notepad";

const PAPER_SIZES_MM: Record<string, [number, number]> = {
  A3: [297, 420],
  A4: [210, 297],
  A5: [148, 210],
  Letter: [215.9, 279.4],
  Legal: [215.9, 355.6],
  "4x6 Photo": [101.6, 152.4],
  "5x7 Photo": [127, 177.8],
};

const INDIAN_HOLIDAYS = [
  { date: "2026-01-26", name: "Republic Day" },
  { date: "2026-03-04", name: "Holi" },
  { date: "2026-03-21", name: "Eid-ul-Fitr" },
  { date: "2026-04-14", name: "Ambedkar Jayanti" },
  { date: "2026-08-15", name: "Independence Day" },
  { date: "2026-10-02", name: "Gandhi Jayanti" },
  { date: "2026-10-20", name: "Dussehra" },
  { date: "2026-11-08", name: "Diwali" },
  { date: "2026-12-25", name: "Christmas Day" },
];

// Load JSON from localStorage after mount (avoids SSR hydration mismatch and
// prevents sample/demo data from being persisted as if it were real records).
function loadStored<T>(key: string, fallback: T, validate: (v: unknown) => v is T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return validate(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}
function storeValue(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
const isRecordArray = (v: unknown): v is Array<Record<string, unknown>> =>
  Array.isArray(v) && v.every((x) => typeof x === "object" && x !== null);

function LocalDataNote() {
  return (
    <p className="text-[11px] text-[#92400E] bg-[#FFFBEB] border border-[#FDE68A] rounded-[8px] px-3 py-2">
      Saved only in this browser on this computer (localStorage). Clearing browser data, using another
      browser/computer, or private mode will lose it — export a backup regularly for important records.
    </p>
  );
}

export function CafeOpsTimeUtilityWorkspace({
  mode,
  title,
}: {
  mode: CafeOpsTimeUtilityMode;
  title: string;
}) {
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  // Printing cost
  const [bwPages, setBwPages] = useState(20);
  const [bwRate, setBwRate] = useState(3);
  const [colorPages, setColorPages] = useState(5);
  const [colorRate, setColorRate] = useState(10);
  const [lamCount, setLamCount] = useState(1);
  const [lamRate, setLamRate] = useState(30);
  const [spiralCount, setSpiralCount] = useState(0);
  const [spiralRate, setSpiralRate] = useState(40);

  // Paper size
  const [paperKey, setPaperKey] = useState("A4");
  const [paperDpi, setPaperDpi] = useState(300);
  const [marginMm, setMarginMm] = useState(10);

  // Print page counter
  const [pdfPageCount, setPdfPageCount] = useState<number | null>(null);
  const [pdfFileName, setPdfFileName] = useState("");
  const [pageBwRate, setPageBwRate] = useState(3);
  const [pageColorRate, setPageColorRate] = useState(10);

  // Income / Expense Tracker
  type LedgerRow = { id: number; type: "income" | "expense"; desc: string; amount: number; date?: string };
  const [ledger, setLedger] = useState<LedgerRow[]>([]);
  const [ledgerLoaded, setLedgerLoaded] = useState(false);
  const [lType, setLType] = useState<"income" | "expense">("income");
  const [lDesc, setLDesc] = useState("");
  const [lAmt, setLAmt] = useState(100);

  useEffect(() => {
    setLedger(
      loadStored<LedgerRow[]>("cct_ledger", [], (v): v is LedgerRow[] =>
        isRecordArray(v) && v.every((x) => (x.type === "income" || x.type === "expense") && typeof x.desc === "string" && Number.isFinite(x.amount))
      )
    );
    setLedgerLoaded(true);
  }, []);
  useEffect(() => {
    if (ledgerLoaded) storeValue("cct_ledger", ledger);
  }, [ledger, ledgerLoaded]);

  // Token Queue
  type Token = { num: number; name: string; service: string; done: boolean };
  const [tokens, setTokens] = useState<Token[]>([]);
  const [nextToken, setNextToken] = useState(1);
  const [tokensLoaded, setTokensLoaded] = useState(false);
  useEffect(() => {
    const saved = loadStored<{ tokens: Token[]; nextToken: number }>(
      "cct_tokens", { tokens: [], nextToken: 1 },
      (v): v is { tokens: Token[]; nextToken: number } =>
        typeof v === "object" && v !== null && isRecordArray((v as any).tokens) && Number.isFinite((v as any).nextToken)
    );
    setTokens(saved.tokens);
    setNextToken(Math.max(1, saved.nextToken));
    setTokensLoaded(true);
  }, []);
  useEffect(() => {
    if (tokensLoaded) storeValue("cct_tokens", { tokens, nextToken });
  }, [tokens, nextToken, tokensLoaded]);
  const [tName, setTName] = useState("");
  const [tService, setTService] = useState("Online Form");

  // Job Order Register
  type Job = { id: number; customer: string; task: string; fee: number; paid: boolean };
  const [jobs, setJobs] = useState<Job[]>([]);
  const [jobsLoaded, setJobsLoaded] = useState(false);
  useEffect(() => {
    setJobs(
      loadStored<Job[]>("cct_jobs", [], (v): v is Job[] =>
        isRecordArray(v) && v.every((x) => typeof x.task === "string" && Number.isFinite(x.fee))
      )
    );
    setJobsLoaded(true);
  }, []);
  useEffect(() => {
    if (jobsLoaded) storeValue("cct_jobs", jobs);
  }, [jobs, jobsLoaded]);
  const [jCust, setJCust] = useState("");
  const [jTask, setJTask] = useState("");
  const [jFee, setJFee] = useState(50);

  // Computer Usage Timer
  // Billing timers use wall-clock timestamps (not interval ticks) so background-tab
  // throttling or a page refresh does not under-count usage.
  type Pc = { id: number; name: string; rateHr: number; accumulatedSec: number; startedAt: number | null };
  const defaultPcs: Pc[] = [1, 2, 3].map((id) => ({ id, name: `PC-${id}`, rateHr: 40, accumulatedSec: 0, startedAt: null }));
  const [pcs, setPcs] = useState<Pc[]>(defaultPcs);
  const [pcsLoaded, setPcsLoaded] = useState(false);
  const [, setPcTick] = useState(0);
  useEffect(() => {
    const saved = loadStored<Pc[]>("cct_pcs", defaultPcs, (v): v is Pc[] =>
      isRecordArray(v) && v.length > 0 && v.every((x) => Number.isFinite(x.rateHr) && Number.isFinite(x.accumulatedSec))
    );
    setPcs(saved);
    setPcsLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (pcsLoaded) storeValue("cct_pcs", pcs);
  }, [pcs, pcsLoaded]);
  useEffect(() => {
    if (mode !== "computer-usage-timer") return;
    const id = setInterval(() => setPcTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [mode]);
  const pcSeconds = (pc: Pc) =>
    pc.accumulatedSec + (pc.startedAt !== null ? Math.max(0, Math.floor((Date.now() - pc.startedAt) / 1000)) : 0);

  // Clock
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    if (mode !== "digital-clock-world-clock") return;
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, [mode]);

  // Stopwatch & Countdown
  const [swAccumMs, setSwAccumMs] = useState(0);
  const [swStartedAt, setSwStartedAt] = useState<number | null>(null);
  const [cdTotalSec, setCdTotalSec] = useState(300);
  const [cdInputMin, setCdInputMin] = useState(5);
  const [cdEndsAt, setCdEndsAt] = useState<number | null>(null);
  const [cdRemainingSec, setCdRemainingSec] = useState(300);
  const [, setTimerTick] = useState(0);
  const swMs = swAccumMs + (swStartedAt !== null ? Date.now() - swStartedAt : 0);
  const swRun = swStartedAt !== null;
  const cdRun = cdEndsAt !== null;
  const cdSec = cdEndsAt !== null ? Math.max(0, Math.ceil((cdEndsAt - Date.now()) / 1000)) : cdRemainingSec;

  useEffect(() => {
    if (!swRun && !cdRun) return;
    const id = setInterval(() => {
      setTimerTick((t) => t + 1);
      if (cdEndsAt !== null && Date.now() >= cdEndsAt) {
        setCdEndsAt(null);
        setCdRemainingSec(0);
        setStatus("Countdown finished!");
      }
    }, 200);
    return () => clearInterval(id);
  }, [swRun, cdRun, cdEndsAt]);

  // Timezone converter
  const [tzInput, setTzInput] = useState("2026-12-15T12:00");
  const [targetTz, setTargetTz] = useState("America/New_York");

  // File size converter
  const [fsVal, setFsVal] = useState(10);
  const [fsUnit, setFsUnit] = useState<"B" | "KB" | "MB" | "GB" | "TB">("MB");

  // ZIP
  const [zipFiles, setZipFiles] = useState<File[]>([]);
  const [extractedEntries, setExtractedEntries] = useState<Array<{ name: string; blob: Blob }>>([]);

  // File Hash & Inspector
  const [inspectedFile, setInspectedFile] = useState<{ name: string; size: number; type: string; sha256: string; sha1: string } | null>(null);

  // TTS & STT
  const [speechText, setSpeechText] = useState("Welcome to Cyber Cafe Tools. How can we help you today?");
  const [listening, setListening] = useState(false);
  const [speechLang, setSpeechLang] = useState<"en-IN" | "hi-IN">("en-IN");
  const [recRef] = useState<{ current: any }>({ current: null });
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Speed Test
  const [speedMbps, setSpeedMbps] = useState<string | null>(null);
  const [pingMs, setPingMs] = useState<number | null>(null);
  const [speedDetail, setSpeedDetail] = useState("");
  const [testingSpeed, setTestingSpeed] = useState(false);

  // Notepad
  const [note, setNote] = useState("");
  const [noteLoaded, setNoteLoaded] = useState(false);
  const [noteSaved, setNoteSaved] = useState(true);
  useEffect(() => {
    try {
      setNote(localStorage.getItem("cct_notepad") || "");
    } catch {}
    setNoteLoaded(true);
  }, []);
  useEffect(() => {
    if (!noteLoaded) return;
    try {
      localStorage.setItem("cct_notepad", note);
      setNoteSaved(true);
    } catch {
      setNoteSaved(false);
    }
  }, [note, noteLoaded]);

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

      {mode === "printing-cost-calculator" && (() => {
        const vals = [bwPages, bwRate, colorPages, colorRate, lamCount, lamRate, spiralCount, spiralRate];
        const valid = vals.every((v) => Number.isFinite(v) && v >= 0);
        const total = bwPages * bwRate + colorPages * colorRate + lamCount * lamRate + spiralCount * spiralRate;
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div><label className="font-semibold block mb-1">B/W Pages</label><input type="number" value={bwPages} onChange={(e) => setBwPages(Number(e.target.value))} className="w-full px-3 py-2 rounded border" /></div>
              <div><label className="font-semibold block mb-1">B/W Rate (₹)</label><input type="number" value={bwRate} onChange={(e) => setBwRate(Number(e.target.value))} className="w-full px-3 py-2 rounded border" /></div>
              <div><label className="font-semibold block mb-1">Color Pages</label><input type="number" value={colorPages} onChange={(e) => setColorPages(Number(e.target.value))} className="w-full px-3 py-2 rounded border" /></div>
              <div><label className="font-semibold block mb-1">Color Rate (₹)</label><input type="number" value={colorRate} onChange={(e) => setColorRate(Number(e.target.value))} className="w-full px-3 py-2 rounded border" /></div>
              <div><label className="font-semibold block mb-1">Lamination Qty</label><input type="number" min={0} value={lamCount} onChange={(e) => setLamCount(Number(e.target.value))} className="w-full px-3 py-2 rounded border" /></div>
              <div><label className="font-semibold block mb-1">Lamination Rate (₹)</label><input type="number" min={0} value={lamRate} onChange={(e) => setLamRate(Number(e.target.value))} className="w-full px-3 py-2 rounded border" /></div>
              <div><label className="font-semibold block mb-1">Spiral Binding Qty</label><input type="number" min={0} value={spiralCount} onChange={(e) => setSpiralCount(Number(e.target.value))} className="w-full px-3 py-2 rounded border" /></div>
              <div><label className="font-semibold block mb-1">Spiral Rate (₹)</label><input type="number" min={0} value={spiralRate} onChange={(e) => setSpiralRate(Number(e.target.value))} className="w-full px-3 py-2 rounded border" /></div>
            </div>
            {valid ? (
              <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0] text-center">
                <div className="text-2xl font-extrabold text-[#047857]">Total Estimate: ₹{total.toFixed(2)}</div>
                <div className="text-[11px] text-[#059669] mt-1">B/W ₹{(bwPages * bwRate).toFixed(2)} • Color ₹{(colorPages * colorRate).toFixed(2)} • Lamination ₹{(lamCount * lamRate).toFixed(2)} • Spiral ₹{(spiralCount * spiralRate).toFixed(2)}</div>
              </div>
            ) : (
              <div className="p-3 rounded-[10px] bg-[#FEF2F2] border border-[#FECACA] text-xs font-semibold text-[#DC2626]">Quantities and rates cannot be negative.</div>
            )}
          </div>
        );
      })()}

      {mode === "paper-size-margin-calculator" && (() => {
        const [mmW, mmH] = PAPER_SIZES_MM[paperKey];
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <select value={paperKey} onChange={(e) => setPaperKey(e.target.value)} className="px-3 py-2 rounded-[10px] border text-xs font-bold">
                {Object.keys(PAPER_SIZES_MM).map((k) => <option key={k} value={k}>{k}</option>)}
              </select>
              <select value={paperDpi} onChange={(e) => setPaperDpi(Number(e.target.value))} className="px-3 py-2 rounded-[10px] border text-xs font-bold">
                {[72, 150, 300, 600].map((d) => <option key={d} value={d}>{d} DPI</option>)}
              </select>
              <label className="text-xs font-bold flex items-center gap-1.5">Margin each side (mm)
                <input type="number" min={0} value={marginMm} onChange={(e) => setMarginMm(Number(e.target.value))} className="w-20 px-2 py-2 rounded-[10px] border text-xs" />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-[10px] bg-[#F8FAFC] border"><strong>Millimeters:</strong> {mmW} × {mmH} mm</div>
              <div className="p-3 rounded-[10px] bg-[#F8FAFC] border"><strong>Inches:</strong> {(mmW / 25.4).toFixed(2)} × {(mmH / 25.4).toFixed(2)} in</div>
              <div className="p-3 rounded-[10px] bg-[#ECFDF5] border border-[#A7F3D0]"><strong>Pixels @ {paperDpi} DPI:</strong> {Math.round((mmW / 25.4) * paperDpi)} × {Math.round((mmH / 25.4) * paperDpi)} px</div>
              <div className="p-3 rounded-[10px] bg-[#F8FAFC] border"><strong>Centimeters:</strong> {(mmW / 10).toFixed(2)} × {(mmH / 10).toFixed(2)} cm</div>
              <div className="p-3 rounded-[10px] bg-[#FFFBEB] border border-[#FDE68A] sm:col-span-2">
                <strong>Printable area with {marginMm} mm margin:</strong>{" "}
                {Number.isFinite(marginMm) && marginMm >= 0 && mmW - 2 * marginMm > 0 && mmH - 2 * marginMm > 0
                  ? `${(mmW - 2 * marginMm).toFixed(1)} × ${(mmH - 2 * marginMm).toFixed(1)} mm (${Math.round(((mmW - 2 * marginMm) / 25.4) * paperDpi)} × ${Math.round(((mmH - 2 * marginMm) / 25.4) * paperDpi)} px @ ${paperDpi} DPI)`
                  : <span className="text-[#DC2626] font-semibold">Margin is too large for this paper size.</span>}
              </div>
            </div>
          </div>
        );
      })()}

      {mode === "print-page-counter" && (
        <div className="space-y-4">
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#CBD5E1] rounded-[14px] p-6 cursor-pointer bg-[#F8FAFC]">
            <Upload className="w-6 h-6 text-[#059669] mb-1.5" />
            <span className="text-xs font-bold">{pdfFileName || "Upload PDF to Count Pages & Estimate Print Cost"}</span>
            <input
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                e.target.value = "";
                if (!f) return;
                setError("");
                setStatus("");
                try {
                  const doc = await PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true });
                  setPdfPageCount(doc.getPageCount());
                  setPdfFileName(f.name);
                } catch {
                  setPdfPageCount(null);
                  setPdfFileName("");
                  setError("Could not read this PDF. It may be corrupted, password-protected, or not a valid PDF file.");
                }
              }}
            />
          </label>
          <div className="flex flex-wrap gap-3 text-xs">
            <label className="font-semibold flex items-center gap-1.5">B/W rate ₹/page
              <input type="number" min={0} value={pageBwRate} onChange={(e) => setPageBwRate(Number(e.target.value))} className="w-20 px-2 py-1.5 rounded border" /></label>
            <label className="font-semibold flex items-center gap-1.5">Color rate ₹/page
              <input type="number" min={0} value={pageColorRate} onChange={(e) => setPageColorRate(Number(e.target.value))} className="w-20 px-2 py-1.5 rounded border" /></label>
          </div>
          {pdfPageCount !== null && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs">
              <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0]"><div className="text-xl font-extrabold text-[#047857]">{pdfPageCount}</div>Total Pages{pdfFileName ? ` — ${pdfFileName}` : ""}</div>
              <div className="p-4 rounded-[12px] bg-[#F8FAFC] border"><div className="text-xl font-extrabold">₹{(pdfPageCount * Math.max(0, pageBwRate || 0)).toFixed(2)}</div>B/W Print (@ ₹{pageBwRate}/pg)</div>
              <div className="p-4 rounded-[12px] bg-[#F8FAFC] border"><div className="text-xl font-extrabold">₹{(pdfPageCount * Math.max(0, pageColorRate || 0)).toFixed(2)}</div>Color Print (@ ₹{pageColorRate}/pg)</div>
            </div>
          )}
          <p className="text-[11px] text-[#64748B]">Counts every page in the PDF (single-side). For double-side printing, sheets needed ≈ pages ÷ 2.</p>
        </div>
      )}

      {mode === "cafe-income-expense-tracker" && (() => {
        const inc = ledger.filter((x) => x.type === "income").reduce((s, x) => s + x.amount, 0);
        const exp = ledger.filter((x) => x.type === "expense").reduce((s, x) => s + x.amount, 0);
        return (
          <div className="space-y-4">
            <LocalDataNote />
            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="p-3 rounded-[10px] bg-[#ECFDF5] border border-[#A7F3D0]"><div className="text-lg font-extrabold text-[#047857]">₹{inc}</div>Income (all entries)</div>
              <div className="p-3 rounded-[10px] bg-[#FEF2F2] border border-[#FECACA]"><div className="text-lg font-extrabold text-[#DC2626]">₹{exp}</div>Expense</div>
              <div className="p-3 rounded-[10px] bg-[#EFF6FF] border border-[#BFDBFE]"><div className="text-lg font-extrabold text-[#1D4ED8]">₹{inc - exp}</div>Net Profit</div>
            </div>
            <div className="flex flex-wrap gap-2">
              <select value={lType} onChange={(e) => setLType(e.target.value as any)} className="px-3 py-2 rounded border text-xs font-bold">
                <option value="income">Income (+)</option>
                <option value="expense">Expense (-)</option>
              </select>
              <input type="text" value={lDesc} onChange={(e) => setLDesc(e.target.value)} placeholder="Description" className="flex-1 px-3 py-2 rounded border text-xs" />
              <input type="number" value={lAmt} onChange={(e) => setLAmt(Number(e.target.value))} className="w-24 px-3 py-2 rounded border text-xs" />
              <button
                type="button"
                onClick={() => {
                  if (!lDesc.trim()) { setError("Enter a description for the entry."); return; }
                  if (!Number.isFinite(lAmt) || lAmt <= 0) { setError("Amount must be greater than 0."); return; }
                  setError("");
                  setLedger((p) => [{ id: Date.now(), type: lType, desc: lDesc.trim(), amount: lAmt, date: new Date().toISOString().slice(0, 10) }, ...p]);
                  setLDesc("");
                }}
                className="px-4 py-2 rounded bg-[#059669] text-white text-xs font-bold"
              >
                <Plus className="w-4 h-4 inline" /> Add
              </button>
            </div>
            {ledgerLoaded && ledger.length === 0 && <p className="text-xs text-[#64748B]">No entries yet. Add your first income or expense above.</p>}
            <div className="flex flex-wrap gap-2">
              <button type="button" disabled={!ledger.length} onClick={() => {
                const csv = "date,type,description,amount\n" + ledger.map((r) => `${r.date || ""},${r.type},"${r.desc.replace(/"/g, '""')}",${r.amount}`).join("\n");
                downloadBlob(new Blob([csv], { type: "text/csv;charset=utf-8" }), "cafe-ledger.csv");
              }} className="px-3 py-1.5 rounded bg-white border border-[#CBD5E1] text-xs font-bold disabled:opacity-50">Export CSV Backup</button>
              <button type="button" disabled={!ledger.length} onClick={() => { if (window.confirm("Delete ALL ledger entries? Export a CSV backup first if needed.")) setLedger([]); }} className="px-3 py-1.5 rounded bg-white border border-[#FECACA] text-[#DC2626] text-xs font-bold disabled:opacity-50">Clear All</button>
            </div>
            <div className="space-y-1.5 max-h-60 overflow-y-auto">
              {ledger.map((row) => (
                <div key={row.id} className="flex items-center justify-between p-2.5 rounded border text-xs">
                  <span><strong className={row.type === "income" ? "text-[#059669]" : "text-[#DC2626]"}>[{row.type.toUpperCase()}]</strong> {row.desc}{row.date ? <span className="text-[#94A3B8]"> • {row.date}</span> : null}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-bold">₹{row.amount}</span>
                    <button type="button" onClick={() => setLedger((p) => p.filter((x) => x.id !== row.id))} className="text-[#DC2626]"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {mode === "customer-token-queue-manager" && (
        <div className="space-y-4">
          <LocalDataNote />
          <div className="flex flex-wrap gap-2">
            <input type="text" value={tName} onChange={(e) => setTName(e.target.value)} placeholder="Customer Name" className="flex-1 px-3 py-2 rounded border text-xs" />
            <input type="text" value={tService} onChange={(e) => setTService(e.target.value)} placeholder="Service" className="px-3 py-2 rounded border text-xs" />
            <button
              type="button"
              onClick={() => {
                setTokens((p) => [...p, { num: nextToken, name: tName || "Customer", service: tService, done: false }]);
                setNextToken((n) => n + 1);
                setTName("");
              }}
              className="px-4 py-2 rounded bg-[#059669] text-white text-xs font-bold"
            >
              Issue Token #{nextToken}
            </button>
          </div>
          {tokensLoaded && tokens.length === 0 && <p className="text-xs text-[#64748B]">No tokens yet. Issue the first token above.</p>}
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={!tokens.some((t) => t.done)} onClick={() => setTokens((p) => p.filter((t) => !t.done))} className="px-3 py-1.5 rounded bg-white border border-[#CBD5E1] text-xs font-bold disabled:opacity-50">Clear Completed</button>
            <button type="button" onClick={() => { if (window.confirm("Reset token numbering back to 1 and clear the queue?")) { setTokens([]); setNextToken(1); } }} className="px-3 py-1.5 rounded bg-white border border-[#FECACA] text-[#DC2626] text-xs font-bold">Reset Queue &amp; Numbering</button>
          </div>
          <div className="space-y-2">
            {tokens.map((t) => (
              <div key={t.num} className={`flex items-center justify-between p-3 rounded-[10px] border text-xs ${t.done ? "bg-[#F8FAFC] opacity-60" : "bg-[#ECFDF5] border-[#A7F3D0]"}`}>
                <div><strong className="text-sm">#{t.num}</strong> — {t.name} ({t.service})</div>
                <button
                  type="button"
                  onClick={() => setTokens((p) => p.map((x) => (x.num === t.num ? { ...x, done: !x.done } : x)))}
                  className="px-3 py-1 rounded bg-white border font-bold"
                >
                  {t.done ? "Reopen" : "Mark Done"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === "printing-job-order-register" && (
        <div className="space-y-4">
          <LocalDataNote />
          <div className="flex flex-wrap gap-2">
            <input type="text" value={jCust} onChange={(e) => setJCust(e.target.value)} placeholder="Customer" className="px-3 py-2 rounded border text-xs" />
            <input type="text" value={jTask} onChange={(e) => setJTask(e.target.value)} placeholder="Print / Form Job" className="flex-1 px-3 py-2 rounded border text-xs" />
            <input type="number" value={jFee} onChange={(e) => setJFee(Number(e.target.value))} className="w-20 px-3 py-2 rounded border text-xs" />
            <button
              type="button"
              onClick={() => {
                if (!jTask.trim()) { setError("Enter the job details."); return; }
                if (!Number.isFinite(jFee) || jFee < 0) { setError("Fee cannot be negative."); return; }
                setError("");
                setJobs((p) => [{ id: Date.now(), customer: jCust.trim() || "Walk-in", task: jTask.trim(), fee: jFee, paid: false }, ...p]);
                setJTask("");
              }}
              className="px-4 py-2 rounded bg-[#059669] text-white text-xs font-bold"
            >
              Add Job
            </button>
          </div>
          {jobsLoaded && jobs.length === 0 && <p className="text-xs text-[#64748B]">No jobs yet. Add a print/form job above.</p>}
          {jobs.length > 0 && (
            <p className="text-xs font-bold text-[#475569]">Pending amount: ₹{jobs.filter((j) => !j.paid).reduce((s2, j) => s2 + j.fee, 0)} • Collected: ₹{jobs.filter((j) => j.paid).reduce((s2, j) => s2 + j.fee, 0)}</p>
          )}
          <div className="space-y-2">
            {jobs.map((j) => (
              <div key={j.id} className="flex items-center justify-between p-3 rounded border text-xs">
                <div><strong>{j.customer}</strong>: {j.task} — <strong>₹{j.fee}</strong></div>
                <button
                  type="button"
                  onClick={() => setJobs((p) => p.map((x) => (x.id === j.id ? { ...x, paid: !x.paid } : x)))}
                  className={`px-3 py-1 rounded font-bold ${j.paid ? "bg-[#ECFDF5] text-[#047857]" : "bg-[#FEF2F2] text-[#DC2626]"}`}
                >
                  {j.paid ? "PAID" : "PENDING"}
                </button>
                <button type="button" aria-label="Delete job" onClick={() => setJobs((p) => p.filter((x) => x.id !== j.id))} className="text-[#DC2626]"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === "computer-usage-timer" && (
        <div className="space-y-4">
          <LocalDataNote />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {pcs.map((pc) => {
              const secsTotal = pcSeconds(pc);
              const hrs = Math.floor(secsTotal / 3600);
              const mins = Math.floor((secsTotal % 3600) / 60);
              const secs = secsTotal % 60;
              const bill = (secsTotal / 3600) * pc.rateHr;
              const running = pc.startedAt !== null;
              return (
                <div key={pc.id} className="p-4 rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] space-y-3 text-center">
                  <div className="font-extrabold text-sm flex items-center justify-center gap-1.5">
                    {pc.name} • ₹
                    <input
                      type="number" min={0} value={pc.rateHr} aria-label={`${pc.name} rate per hour`}
                      onChange={(e) => setPcs((prev) => prev.map((x) => (x.id === pc.id ? { ...x, rateHr: Math.max(0, Number(e.target.value) || 0) } : x)))}
                      className="w-16 px-1.5 py-0.5 rounded border text-xs text-center"
                    />/hr
                  </div>
                  <div className="text-2xl font-mono font-extrabold text-[#047857]">
                    {hrs > 0 ? `${hrs}:` : ""}{String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
                  </div>
                  <div className="text-xs font-bold">Bill: ₹{bill.toFixed(2)}{running ? " (running)" : ""}</div>
                  <div className="flex justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPcs((prev) => prev.map((x) => x.id !== pc.id ? x : running
                        ? { ...x, accumulatedSec: pcSeconds(x), startedAt: null }
                        : { ...x, startedAt: Date.now() }))}
                      className="px-3 py-1.5 rounded bg-[#059669] text-white text-xs font-bold"
                    >
                      {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => { if (secsTotal === 0 || window.confirm(`Reset ${pc.name} timer? Current bill ₹${bill.toFixed(2)} will be cleared.`)) setPcs((prev) => prev.map((x) => (x.id === pc.id ? { ...x, accumulatedSec: 0, startedAt: null } : x))); }}
                      className="px-3 py-1.5 rounded bg-white border text-xs font-bold"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-[#64748B]">Timers use real clock time and keep running across page refreshes on this browser. Bill is pro-rata per second — round up to your minimum charge as per shop policy.</p>
        </div>
      )}

      {mode === "digital-clock-world-clock" && (
        <div className="space-y-4">
          <div className="p-6 rounded-[14px] bg-[#0F172A] text-white text-center">
            <div className="text-xs uppercase tracking-widest text-[#A2F1E6]">India Standard Time (IST)</div>
            <div className="text-3xl sm:text-5xl font-mono font-extrabold mt-2">
              {now.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" })}
            </div>
            <div className="text-xs text-slate-300 mt-1">{now.toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long", year: "numeric" })}</div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {[
              ["London", "Europe/London"],
              ["New York", "America/New_York"],
              ["Dubai", "Asia/Dubai"],
              ["Tokyo", "Asia/Tokyo"],
            ].map(([lbl, tz]) => (
              <div key={tz} className="p-3 rounded-[10px] bg-[#F8FAFC] border text-center">
                <div className="font-bold text-[#64748B]">{lbl}</div>
                <div className="text-sm font-mono font-extrabold text-[#0F172A] mt-1">
                  {now.toLocaleTimeString("en-US", { timeZone: tz, timeZoneName: "short" })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === "stopwatch-countdown-timer" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-[12px] border bg-[#F8FAFC] text-center space-y-3">
            <div className="text-xs font-bold uppercase text-[#64748B]">Stopwatch</div>
            <div className="text-3xl font-mono font-extrabold text-[#047857]">{(swMs / 1000).toFixed(1)}s</div>
            <div className="flex justify-center gap-2">
              <button type="button" onClick={() => { if (swRun) { setSwAccumMs(swMs); setSwStartedAt(null); } else setSwStartedAt(Date.now()); }} className="px-4 py-2 rounded bg-[#059669] text-white text-xs font-bold">{swRun ? "Pause" : "Start"}</button>
              <button type="button" onClick={() => { setSwStartedAt(null); setSwAccumMs(0); }} className="px-4 py-2 rounded bg-white border text-xs font-bold">Reset</button>
            </div>
          </div>
          <div className="p-5 rounded-[12px] border bg-[#F8FAFC] text-center space-y-3">
            <div className="text-xs font-bold uppercase text-[#64748B]">Countdown Timer</div>
            <div className="text-3xl font-mono font-extrabold text-[#1D4ED8]">{Math.floor(cdSec / 60)}:{String(cdSec % 60).padStart(2, "0")}</div>
            <div className="flex justify-center items-center gap-2">
              <input type="number" min={1} max={1440} value={cdInputMin} onChange={(e) => setCdInputMin(Number(e.target.value))} aria-label="Countdown minutes" className="w-20 px-2 py-2 rounded border text-xs text-center" />
              <span className="text-xs font-bold">min</span>
              <button type="button" onClick={() => {
                const mins = Math.min(1440, Math.max(1, Math.floor(cdInputMin) || 5));
                setCdTotalSec(mins * 60);
                setCdRemainingSec(mins * 60);
                setCdEndsAt(null);
                setStatus("");
              }} className="px-3 py-2 rounded bg-white border text-xs font-bold">Set</button>
            </div>
            <div className="flex justify-center gap-2">
              <button type="button" onClick={() => {
                if (cdRun) { setCdRemainingSec(cdSec); setCdEndsAt(null); }
                else if (cdRemainingSec > 0) { setStatus(""); setCdEndsAt(Date.now() + cdRemainingSec * 1000); }
              }} className="px-4 py-2 rounded bg-[#1D4ED8] text-white text-xs font-bold">{cdRun ? "Pause" : "Start"}</button>
              <button type="button" onClick={() => { setCdEndsAt(null); setCdRemainingSec(cdTotalSec); setStatus(""); }} className="px-4 py-2 rounded bg-white border text-xs font-bold">Reset</button>
            </div>
          </div>
        </div>
      )}

      {mode === "timezone-converter" && (() => {
        const parsed = tzInput ? new Date(tzInput) : null;
        const valid = parsed !== null && !Number.isNaN(parsed.getTime());
        const localTz = mounted ? Intl.DateTimeFormat().resolvedOptions().timeZone : "your device timezone";
        return (
          <div className="space-y-4">
            <p className="text-[11px] text-[#64748B]">Enter a date/time in <strong>your device timezone ({localTz})</strong>; it is converted to the selected timezone below. India time (Asia/Kolkata) is always shown for reference.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input type="datetime-local" value={tzInput} onChange={(e) => setTzInput(e.target.value)} className="px-3 py-2 rounded-[10px] border text-xs" />
              <select value={targetTz} onChange={(e) => setTargetTz(e.target.value)} className="px-3 py-2 rounded-[10px] border text-xs font-bold">
                <option value="Asia/Kolkata">India (IST)</option>
                <option value="America/New_York">New York</option>
                <option value="Europe/London">London</option>
                <option value="Asia/Dubai">Dubai</option>
                <option value="Asia/Singapore">Singapore</option>
                <option value="Asia/Tokyo">Tokyo</option>
                <option value="Australia/Sydney">Sydney</option>
              </select>
            </div>
            {valid ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center text-sm font-bold">
                <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857]">
                  {targetTz}: {parsed.toLocaleString("en-IN", { timeZone: targetTz, dateStyle: "medium", timeStyle: "short" })}
                </div>
                <div className="p-4 rounded-[12px] bg-[#F8FAFC] border text-[#0F172A]">
                  India (IST): {parsed.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })}
                </div>
              </div>
            ) : (
              <div className="p-3 rounded-[10px] bg-[#FEF2F2] border border-[#FECACA] text-xs font-semibold text-[#DC2626]">Select a valid date and time.</div>
            )}
          </div>
        );
      })()}

      {mode === "holiday-calendar" && (
        <div className="space-y-4">
          <p className="text-[11px] text-[#92400E] bg-[#FFFBEB] border border-[#FDE68A] rounded-[8px] px-3 py-2">
            Selected major Indian holidays for <strong>2026</strong> only — this is not the complete official
            gazetted/restricted holiday list, and state holidays differ. Festival dates that depend on moon
            sighting (e.g. Eid) are tentative. Verify with the official source (DoPT / your state government
            holiday list) before planning closures or appointments.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {INDIAN_HOLIDAYS.map((h) => {
              const d = new Date(h.date + "T00:00:00");
              return (
                <div key={h.date} className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0] text-xs">
                  <div className="font-bold text-[#059669]">
                    {d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} • {d.toLocaleDateString("en-IN", { weekday: "long" })}
                  </div>
                  <div className="font-extrabold text-[#0F172A] mt-0.5">{h.name}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {mode === "file-size-converter" && (() => {
        const mult: Record<string, number> = { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3, TB: 1024 ** 4 };
        const fsValid = Number.isFinite(fsVal) && fsVal >= 0;
        const bytes = fsValid ? fsVal * mult[fsUnit] : 0;
        return (
          <div className="space-y-4">
            <div className="flex gap-2">
              <input type="number" value={fsVal} onChange={(e) => setFsVal(Number(e.target.value))} className="px-3 py-2 rounded border text-xs w-40" />
              <select value={fsUnit} onChange={(e) => setFsUnit(e.target.value as any)} className="px-3 py-2 rounded border text-xs font-bold">
                {["B", "KB", "MB", "GB", "TB"].map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
            {!fsValid && <div className="p-3 rounded-[10px] bg-[#FEF2F2] border border-[#FECACA] text-xs font-semibold text-[#DC2626]">File size cannot be negative.</div>}
            {fsValid && <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
              {Object.entries(mult).map(([u, m]) => (
                <div key={u} className="p-3 rounded bg-[#F8FAFC] border"><strong>{u}:</strong> {Number((bytes / m).toPrecision(6)).toLocaleString("en-IN")}</div>
              ))}
            </div>}
            <p className="text-[11px] text-[#64748B]">Uses binary units (1 KB = 1024 bytes, as shown by Windows). Storage makers often use decimal (1 GB = 1000 MB), so a “64 GB” pen drive shows ~59.6 GB here.</p>
          </div>
        );
      })()}

      {mode === "zip-creator-extractor" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-[12px] border bg-[#F8FAFC] space-y-3">
            <h3 className="text-xs font-bold">Create ZIP Archive</h3>
            <input type="file" multiple onChange={(e) => { setZipFiles(Array.from(e.target.files || [])); setError(""); }} className="text-xs" />
            {zipFiles.length > 0 && (
              <p className="text-[11px] text-[#475569]">{zipFiles.length} file(s), {(zipFiles.reduce((sum, f) => sum + f.size, 0) / 1048576).toFixed(2)} MB total. Files with the same name are renamed (name-1, name-2…) instead of overwriting.</p>
            )}
            <button
              type="button"
              disabled={!zipFiles.length}
              onClick={async () => {
                setError("");
                try {
                  const zip = new JSZip();
                  const used = new Set<string>();
                  for (const f of zipFiles) {
                    let name = f.name;
                    if (used.has(name)) {
                      const dot = name.lastIndexOf(".");
                      const base = dot > 0 ? name.slice(0, dot) : name;
                      const ext = dot > 0 ? name.slice(dot) : "";
                      let k = 1;
                      while (used.has(`${base}-${k}${ext}`)) k++;
                      name = `${base}-${k}${ext}`;
                    }
                    used.add(name);
                    zip.file(name, await f.arrayBuffer());
                  }
                  const blob = await zip.generateAsync({ type: "blob" });
                  downloadBlob(blob, "archive.zip");
                  setStatus(`Created archive.zip with ${zipFiles.length} file(s)!`);
                } catch {
                  setError("Could not create the ZIP. Very large files may exceed browser memory — try fewer/smaller files.");
                }
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#059669] text-white text-xs font-bold disabled:opacity-50"
            >
              <Download className="w-4 h-4" /> Download ZIP
            </button>
          </div>
          <div className="p-4 rounded-[12px] border bg-[#F8FAFC] space-y-3">
            <h3 className="text-xs font-bold">Extract ZIP Archive</h3>
            <input
              type="file"
              accept=".zip"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                e.target.value = "";
                if (!f) return;
                setError("");
                setStatus("");
                try {
                  const zip = await JSZip.loadAsync(await f.arrayBuffer());
                  const entries = Object.entries(zip.files).filter(([, entry]) => !entry.dir);
                  if (entries.length > 1000) {
                    setError(`This ZIP contains ${entries.length} files — too many to extract safely in the browser. Use a desktop extractor.`);
                    return;
                  }
                  const items: Array<{ name: string; blob: Blob }> = [];
                  for (const [name, entry] of entries) {
                    items.push({ name, blob: await entry.async("blob") });
                  }
                  setExtractedEntries(items);
                  setStatus(items.length ? `Found ${items.length} file(s) in ${f.name}.` : "This ZIP contains no files.");
                } catch {
                  setExtractedEntries([]);
                  setError("Could not open this ZIP. It may be corrupted, password-protected, or not a valid ZIP file.");
                }
              }}
              className="text-xs"
            />
            <div className="space-y-1 max-h-40 overflow-y-auto">
              {extractedEntries.map((en) => (
                <div key={en.name} className="flex justify-between items-center text-xs bg-white p-2 rounded border">
                  <span className="truncate">{en.name} <span className="text-[#94A3B8]">({(en.blob.size / 1024).toFixed(1)} KB)</span></span>
                  <button type="button" onClick={() => downloadBlob(en.blob, en.name.split("/").pop() || "file")} className="text-[#059669] font-bold">Download</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {mode === "file-inspector-hash" && (
        <div className="space-y-4">
          <input
            type="file"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (!f) return;
              setError("");
              if (!window.isSecureContext || !crypto?.subtle) {
                setError("File hashing needs a secure (HTTPS) connection in this browser.");
                return;
              }
              try {
                const buf = await f.arrayBuffer();
                const toHex = (ab: ArrayBuffer) => Array.from(new Uint8Array(ab)).map((b) => b.toString(16).padStart(2, "0")).join("");
                const sha256 = toHex(await crypto.subtle.digest("SHA-256", buf));
                const sha1 = toHex(await crypto.subtle.digest("SHA-1", buf));
                setInspectedFile({ name: f.name, size: f.size, type: f.type || "unknown", sha256, sha1 });
              } catch {
                setInspectedFile(null);
                setError("Could not hash this file. Very large files may exceed browser memory.");
              }
            }}
            className="text-xs"
          />
          {inspectedFile && (
            <div className="p-4 rounded-[12px] bg-[#F8FAFC] border text-xs space-y-2 font-mono break-all">
              <div><strong>Name:</strong> {inspectedFile.name} ({inspectedFile.size} bytes)</div>
              <div><strong>MIME:</strong> {inspectedFile.type}</div>
              <div><strong>SHA-256:</strong> {inspectedFile.sha256}</div>
              <div><strong>SHA-1 (legacy, not for security):</strong> {inspectedFile.sha1}</div>
              <button type="button" onClick={async () => {
                try { await navigator.clipboard.writeText(inspectedFile.sha256); setStatus("SHA-256 copied!"); }
                catch { setError("Copy failed — select the hash and copy manually."); }
              }} className="px-3 py-1.5 rounded bg-[#059669] text-white font-sans font-bold">Copy SHA-256</button>
            </div>
          )}
        </div>
      )}

      {mode === "text-to-speech-stt" && (
        <div className="space-y-4">
          <textarea rows={5} value={speechText} onChange={(e) => setSpeechText(e.target.value)} className="w-full p-3 rounded-[10px] border text-xs" />
          <div className="flex flex-wrap items-center gap-2">
            <label className="text-xs font-bold flex items-center gap-1.5">Language
              <select value={speechLang} onChange={(e) => setSpeechLang(e.target.value as "en-IN" | "hi-IN")} className="px-2 py-1.5 rounded border text-xs font-bold">
                <option value="en-IN">English (India)</option>
                <option value="hi-IN">Hindi (हिन्दी)</option>
              </select>
            </label>
            <button
              type="button"
              onClick={() => {
                setError("");
                if (!("speechSynthesis" in window)) {
                  setError("Text-to-Speech is not supported in this browser. Try Chrome or Edge.");
                  return;
                }
                if (!speechText.trim()) {
                  setError("Type some text first, then press Speak.");
                  return;
                }
                window.speechSynthesis.cancel();
                const utter = new SpeechSynthesisUtterance(speechText);
                utter.lang = speechLang;
                utter.onerror = () => setError("Speech playback failed in this browser.");
                window.speechSynthesis.speak(utter);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#059669] text-white text-xs font-bold"
            >
              <Volume2 className="w-4 h-4" /> Speak Text
            </button>
            <button
              type="button"
              onClick={() => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); }}
              className="px-4 py-2 rounded bg-white border border-[#CBD5E1] text-xs font-bold"
            >
              Stop Speaking
            </button>
            <button
              type="button"
              onClick={() => {
                setError("");
                if (listening && recRef.current) {
                  recRef.current.stop();
                  return;
                }
                const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
                if (!SR) {
                  setError("Speech-to-Text is not supported in this browser. Use Chrome or Edge, and allow microphone access.");
                  return;
                }
                const rec = new SR();
                recRef.current = rec;
                rec.lang = speechLang;
                rec.interimResults = false;
                rec.onresult = (ev: any) => {
                  const transcript = Array.from(ev.results).map((r: any) => r[0].transcript).join(" ");
                  setSpeechText((prev) => (prev.trim() ? prev.trim() + " " + transcript : transcript));
                };
                rec.onerror = (ev: any) => {
                  setListening(false);
                  setError(
                    ev?.error === "not-allowed"
                      ? "Microphone access was blocked. Allow mic permission for this site in the browser address bar, then try again."
                      : ev?.error === "no-speech"
                        ? "No speech detected. Try again and speak clearly near the microphone."
                        : "Speech recognition failed (" + (ev?.error || "unknown error") + "). Check mic and internet connection."
                  );
                };
                rec.onend = () => setListening(false);
                setListening(true);
                try { rec.start(); } catch { setListening(false); }
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0F172A] text-white text-xs font-bold"
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              {listening ? "Stop Listening" : "Dictate via Mic"}
            </button>
          </div>
          <p className="text-[11px] text-[#64748B]">Voices depend on your device/browser; Hindi speech needs a Hindi voice installed. Dictation in Chrome sends audio to Google&apos;s speech service for recognition.</p>
        </div>
      )}

      {mode === "device-screen-browser-info" && (
        mounted ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded bg-[#F8FAFC] border"><strong>Screen:</strong> {window.screen.width} × {window.screen.height} px</div>
            <div className="p-3 rounded bg-[#F8FAFC] border"><strong>Browser Window:</strong> {window.innerWidth} × {window.innerHeight} px</div>
            <div className="p-3 rounded bg-[#F8FAFC] border"><strong>Pixel Ratio (DPR):</strong> {window.devicePixelRatio}x</div>
            <div className="p-3 rounded bg-[#F8FAFC] border"><strong>Language:</strong> {navigator.language}</div>
            <div className="p-3 rounded bg-[#F8FAFC] border"><strong>Timezone:</strong> {Intl.DateTimeFormat().resolvedOptions().timeZone}</div>
            <div className="p-3 rounded bg-[#F8FAFC] border"><strong>Online:</strong> {navigator.onLine ? "Yes" : "No (offline)"} • <strong>CPU Cores:</strong> {navigator.hardwareConcurrency || "unknown"} • <strong>Touch Points:</strong> {navigator.maxTouchPoints}</div>
            <div className="p-3 rounded bg-[#F8FAFC] border sm:col-span-2 break-all"><strong>User Agent:</strong> {navigator.userAgent}</div>
          </div>
        ) : (
          <p className="text-xs text-[#64748B]">Reading device information…</p>
        )
      )}

      {mode === "internet-speed-test" && (
        <div className="space-y-4 text-center">
          <p className="text-[11px] text-[#64748B] max-w-xl mx-auto">
            This test measures latency and download speed <strong>between your device and this
            website&apos;s server</strong> — an estimate of your connection speed, not a certified
            ISP speed test. Results vary with server load, Wi-Fi signal and other downloads.
            The download part transfers about 1.3 MB per round (up to ~5 MB on fast connections),
            which counts towards your data usage.
          </p>
          <button
            type="button"
            disabled={testingSpeed}
            onClick={async () => {
              setTestingSpeed(true);
              setError("");
              setStatus("");
              setSpeedMbps(null);
              setPingMs(null);
              setSpeedDetail("");
              try {
                if (!navigator.onLine) throw new Error("offline");
                // 1) Latency: median of 5 small no-store requests (full round trip).
                const samples: number[] = [];
                for (let i = 0; i < 5; i++) {
                  const t0 = performance.now();
                  const res = await fetch(`/favicon.ico?latency=${Date.now()}-${i}`, { cache: "no-store" });
                  if (!res.ok) throw new Error("latency request failed");
                  await res.blob();
                  samples.push(performance.now() - t0);
                }
                samples.sort((a, b) => a - b);
                const median = Math.round(samples[Math.floor(samples.length / 2)]);
                setPingMs(median);

                // 2) Download throughput: fetch a ~1.3 MB same-origin file repeatedly
                // (no-store) until at least ~1.5s of transfer is measured (max 4 rounds),
                // so fast connections are not measured on a single tiny sample.
                let totalBytes = 0;
                let rounds = 0;
                const dlStart = performance.now();
                while (rounds < 4) {
                  const res = await fetch(`/pdf.worker.min.mjs?speed=${Date.now()}-${rounds}`, { cache: "no-store" });
                  if (!res.ok) throw new Error("download request failed");
                  const blob = await res.blob();
                  totalBytes += blob.size;
                  rounds++;
                  if ((performance.now() - dlStart) / 1000 >= 1.5) break;
                }
                const sec = (performance.now() - dlStart) / 1000;
                if (sec <= 0 || totalBytes === 0) throw new Error("empty download");
                const mbps = (totalBytes * 8) / (sec * 1e6);
                setSpeedMbps(mbps.toFixed(2));
                setSpeedDetail(
                  `Downloaded ${(totalBytes / 1048576).toFixed(2)} MB in ${sec.toFixed(2)}s (${rounds} round${rounds === 1 ? "" : "s"}). Latency is the median of 5 small requests (min ${Math.round(samples[0])} ms).`
                );
              } catch (e: any) {
                setSpeedMbps(null);
                setPingMs(null);
                setError(
                  e?.message === "offline"
                    ? "You appear to be offline. Connect to the internet and try again."
                    : "Speed test failed — the server could not be reached. Check your connection and try again. No result was recorded."
                );
              } finally {
                setTestingSpeed(false);
              }
            }}
            className="px-6 py-3 rounded-[10px] bg-[#059669] text-white text-xs font-bold disabled:opacity-60"
          >
            {testingSpeed ? "Testing…" : "Run Speed & Latency Test"}
          </button>
          {(speedMbps !== null || pingMs !== null) && (
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto text-xs">
              <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0]">
                <div className="text-xl font-extrabold text-[#047857]">{speedMbps !== null ? `${speedMbps} Mbps` : "—"}</div>
                Download (to this site&apos;s server)
              </div>
              <div className="p-4 rounded-[12px] bg-[#F8FAFC] border">
                <div className="text-xl font-extrabold">{pingMs !== null ? `${pingMs} ms` : "—"}</div>
                Latency (median)
              </div>
            </div>
          )}
          {speedDetail && <p className="text-[11px] text-[#64748B]">{speedDetail}</p>}
        </div>
      )}

      {mode === "online-notepad" && (
        <div className="space-y-3">
          <textarea
            rows={14}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Start typing... Your notes are auto-saved in your browser."
            className="w-full p-4 rounded-[12px] border border-[#CBD5E1] text-sm"
          />
          <LocalDataNote />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => downloadBlob(new Blob([note], { type: "text/plain;charset=utf-8" }), "notepad.txt")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
            >
              <Download className="w-4 h-4" /> Download .TXT
            </button>
            <button
              type="button"
              disabled={!note}
              onClick={() => { if (window.confirm("Clear the whole note? This cannot be undone.")) setNote(""); }}
              className="px-4 py-2 rounded-[10px] bg-white border border-[#FECACA] text-[#DC2626] text-xs font-bold disabled:opacity-50"
            >
              Clear Note
            </button>
            <span className="text-[11px] font-semibold text-[#64748B]">
              {note.length} characters • {noteSaved ? "Auto-saved in this browser" : "Could not save (browser storage full/blocked) — download a copy now"}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
