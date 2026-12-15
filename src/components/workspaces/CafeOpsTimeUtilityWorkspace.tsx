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

  // Paper size
  const [paperKey, setPaperKey] = useState("A4");
  const [paperDpi, setPaperDpi] = useState(300);

  // Print page counter
  const [pdfPageCount, setPdfPageCount] = useState<number | null>(null);
  const [pdfFileName, setPdfFileName] = useState("");

  // Income / Expense Tracker
  const [ledger, setLedger] = useState<Array<{ id: number; type: "income" | "expense"; desc: string; amount: number }>>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("cct_ledger");
        if (saved) return JSON.parse(saved);
      } catch {}
    }
    return [
      { id: 1, type: "income", desc: "Passport Photos & Printouts", amount: 450 },
      { id: 2, type: "expense", desc: "A4 Paper Ream", amount: 260 },
    ];
  });
  const [lType, setLType] = useState<"income" | "expense">("income");
  const [lDesc, setLDesc] = useState("");
  const [lAmt, setLAmt] = useState(100);

  useEffect(() => {
    try {
      localStorage.setItem("cct_ledger", JSON.stringify(ledger));
    } catch {}
  }, [ledger]);

  // Token Queue
  const [tokens, setTokens] = useState<Array<{ num: number; name: string; service: string; done: boolean }>>([
    { num: 101, name: "Walk-in Customer", service: "Aadhaar Print", done: false },
  ]);
  const [nextToken, setNextToken] = useState(102);
  const [tName, setTName] = useState("");
  const [tService, setTService] = useState("Online Form");

  // Job Order Register
  const [jobs, setJobs] = useState<Array<{ id: number; customer: string; task: string; fee: number; paid: boolean }>>([
    { id: 1, customer: "Suresh", task: "20 Color Prints + Spiral", fee: 230, paid: false },
  ]);
  const [jCust, setJCust] = useState("");
  const [jTask, setJTask] = useState("");
  const [jFee, setJFee] = useState(50);

  // Computer Usage Timer
  const [pcs, setPcs] = useState([
    { id: 1, name: "PC-1", seconds: 0, running: false, rateHr: 40 },
    { id: 2, name: "PC-2", seconds: 0, running: false, rateHr: 40 },
    { id: 3, name: "PC-3", seconds: 0, running: false, rateHr: 40 },
  ]);

  useEffect(() => {
    if (mode !== "computer-usage-timer") return;
    const id = setInterval(() => {
      setPcs((prev) => prev.map((p) => (p.running ? { ...p, seconds: p.seconds + 1 } : p)));
    }, 1000);
    return () => clearInterval(id);
  }, [mode]);

  // Clock
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    if (mode !== "digital-clock-world-clock") return;
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, [mode]);

  // Stopwatch & Countdown
  const [swMs, setSwMs] = useState(0);
  const [swRun, setSwRun] = useState(false);
  const [cdSec, setCdSec] = useState(300);
  const [cdRun, setCdRun] = useState(false);

  useEffect(() => {
    if (!swRun) return;
    const id = setInterval(() => setSwMs((m) => m + 100), 100);
    return () => clearInterval(id);
  }, [swRun]);

  useEffect(() => {
    if (!cdRun) return;
    if (cdSec <= 0) {
      setCdRun(false);
      return;
    }
    const id = setTimeout(() => setCdSec((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [cdRun, cdSec]);

  // Timezone converter
  const [tzInput, setTzInput] = useState("2026-12-15T12:00");
  const [targetTz, setTargetTz] = useState("America/New_York");

  // File size converter
  const [fsVal, setFsVal] = useState(10);
  const [fsUnit, setFsUnit] = useState<"B" | "KB" | "MB" | "GB">("MB");

  // ZIP
  const [zipFiles, setZipFiles] = useState<File[]>([]);
  const [extractedEntries, setExtractedEntries] = useState<Array<{ name: string; blob: Blob }>>([]);

  // File Hash & Inspector
  const [inspectedFile, setInspectedFile] = useState<{ name: string; size: number; type: string; sha256: string; sha1: string } | null>(null);

  // TTS & STT
  const [speechText, setSpeechText] = useState("Welcome to Cyber Cafe Tools. How can we help you today?");
  const [listening, setListening] = useState(false);

  // Speed Test
  const [speedMbps, setSpeedMbps] = useState<string | null>(null);
  const [pingMs, setPingMs] = useState<number | null>(null);
  const [testingSpeed, setTestingSpeed] = useState(false);

  // Notepad
  const [note, setNote] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("cct_notepad") || "";
    return "";
  });
  useEffect(() => {
    try {
      localStorage.setItem("cct_notepad", note);
    } catch {}
  }, [note]);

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
        const total = bwPages * bwRate + colorPages * colorRate + lamCount * lamRate + spiralCount * 40;
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div><label className="font-semibold block mb-1">B/W Pages</label><input type="number" value={bwPages} onChange={(e) => setBwPages(Number(e.target.value))} className="w-full px-3 py-2 rounded border" /></div>
              <div><label className="font-semibold block mb-1">B/W Rate (₹)</label><input type="number" value={bwRate} onChange={(e) => setBwRate(Number(e.target.value))} className="w-full px-3 py-2 rounded border" /></div>
              <div><label className="font-semibold block mb-1">Color Pages</label><input type="number" value={colorPages} onChange={(e) => setColorPages(Number(e.target.value))} className="w-full px-3 py-2 rounded border" /></div>
              <div><label className="font-semibold block mb-1">Color Rate (₹)</label><input type="number" value={colorRate} onChange={(e) => setColorRate(Number(e.target.value))} className="w-full px-3 py-2 rounded border" /></div>
              <div><label className="font-semibold block mb-1">Lamination Qty</label><input type="number" value={lamCount} onChange={(e) => setLamCount(Number(e.target.value))} className="w-full px-3 py-2 rounded border" /></div>
              <div><label className="font-semibold block mb-1">Spiral Binding Qty (₹40)</label><input type="number" value={spiralCount} onChange={(e) => setSpiralCount(Number(e.target.value))} className="w-full px-3 py-2 rounded border" /></div>
            </div>
            <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0] text-center">
              <div className="text-2xl font-extrabold text-[#047857]">Total Estimate: ₹{total.toFixed(2)}</div>
            </div>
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
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-[10px] bg-[#F8FAFC] border"><strong>Millimeters:</strong> {mmW} × {mmH} mm</div>
              <div className="p-3 rounded-[10px] bg-[#F8FAFC] border"><strong>Inches:</strong> {(mmW / 25.4).toFixed(2)} × {(mmH / 25.4).toFixed(2)} in</div>
              <div className="p-3 rounded-[10px] bg-[#ECFDF5] border border-[#A7F3D0]"><strong>Pixels @ {paperDpi} DPI:</strong> {Math.round((mmW / 25.4) * paperDpi)} × {Math.round((mmH / 25.4) * paperDpi)} px</div>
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
                if (!f) return;
                const doc = await PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true });
                setPdfPageCount(doc.getPageCount());
                setPdfFileName(f.name);
              }}
            />
          </label>
          {pdfPageCount !== null && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs">
              <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0]"><div className="text-xl font-extrabold text-[#047857]">{pdfPageCount}</div>Total Pages</div>
              <div className="p-4 rounded-[12px] bg-[#F8FAFC] border"><div className="text-xl font-extrabold">₹{pdfPageCount * 3}</div>B/W Print (@ ₹3/pg)</div>
              <div className="p-4 rounded-[12px] bg-[#F8FAFC] border"><div className="text-xl font-extrabold">₹{pdfPageCount * 10}</div>Color Print (@ ₹10/pg)</div>
            </div>
          )}
        </div>
      )}

      {mode === "cafe-income-expense-tracker" && (() => {
        const inc = ledger.filter((x) => x.type === "income").reduce((s, x) => s + x.amount, 0);
        const exp = ledger.filter((x) => x.type === "expense").reduce((s, x) => s + x.amount, 0);
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="p-3 rounded-[10px] bg-[#ECFDF5] border border-[#A7F3D0]"><div className="text-lg font-extrabold text-[#047857]">₹{inc}</div>Income</div>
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
                  if (!lDesc.trim()) return;
                  setLedger((p) => [{ id: Date.now(), type: lType, desc: lDesc, amount: lAmt }, ...p]);
                  setLDesc("");
                }}
                className="px-4 py-2 rounded bg-[#059669] text-white text-xs font-bold"
              >
                <Plus className="w-4 h-4 inline" /> Add
              </button>
            </div>
            <div className="space-y-1.5 max-h-60 overflow-y-auto">
              {ledger.map((row) => (
                <div key={row.id} className="flex items-center justify-between p-2.5 rounded border text-xs">
                  <span><strong className={row.type === "income" ? "text-[#059669]" : "text-[#DC2626]"}>[{row.type.toUpperCase()}]</strong> {row.desc}</span>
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
          <div className="flex flex-wrap gap-2">
            <input type="text" value={jCust} onChange={(e) => setJCust(e.target.value)} placeholder="Customer" className="px-3 py-2 rounded border text-xs" />
            <input type="text" value={jTask} onChange={(e) => setJTask(e.target.value)} placeholder="Print / Form Job" className="flex-1 px-3 py-2 rounded border text-xs" />
            <input type="number" value={jFee} onChange={(e) => setJFee(Number(e.target.value))} className="w-20 px-3 py-2 rounded border text-xs" />
            <button
              type="button"
              onClick={() => {
                if (!jTask.trim()) return;
                setJobs((p) => [{ id: Date.now(), customer: jCust || "Walk-in", task: jTask, fee: jFee, paid: false }, ...p]);
                setJTask("");
              }}
              className="px-4 py-2 rounded bg-[#059669] text-white text-xs font-bold"
            >
              Add Job
            </button>
          </div>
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
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === "computer-usage-timer" && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {pcs.map((pc) => {
            const mins = Math.floor(pc.seconds / 60);
            const secs = pc.seconds % 60;
            const bill = ((pc.seconds / 3600) * pc.rateHr).toFixed(2);
            return (
              <div key={pc.id} className="p-4 rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] space-y-3 text-center">
                <div className="font-extrabold text-sm">{pc.name} (₹{pc.rateHr}/hr)</div>
                <div className="text-2xl font-mono font-extrabold text-[#047857]">
                  {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
                </div>
                <div className="text-xs font-bold">Bill: ₹{bill}</div>
                <div className="flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPcs((p) => p.map((x) => (x.id === pc.id ? { ...x, running: !x.running } : x)))}
                    className="px-3 py-1.5 rounded bg-[#059669] text-white text-xs font-bold"
                  >
                    {pc.running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPcs((p) => p.map((x) => (x.id === pc.id ? { ...x, seconds: 0, running: false } : x)))}
                    className="px-3 py-1.5 rounded bg-white border text-xs font-bold"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {mode === "digital-clock-world-clock" && (
        <div className="space-y-4">
          <div className="p-6 rounded-[14px] bg-[#0F172A] text-white text-center">
            <div className="text-xs uppercase tracking-widest text-[#A2F1E6]">India Standard Time (IST)</div>
            <div className="text-3xl sm:text-5xl font-mono font-extrabold mt-2">
              {now.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" })}
            </div>
            <div className="text-xs text-slate-300 mt-1">{now.toDateString()}</div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {[
              ["London (GMT)", "Europe/London"],
              ["New York (EST)", "America/New_York"],
              ["Dubai (GST)", "Asia/Dubai"],
              ["Tokyo (JST)", "Asia/Tokyo"],
            ].map(([lbl, tz]) => (
              <div key={tz} className="p-3 rounded-[10px] bg-[#F8FAFC] border text-center">
                <div className="font-bold text-[#64748B]">{lbl}</div>
                <div className="text-sm font-mono font-extrabold text-[#0F172A] mt-1">
                  {now.toLocaleTimeString("en-US", { timeZone: tz })}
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
              <button type="button" onClick={() => setSwRun((r) => !r)} className="px-4 py-2 rounded bg-[#059669] text-white text-xs font-bold">{swRun ? "Pause" : "Start"}</button>
              <button type="button" onClick={() => { setSwRun(false); setSwMs(0); }} className="px-4 py-2 rounded bg-white border text-xs font-bold">Reset</button>
            </div>
          </div>
          <div className="p-5 rounded-[12px] border bg-[#F8FAFC] text-center space-y-3">
            <div className="text-xs font-bold uppercase text-[#64748B]">Countdown Timer</div>
            <div className="text-3xl font-mono font-extrabold text-[#1D4ED8]">{Math.floor(cdSec / 60)}:{String(cdSec % 60).padStart(2, "0")}</div>
            <div className="flex justify-center gap-2">
              <button type="button" onClick={() => setCdRun((r) => !r)} className="px-4 py-2 rounded bg-[#1D4ED8] text-white text-xs font-bold">{cdRun ? "Pause" : "Start"}</button>
              <button type="button" onClick={() => { setCdRun(false); setCdSec(300); }} className="px-4 py-2 rounded bg-white border text-xs font-bold">Reset 5m</button>
            </div>
          </div>
        </div>
      )}

      {mode === "timezone-converter" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input type="datetime-local" value={tzInput} onChange={(e) => setTzInput(e.target.value)} className="px-3 py-2 rounded-[10px] border text-xs" />
            <select value={targetTz} onChange={(e) => setTargetTz(e.target.value)} className="px-3 py-2 rounded-[10px] border text-xs font-bold">
              <option value="America/New_York">New York (EST/EDT)</option>
              <option value="Europe/London">London (GMT/BST)</option>
              <option value="Asia/Dubai">Dubai (GST)</option>
              <option value="Asia/Singapore">Singapore (SGT)</option>
              <option value="Asia/Tokyo">Tokyo (JST)</option>
            </select>
          </div>
          <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0] text-center text-sm font-bold text-[#047857]">
            Converted Time: {new Date(tzInput).toLocaleString("en-IN", { timeZone: targetTz })}
          </div>
        </div>
      )}

      {mode === "holiday-calendar" && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {INDIAN_HOLIDAYS.map((h) => (
            <div key={h.date} className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0] text-xs">
              <div className="font-bold text-[#059669]">{h.date}</div>
              <div className="font-extrabold text-[#0F172A] mt-0.5">{h.name}</div>
            </div>
          ))}
        </div>
      )}

      {mode === "file-size-converter" && (() => {
        const mult: Record<string, number> = { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3 };
        const bytes = fsVal * mult[fsUnit];
        return (
          <div className="space-y-4">
            <div className="flex gap-2">
              <input type="number" value={fsVal} onChange={(e) => setFsVal(Number(e.target.value))} className="px-3 py-2 rounded border text-xs w-40" />
              <select value={fsUnit} onChange={(e) => setFsUnit(e.target.value as any)} className="px-3 py-2 rounded border text-xs font-bold">
                {["B", "KB", "MB", "GB"].map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {Object.entries(mult).map(([u, m]) => (
                <div key={u} className="p-3 rounded bg-[#F8FAFC] border"><strong>{u}:</strong> {(bytes / m).toFixed(4)}</div>
              ))}
            </div>
          </div>
        );
      })()}

      {mode === "zip-creator-extractor" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-[12px] border bg-[#F8FAFC] space-y-3">
            <h3 className="text-xs font-bold">Create ZIP Archive</h3>
            <input type="file" multiple onChange={(e) => setZipFiles(Array.from(e.target.files || []))} className="text-xs" />
            <button
              type="button"
              disabled={!zipFiles.length}
              onClick={async () => {
                const zip = new JSZip();
                for (const f of zipFiles) zip.file(f.name, await f.arrayBuffer());
                const blob = await zip.generateAsync({ type: "blob" });
                downloadBlob(blob, "archive.zip");
                setStatus(`Created archive.zip with ${zipFiles.length} file(s)!`);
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
                if (!f) return;
                const zip = await JSZip.loadAsync(await f.arrayBuffer());
                const items: Array<{ name: string; blob: Blob }> = [];
                for (const [name, entry] of Object.entries(zip.files)) {
                  if (!entry.dir) items.push({ name, blob: await entry.async("blob") });
                }
                setExtractedEntries(items);
              }}
              className="text-xs"
            />
            <div className="space-y-1 max-h-40 overflow-y-auto">
              {extractedEntries.map((en) => (
                <div key={en.name} className="flex justify-between items-center text-xs bg-white p-2 rounded border">
                  <span className="truncate">{en.name}</span>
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
              if (!f) return;
              const buf = await f.arrayBuffer();
              const toHex = (ab: ArrayBuffer) => Array.from(new Uint8Array(ab)).map((b) => b.toString(16).padStart(2, "0")).join("");
              const sha256 = toHex(await crypto.subtle.digest("SHA-256", buf));
              const sha1 = toHex(await crypto.subtle.digest("SHA-1", buf));
              setInspectedFile({ name: f.name, size: f.size, type: f.type || "unknown", sha256, sha1 });
            }}
            className="text-xs"
          />
          {inspectedFile && (
            <div className="p-4 rounded-[12px] bg-[#F8FAFC] border text-xs space-y-2 font-mono break-all">
              <div><strong>Name:</strong> {inspectedFile.name} ({inspectedFile.size} bytes)</div>
              <div><strong>MIME:</strong> {inspectedFile.type}</div>
              <div><strong>SHA-256:</strong> {inspectedFile.sha256}</div>
              <div><strong>SHA-1:</strong> {inspectedFile.sha1}</div>
            </div>
          )}
        </div>
      )}

      {mode === "text-to-speech-stt" && (
        <div className="space-y-4">
          <textarea rows={5} value={speechText} onChange={(e) => setSpeechText(e.target.value)} className="w-full p-3 rounded-[10px] border text-xs" />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                window.speechSynthesis.cancel();
                window.speechSynthesis.speak(new SpeechSynthesisUtterance(speechText));
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#059669] text-white text-xs font-bold"
            >
              <Volume2 className="w-4 h-4" /> Speak Text
            </button>
            <button
              type="button"
              onClick={() => {
                const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
                if (!SR) {
                  setError("Speech-to-Text is supported in Chrome / Edge browsers.");
                  return;
                }
                const rec = new SR();
                rec.lang = "en-IN";
                rec.onresult = (ev: any) => setSpeechText((p) => p + " " + ev.results[0][0].transcript);
                rec.onend = () => setListening(false);
                setListening(true);
                rec.start();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0F172A] text-white text-xs font-bold"
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              {listening ? "Listening..." : "Dictate via Mic"}
            </button>
          </div>
        </div>
      )}

      {mode === "device-screen-browser-info" && typeof window !== "undefined" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded bg-[#F8FAFC] border"><strong>Screen:</strong> {window.screen.width} × {window.screen.height} px</div>
          <div className="p-3 rounded bg-[#F8FAFC] border"><strong>Viewport:</strong> {window.innerWidth} × {window.innerHeight} px</div>
          <div className="p-3 rounded bg-[#F8FAFC] border"><strong>Pixel Ratio (DPR):</strong> {window.devicePixelRatio}x</div>
          <div className="p-3 rounded bg-[#F8FAFC] border"><strong>Language:</strong> {navigator.language}</div>
          <div className="p-3 rounded bg-[#F8FAFC] border sm:col-span-2 break-all"><strong>User Agent:</strong> {navigator.userAgent}</div>
        </div>
      )}

      {mode === "internet-speed-test" && (
        <div className="space-y-4 text-center">
          <button
            type="button"
            disabled={testingSpeed}
            onClick={async () => {
              setTestingSpeed(true);
              setError("");
              try {
                const t0 = performance.now();
                const res = await fetch("/pdf.worker.min.mjs?t=" + Date.now(), { cache: "no-store" });
                const ping = Math.round(performance.now() - t0);
                const blob = await res.blob();
                const sec = Math.max(0.01, (performance.now() - t0) / 1000);
                const mbps = ((blob.size * 8) / (sec * 1e6)).toFixed(2);
                setPingMs(ping);
                setSpeedMbps(mbps);
              } catch {
                setError("Could not complete speed test.");
              } finally {
                setTestingSpeed(false);
              }
            }}
            className="px-6 py-3 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            {testingSpeed ? "Testing..." : "Run Speed & Latency Test"}
          </button>
          {speedMbps && (
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto text-xs">
              <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0]"><div className="text-xl font-extrabold text-[#047857]">{speedMbps} Mbps</div>Throughput</div>
              <div className="p-4 rounded-[12px] bg-[#F8FAFC] border"><div className="text-xl font-extrabold">{pingMs} ms</div>Response Latency</div>
            </div>
          )}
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
          <button
            type="button"
            onClick={() => downloadBlob(new Blob([note], { type: "text/plain;charset=utf-8" }), "notepad.txt")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Download .TXT
          </button>
        </div>
      )}
    </div>
  );
}
