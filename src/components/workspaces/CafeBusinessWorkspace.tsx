"use client";

import { useState } from "react";
import { Copy, Plus, Printer, Trash2 } from "lucide-react";

const KRUTI_TO_UNI: Array<[string, string]> = [
  ["k", "ा"], ["f", "ि"], ["h", "ी"], ["q", "ु"], ["w", "ू"],
  ["s", "े"], ["S", "ै"], ["ks", "ो"], ["kS", "ौ"], ["a", "ं"],
  ["d", "क"], ["[k", "ख"], ["x", "ग"], ["?k", "घ"], ["p", "च"],
  ["N", "छ"], ["t", "ज"], [">", "झ"], ["V", "ट"], ["B", "ठ"],
  ["M", "ड"], ["<", "ढ"], [".k", "ण"], ["r", "त"], ["Fk", "थ"],
  ["n", "द"], ["/k", "ध"], ["u", "न"], ["i", "प"], ["Q", "फ"],
  ["c", "ब"], ["Hk", "भ"], ["e", "म"], [";", "य"], ["j", "र"],
  ["y", "ल"], ["o", "व"], ["'k", "श"], ["\"k", "ष"], ["l", "स"],
  ["g", "ह"], ["v", "अ"], ["vk", "आ"], ["b", "इ"], ["bZ", "ई"],
  ["m", "उ"], ["Å", "ऊ"], [",", "ए"], [",s", "ऐ"], ["vks", "ओ"],
  ["vkS", "औ"],
];

function convertKrutiToUnicode(input: string): string {
  let out = input;
  const sorted = [...KRUTI_TO_UNI].sort((a, b) => b[0].length - a[0].length);
  for (const [k, u] of sorted) {
    out = out.split(k).join(u);
  }
  return out;
}

function convertUnicodeToKruti(input: string): string {
  let out = input;
  const sorted = [...KRUTI_TO_UNI].sort((a, b) => b[1].length - a[1].length);
  for (const [k, u] of sorted) {
    out = out.split(u).join(k);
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
  const [krutiText, setKrutiText] = useState("ueLrs lkbZcj dSQs");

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
    const d1 = new Date(dob);
    const d2 = new Date(cutoff);
    let years = d2.getFullYear() - d1.getFullYear();
    let months = d2.getMonth() - d1.getMonth();
    let days = d2.getDate() - d1.getDate();
    if (days < 0) {
      months -= 1;
      days += new Date(d2.getFullYear(), d2.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    const valid = !Number.isNaN(d1.getTime()) && !Number.isNaN(d2.getTime()) && d2 >= d1;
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
                Total: {totalDays.toLocaleString()} days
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#0F172A]">Unicode (Mangal)</h2>
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(unicodeText)}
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
              onClick={() => navigator.clipboard?.writeText(krutiText)}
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
                  onChange={(e) => {
                    const next = [...rates];
                    next[i].service = e.target.value;
                    setRates(next);
                  }}
                  className="flex-1 px-3 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs"
                />
                <input
                  type="text"
                  value={r.price}
                  onChange={(e) => {
                    const next = [...rates];
                    next[i].price = e.target.value;
                    setRates(next);
                  }}
                  className="w-20 px-3 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs font-bold"
                />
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

  // Cash Receipt Generator
  const total = items.reduce((s, it) => s + it.qty * it.rate, 0);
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
                onChange={(e) => {
                  const next = [...items];
                  next[i].name = e.target.value;
                  setItems(next);
                }}
                className="flex-1 px-2.5 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs"
              />
              <input
                type="number"
                value={it.qty}
                onChange={(e) => {
                  const next = [...items];
                  next[i].qty = Number(e.target.value);
                  setItems(next);
                }}
                className="w-14 px-2 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs"
              />
              <input
                type="number"
                value={it.rate}
                onChange={(e) => {
                  const next = [...items];
                  next[i].rate = Number(e.target.value);
                  setItems(next);
                }}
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
          <Printer className="w-4 h-4" /> Print Receipt (₹{total})
        </button>
      </div>

      <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-6 shadow-xs space-y-4">
        <div className="border-b border-[#E2E8F0] pb-3 flex justify-between items-start">
          <div>
            <h3 className="text-base font-extrabold text-[#0F172A]">{shopName}</h3>
            <p className="text-xs text-[#64748B]">Customer: {customerName}</p>
          </div>
          <span className="text-xs font-bold text-[#059669]">CASH RECEIPT</span>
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
            {items.map((it, i) => (
              <tr key={i}>
                <td className="py-2 font-medium text-[#0F172A]">{it.name}</td>
                <td className="py-2 text-right">{it.qty}</td>
                <td className="py-2 text-right">₹{it.rate}</td>
                <td className="py-2 text-right font-bold">₹{it.qty * it.rate}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="border-t-2 border-[#059669] pt-3 flex justify-between text-sm font-extrabold text-[#0F172A]">
          <span>Total Paid</span>
          <span className="text-[#059669]">₹{total}</span>
        </div>
      </div>
    </div>
  );
}
