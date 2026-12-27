"use client";

import { useEffect, useMemo, useState } from "react";
import { jsPDF } from "jspdf";
import {
  Download,
  Share2,
  Copy,
  Check,
  Save,
  Trash2,
  Calculator,
  Printer,
  Wallet,
} from "lucide-react";
import {
  GALLA_HISTORY_KEY,
  useShopProfile,
} from "@/lib/shopProfile";

interface GallaRecord {
  id: string;
  date: string;
  openingCash: number;
  cashCollected: number;
  upiCollected: number;
  onlinePortalFee: number;
  udhariGiven: number;
  udhariReceived: number;
  expenses: number;
  bwPrints: number;
  colorPrints: number;
  pvcCards: number;
  lamination: number;
  notes: string;
  savedAt: string;
}

const todayIso = () => new Date().toISOString().slice(0, 10);

export function DailyClosingReportWorkspace() {
  const { profile } = useShopProfile();
  const [date, setDate] = useState(todayIso());
  const [openingCash, setOpeningCash] = useState(0);
  const [cashCollected, setCashCollected] = useState(0);
  const [upiCollected, setUpiCollected] = useState(0);
  const [onlinePortalFee, setOnlinePortalFee] = useState(0);
  const [udhariGiven, setUdhariGiven] = useState(0);
  const [udhariReceived, setUdhariReceived] = useState(0);
  const [expenses, setExpenses] = useState(0);
  const [bwPrints, setBwPrints] = useState(0);
  const [colorPrints, setColorPrints] = useState(0);
  const [pvcCards, setPvcCards] = useState(0);
  const [lamination, setLamination] = useState(0);
  const [notes, setNotes] = useState("");
  const [history, setHistory] = useState<GallaRecord[]>([]);
  const [copied, setCopied] = useState(false);

  const loadHistory = () => {
    try {
      const raw = window.localStorage.getItem(GALLA_HISTORY_KEY);
      if (raw) setHistory(JSON.parse(raw) as GallaRecord[]);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    loadHistory();
    window.addEventListener("cct-data-restored", loadHistory);
    return () => window.removeEventListener("cct-data-restored", loadHistory);
  }, []);

  const summary = useMemo(() => {
    const totalSales = cashCollected + upiCollected + udhariGiven;
    const netCashInDrawer = openingCash + cashCollected + udhariReceived - expenses;
    const netProfit = cashCollected + upiCollected + udhariReceived - expenses - onlinePortalFee;
    const totalPrints = bwPrints + colorPrints;
    return { totalSales, netCashInDrawer, netProfit, totalPrints };
  }, [
    openingCash,
    cashCollected,
    upiCollected,
    onlinePortalFee,
    udhariGiven,
    udhariReceived,
    expenses,
    bwPrints,
    colorPrints,
  ]);

  const buildWhatsAppText = () => {
    const shop = profile.shopName || "Cyber Cafe";
    return [
      `*${shop} — Daily Galla Closing Report*`,
      `Date: ${date}`,
      `----------------------------`,
      `Opening Cash: Rs. ${openingCash}`,
      `Cash Collected: Rs. ${cashCollected}`,
      `UPI / Online: Rs. ${upiCollected}`,
      `Udhari Received: Rs. ${udhariReceived}`,
      `Udhari Given: Rs. ${udhariGiven}`,
      `Portal / Wallet Cost: Rs. ${onlinePortalFee}`,
      `Shop Expenses: Rs. ${expenses}`,
      `----------------------------`,
      `*Total Sales: Rs. ${summary.totalSales}*`,
      `*Expected Cash in Galla: Rs. ${summary.netCashInDrawer}*`,
      `*Net Profit (Est.): Rs. ${summary.netProfit}*`,
      `----------------------------`,
      `Prints -> B/W: ${bwPrints} | Color: ${colorPrints} | PVC: ${pvcCards} | Lam: ${lamination}`,
      notes ? `Note: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSave = () => {
    const record: GallaRecord = {
      id: `${Date.now()}`,
      date,
      openingCash,
      cashCollected,
      upiCollected,
      onlinePortalFee,
      udhariGiven,
      udhariReceived,
      expenses,
      bwPrints,
      colorPrints,
      pvcCards,
      lamination,
      notes,
      savedAt: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
    };
    const next = [record, ...history.filter((h) => h.date !== date)].slice(0, 60);
    setHistory(next);
    try {
      window.localStorage.setItem(GALLA_HISTORY_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleDelete = (id: string) => {
    const next = history.filter((h) => h.id !== id);
    setHistory(next);
    try {
      window.localStorage.setItem(GALLA_HISTORY_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(buildWhatsAppText())}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handlePdf = () => {
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const shop = profile.shopName || "Cyber Cafe Tools — Daily Closing Report";
    doc.setFontSize(16);
    doc.setTextColor(4, 120, 87);
    doc.text(shop, 16, 20);
    doc.setFontSize(10);
    doc.setTextColor(71, 85, 105);
    if (profile.address) doc.text(profile.address, 16, 26);
    if (profile.phone) doc.text(`Phone: ${profile.phone}`, 16, 31);
    doc.text(`Date: ${date}`, 160, 20);

    doc.setDrawColor(203, 213, 225);
    doc.line(16, 36, 194, 36);

    const rows: Array<[string, string]> = [
      ["Opening Cash", `Rs. ${openingCash}`],
      ["Cash Collected", `Rs. ${cashCollected}`],
      ["UPI / PhonePe / GPay Collected", `Rs. ${upiCollected}`],
      ["Udhari (Credit) Received", `Rs. ${udhariReceived}`],
      ["Udhari (Credit) Given Today", `Rs. ${udhariGiven}`],
      ["Online Portal / Wallet Fee", `Rs. ${onlinePortalFee}`],
      ["Shop Expenses", `Rs. ${expenses}`],
      ["Total Sales (Cash + UPI + Credit)", `Rs. ${summary.totalSales}`],
      ["Expected Cash in Galla (Drawer)", `Rs. ${summary.netCashInDrawer}`],
      ["Estimated Net Profit", `Rs. ${summary.netProfit}`],
      ["B/W Prints Count", `${bwPrints}`],
      ["Color Prints Count", `${colorPrints}`],
      ["PVC Cards Printed", `${pvcCards}`],
      ["Lamination Count", `${lamination}`],
    ];

    let y = 46;
    doc.setFontSize(11);
    rows.forEach(([k, v], idx) => {
      if (idx === 7 || idx === 8 || idx === 9) {
        doc.setFillColor(236, 253, 245);
        doc.rect(16, y - 5, 178, 8, "F");
        doc.setTextColor(4, 120, 87);
      } else {
        doc.setTextColor(15, 23, 42);
      }
      doc.text(k, 19, y);
      doc.text(v, 190, y, { align: "right" });
      y += 9;
    });

    if (notes) {
      doc.setTextColor(71, 85, 105);
      doc.setFontSize(10);
      doc.text(`Notes: ${notes}`, 16, y + 6);
    }

    doc.save(`galla-hisab-${date}.pdf`);
  };

  const numField = (label: string, val: number, setVal: (n: number) => void, hint?: string) => (
    <div>
      <label className="block text-[11px] font-semibold text-[#334155] mb-1">
        {label}
        {hint && <span className="text-[#94A3B8] font-normal ml-1">{hint}</span>}
      </label>
      <input
        type="number"
        min={0}
        value={val || ""}
        onChange={(e) => setVal(Math.max(0, Number(e.target.value) || 0))}
        placeholder="0"
        className="w-full rounded-[10px] border border-[#CBD5E1] px-3 py-2 text-xs font-semibold text-[#0F172A] outline-none focus:border-[#047857]"
      />
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Form Inputs */}
        <div className="lg:col-span-8 bg-white rounded-[16px] border border-[#E2E8F0] p-5 space-y-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-[8px] bg-[#ECFDF5] text-[#047857] flex items-center justify-center">
                <Wallet className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  {profile.shopName || "Daily Galla Hisab Entry"}
                </h3>
                <p className="text-[11px] text-[#64748B]">
                  Cash, UPI, Prints, Udhari &amp; Expenses — saved in your browser
                </p>
              </div>
            </div>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-[8px] border border-[#CBD5E1] px-2.5 py-1.5 text-xs font-semibold text-[#0F172A]"
            />
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#047857] mb-2.5">
              Money Collection &amp; Expenses (₹)
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {numField("Opening Cash", openingCash, setOpeningCash)}
              {numField("Cash Collected", cashCollected, setCashCollected)}
              {numField("UPI / Online", upiCollected, setUpiCollected)}
              {numField("Udhari Received", udhariReceived, setUdhariReceived)}
              {numField("Udhari Given", udhariGiven, setUdhariGiven, "(credit)")}
              {numField("Shop Expenses", expenses, setExpenses, "(chai/paper)")}
              {numField("Portal / Wallet Fee", onlinePortalFee, setOnlinePortalFee, "(optional)")}
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#047857] mb-2.5 flex items-center gap-1.5">
              <Printer className="w-3.5 h-3.5" />
              <span>Daily Work Counters</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {numField("B/W Prints", bwPrints, setBwPrints)}
              {numField("Color Prints", colorPrints, setColorPrints)}
              {numField("PVC Cards", pvcCards, setPvcCards)}
              {numField("Lamination", lamination, setLamination)}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#334155] mb-1">
              Notes (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Paper rim bought ₹260, Raju udhari ₹150 pending"
              className="w-full rounded-[10px] border border-[#CBD5E1] px-3 py-2 text-xs outline-none focus:border-[#047857]"
            />
          </div>
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-gradient-to-br from-[#047857] to-[#065F46] text-white rounded-[16px] p-5 space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold text-[#A7F3D0] uppercase tracking-wider">
              <Calculator className="w-4 h-4" />
              <span>Closing Summary</span>
            </div>

            <div className="rounded-[12px] bg-white/10 p-3.5">
              <div className="text-[11px] text-white/80">Expected Cash in Galla</div>
              <div className="text-3xl font-extrabold mt-0.5">₹{summary.netCashInDrawer.toLocaleString("en-IN")}</div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-[10px] bg-white/10 p-2.5">
                <div className="text-[10px] text-white/80">Total Sales</div>
                <div className="font-bold text-base">₹{summary.totalSales.toLocaleString("en-IN")}</div>
              </div>
              <div className="rounded-[10px] bg-white/10 p-2.5">
                <div className="text-[10px] text-white/80">Est. Net Profit</div>
                <div className="font-bold text-base">₹{summary.netProfit.toLocaleString("en-IN")}</div>
              </div>
            </div>

            <div className="text-[11px] text-white/85 pt-1">
              Total Prints: <strong>{summary.totalPrints}</strong> • PVC: <strong>{pvcCards}</strong> • Lam:{" "}
              <strong>{lamination}</strong>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-[10px] bg-white text-[#047857] hover:bg-[#ECFDF5] text-xs font-bold"
              >
                <Save className="w-3.5 h-3.5" />
                Save Day
              </button>
              <button
                type="button"
                onClick={handlePdf}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-[10px] bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold"
              >
                <Download className="w-3.5 h-3.5" />
                Export PDF
              </button>
              <button
                type="button"
                onClick={handleWhatsApp}
                className="inline-flex items-center justify-center gap-1.5 py-2 rounded-[10px] bg-white/15 hover:bg-white/25 text-white text-xs font-semibold"
              >
                <Share2 className="w-3.5 h-3.5" />
                WhatsApp
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-1.5 py-2 rounded-[10px] bg-white/15 hover:bg-white/25 text-white text-xs font-semibold"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copied!" : "Copy Text"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Saved History */}
      <div className="bg-white rounded-[16px] border border-[#E2E8F0] p-5 shadow-xs">
        <h3 className="text-sm font-bold text-[#0F172A] mb-3">
          Recent Closing History ({history.length})
        </h3>
        {history.length === 0 ? (
          <p className="text-xs text-[#64748B]">
            No closing reports saved yet. Fill today&apos;s entry and click &ldquo;Save Day&rdquo;.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="text-[11px] text-[#64748B] border-b border-[#E2E8F0]">
                <tr>
                  <th className="py-2 pr-3">Date</th>
                  <th className="py-2 pr-3">Cash</th>
                  <th className="py-2 pr-3">UPI</th>
                  <th className="py-2 pr-3">Expense</th>
                  <th className="py-2 pr-3">Galla Cash</th>
                  <th className="py-2 pr-3">Prints</th>
                  <th className="py-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {history.map((r) => {
                  const galla = r.openingCash + r.cashCollected + r.udhariReceived - r.expenses;
                  return (
                    <tr key={r.id}>
                      <td className="py-2.5 pr-3 font-semibold text-[#0F172A]">{r.date}</td>
                      <td className="py-2.5 pr-3">₹{r.cashCollected}</td>
                      <td className="py-2.5 pr-3">₹{r.upiCollected}</td>
                      <td className="py-2.5 pr-3 text-[#B91C1C]">₹{r.expenses}</td>
                      <td className="py-2.5 pr-3 font-bold text-[#047857]">₹{galla}</td>
                      <td className="py-2.5 pr-3">{r.bwPrints + r.colorPrints}</td>
                      <td className="py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleDelete(r.id)}
                          aria-label="Delete record"
                          className="p-1 text-[#94A3B8] hover:text-[#DC2626]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
