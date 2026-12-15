"use client";

import { useState } from "react";
import { Printer, Download } from "lucide-react";

export type DesignStudioMode =
  | "visiting-card-maker"
  | "id-card-designer"
  | "invitation-card-maker"
  | "poster-banner-maker"
  | "logo-maker"
  | "printable-calendar-maker";

export function DesignStudioWorkspace({
  mode,
  title,
}: {
  mode: DesignStudioMode;
  title: string;
}) {
  // Visiting Card
  const [vc, setVc] = useState({
    company: "Smart Cyber Cafe & CSC",
    name: "Rajesh Kumar",
    role: "Authorized CSC Operator",
    phone: "+91 98765 43210",
    email: "contact@cybercafe.in",
    address: "Main Road, Patna, Bihar",
    accent: "#047857",
  });

  // Employee / Student ID
  const [idCard, setIdCard] = useState({
    org: "National Public School / Tech Corp",
    name: "Ananya Verma",
    idNo: "ID-2026-042",
    dept: "Class X-A / Software",
    blood: "O+",
    valid: "Dec 2027",
    accent: "#1D4ED8",
    photo: "",
  });

  // Invitation
  const [inv, setInv] = useState({
    occasion: "BIRTHDAY INVITATION",
    host: "Sharma Family",
    title: "Aarav's 5th Birthday",
    date: "Sunday, 20 Dec 2026 • 6:00 PM",
    venue: "Hotel Maurya Banquet Hall, Patna",
    note: "Your presence is the greatest gift!",
    accent: "#7C3AED",
  });

  // Poster / Thumbnail / Banner
  const [poster, setPoster] = useState({
    preset: "yt" as "yt" | "ig" | "a4",
    headline: "ALL ONLINE GOVT FORMS",
    subhead: "PAN Card • Aadhaar Print • Passport Photo • Scholarship",
    cta: "VISIT OUR CYBER CAFE TODAY",
    bg1: "#047857",
    bg2: "#0F172A",
  });

  // Logo Maker
  const [logo, setLogo] = useState({
    brand: "CYBER HUB",
    tagline: "DIGITAL SEVA KENDRA",
    symbol: "⚡",
    color: "#047857",
  });

  // Calendar Maker
  const [calMonth, setCalMonth] = useState(11); // 0-11 (Dec)
  const [calYear, setCalYear] = useState(2026);
  const [calHeader, setCalHeader] = useState("Smart Cyber Cafe - 2026");

  const downloadCanvasCard = (drawFn: (ctx: CanvasRenderingContext2D, w: number, h: number) => void, w: number, h: number, filename: string) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d")!;
    drawFn(ctx, w, h);
    c.toBlob((b) => {
      if (!b) return;
      const u = URL.createObjectURL(b);
      const a = document.createElement("a");
      a.href = u;
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(u), 1000);
    }, "image/png");
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 no-print">
        <h2 className="text-base font-bold text-[#0F172A]">{title}</h2>
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[8px] border border-[#CBD5E1] text-xs font-bold">
          <Printer className="w-3.5 h-3.5" /> Print A4
        </button>
      </div>

      {mode === "visiting-card-maker" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 no-print">
            {(["company", "name", "role", "phone", "email", "address"] as const).map((k) => (
              <div key={k}>
                <label className="block text-xs font-semibold capitalize mb-1">{k}</label>
                <input type="text" value={vc[k]} onChange={(e) => setVc({ ...vc, [k]: e.target.value })} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold mb-1">Brand Color</label>
              <input type="color" value={vc.accent} onChange={(e) => setVc({ ...vc, accent: e.target.value })} className="h-9 w-16" />
            </div>
          </div>
          <div className="space-y-3">
            <div className="w-full max-w-[380px] aspect-[1.75/1] rounded-[14px] p-6 text-white shadow-lg flex flex-col justify-between mx-auto" style={{ background: `linear-gradient(135deg, ${vc.accent}, #0F172A)` }}>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest opacity-85">{vc.company}</div>
                <div className="text-xl font-extrabold mt-2">{vc.name}</div>
                <div className="text-xs opacity-90">{vc.role}</div>
              </div>
              <div className="text-[11px] space-y-0.5 opacity-95 border-t border-white/20 pt-2">
                <div>📞 {vc.phone} • ✉️ {vc.email}</div>
                <div>📍 {vc.address}</div>
              </div>
            </div>
            <div className="text-center no-print">
              <button
                type="button"
                onClick={() =>
                  downloadCanvasCard((ctx, w, h) => {
                    const g = ctx.createLinearGradient(0, 0, w, h);
                    g.addColorStop(0, vc.accent);
                    g.addColorStop(1, "#0F172A");
                    ctx.fillStyle = g;
                    ctx.fillRect(0, 0, w, h);
                    ctx.fillStyle = "#FFFFFF";
                    ctx.font = "bold 24px sans-serif";
                    ctx.fillText(vc.company, 40, 60);
                    ctx.font = "bold 44px sans-serif";
                    ctx.fillText(vc.name, 40, 140);
                    ctx.font = "24px sans-serif";
                    ctx.fillText(vc.role, 40, 180);
                    ctx.font = "20px sans-serif";
                    ctx.fillText(`${vc.phone}  |  ${vc.email}`, 40, 320);
                    ctx.fillText(vc.address, 40, 355);
                  }, 700, 400, "visiting-card.png")
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
              >
                <Download className="w-4 h-4" /> Download PNG
              </button>
            </div>
          </div>
        </div>
      )}

      {mode === "id-card-designer" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 no-print">
            {(["org", "name", "idNo", "dept", "blood", "valid"] as const).map((k) => (
              <div key={k}>
                <label className="block text-xs font-semibold capitalize mb-1">{k}</label>
                <input type="text" value={idCard[k]} onChange={(e) => setIdCard({ ...idCard, [k]: e.target.value })} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold mb-1">Photo</label>
              <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && setIdCard({ ...idCard, photo: URL.createObjectURL(e.target.files[0]) })} className="text-xs" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Header Color</label>
              <input type="color" value={idCard.accent} onChange={(e) => setIdCard({ ...idCard, accent: e.target.value })} className="h-9 w-16" />
            </div>
          </div>
          <div className="w-64 mx-auto border border-[#CBD5E1] rounded-[14px] overflow-hidden shadow-md bg-white text-center">
            <div className="p-3 text-white text-xs font-extrabold" style={{ backgroundColor: idCard.accent }}>{idCard.org}</div>
            <div className="p-4 space-y-2">
              <div className="w-20 h-24 mx-auto rounded-[8px] border border-[#CBD5E1] bg-[#F8FAFC] overflow-hidden flex items-center justify-center text-[10px] text-[#94A3B8]">
                {idCard.photo ? <img src={idCard.photo} alt="" className="w-full h-full object-cover" /> : "PHOTO"}
              </div>
              <div className="text-sm font-extrabold text-[#0F172A]">{idCard.name}</div>
              <div className="text-xs font-semibold text-[#475569]">{idCard.dept}</div>
              <div className="text-[11px] text-[#64748B] border-t pt-2 space-y-0.5">
                <div>ID: <strong>{idCard.idNo}</strong> • Blood: <strong>{idCard.blood}</strong></div>
                <div>Valid Thru: {idCard.valid}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "invitation-card-maker" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-3 no-print">
            {(["occasion", "host", "title", "date", "venue", "note"] as const).map((k) => (
              <div key={k}>
                <label className="block text-xs font-semibold capitalize mb-1">{k}</label>
                <input type="text" value={inv[k]} onChange={(e) => setInv({ ...inv, [k]: e.target.value })} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
            ))}
          </div>
          <div className="border-4 border-double rounded-[16px] p-8 text-center space-y-3 bg-[#FAF5FF]" style={{ borderColor: inv.accent }}>
            <div className="text-xs font-extrabold tracking-widest" style={{ color: inv.accent }}>{inv.occasion}</div>
            <div className="text-xs text-[#64748B]">{inv.host} cordially invites you to</div>
            <h3 className="text-2xl font-extrabold text-[#0F172A]">{inv.title}</h3>
            <div className="text-xs font-bold text-[#334155] pt-2">🗓️ {inv.date}</div>
            <div className="text-xs text-[#475569]">📍 {inv.venue}</div>
            <div className="text-xs italic text-[#64748B] pt-3 border-t border-[#E9D5FF]">{inv.note}</div>
          </div>
        </div>
      )}

      {mode === "poster-banner-maker" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 no-print">
            <select value={poster.preset} onChange={(e) => setPoster({ ...poster, preset: e.target.value as any })} className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs font-bold">
              <option value="yt">YouTube Thumbnail (16:9)</option>
              <option value="ig">Social Media Post (1:1)</option>
              <option value="a4">A4 Flyer / Poster</option>
            </select>
            <input type="text" value={poster.headline} onChange={(e) => setPoster({ ...poster, headline: e.target.value })} placeholder="Headline" className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
            <input type="text" value={poster.subhead} onChange={(e) => setPoster({ ...poster, subhead: e.target.value })} placeholder="Subheading" className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
          </div>
          <div
            className={`mx-auto rounded-[16px] p-8 text-white text-center flex flex-col items-center justify-center shadow-lg ${
              poster.preset === "ig" ? "max-w-md aspect-square" : poster.preset === "a4" ? "max-w-md aspect-[1/1.41]" : "max-w-2xl aspect-video"
            }`}
            style={{ background: `linear-gradient(135deg, ${poster.bg1}, ${poster.bg2})` }}
          >
            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{poster.headline}</h3>
            <p className="mt-3 text-xs sm:text-sm text-white/90">{poster.subhead}</p>
            <span className="mt-5 px-5 py-2 rounded-full bg-white text-[#0F172A] text-xs font-extrabold">{poster.cta}</span>
          </div>
          <div className="text-center no-print">
            <button
              type="button"
              onClick={() =>
                downloadCanvasCard((ctx, w, h) => {
                  const g = ctx.createLinearGradient(0, 0, w, h);
                  g.addColorStop(0, poster.bg1);
                  g.addColorStop(1, poster.bg2);
                  ctx.fillStyle = g;
                  ctx.fillRect(0, 0, w, h);
                  ctx.fillStyle = "#FFFFFF";
                  ctx.textAlign = "center";
                  ctx.font = "bold 56px sans-serif";
                  ctx.fillText(poster.headline, w / 2, h / 2 - 20);
                  ctx.font = "24px sans-serif";
                  ctx.fillText(poster.subhead, w / 2, h / 2 + 30);
                }, 1280, poster.preset === "ig" ? 1280 : 720, "poster-design.png")
              }
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
            >
              <Download className="w-4 h-4" /> Download PNG
            </button>
          </div>
        </div>
      )}

      {mode === "logo-maker" && (
        <div className="space-y-4 max-w-xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 no-print">
            <input type="text" value={logo.brand} onChange={(e) => setLogo({ ...logo, brand: e.target.value })} placeholder="Brand Name" className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
            <input type="text" value={logo.tagline} onChange={(e) => setLogo({ ...logo, tagline: e.target.value })} placeholder="Tagline" className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
            <div className="flex items-center gap-2">
              <select value={logo.symbol} onChange={(e) => setLogo({ ...logo, symbol: e.target.value })} className="px-2 py-2 rounded border border-[#CBD5E1] text-sm">
                {["⚡", "🖨️", "🌐", "🛡️", "💎", "🚀"].map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <input type="color" value={logo.color} onChange={(e) => setLogo({ ...logo, color: e.target.value })} className="h-9 w-12" />
            </div>
          </div>
          <div className="p-8 rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] flex flex-col items-center justify-center gap-2">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl text-white shadow" style={{ backgroundColor: logo.color }}>{logo.symbol}</div>
            <div className="text-2xl font-extrabold tracking-wider" style={{ color: logo.color }}>{logo.brand}</div>
            <div className="text-[11px] font-bold tracking-widest text-[#64748B]">{logo.tagline}</div>
          </div>
        </div>
      )}

      {mode === "printable-calendar-maker" && (() => {
        const firstDay = new Date(calYear, calMonth, 1).getDay();
        const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
        const monthName = new Date(calYear, calMonth, 1).toLocaleString("en-IN", { month: "long" });
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3 no-print">
              <input type="text" value={calHeader} onChange={(e) => setCalHeader(e.target.value)} className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs flex-1" />
              <select value={calMonth} onChange={(e) => setCalMonth(Number(e.target.value))} className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs">
                {Array.from({ length: 12 }).map((_, m) => (
                  <option key={m} value={m}>{new Date(2026, m, 1).toLocaleString("en-IN", { month: "long" })}</option>
                ))}
              </select>
              <input type="number" value={calYear} onChange={(e) => setCalYear(Number(e.target.value))} className="w-24 px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
            </div>
            <div className="border border-[#0F172A] rounded-[12px] p-5 bg-white">
              <div className="text-center mb-3">
                <div className="text-xs font-bold text-[#059669] uppercase">{calHeader}</div>
                <h3 className="text-xl font-extrabold text-[#0F172A]">{monthName} {calYear}</h3>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <div key={d} className="font-extrabold py-1.5 bg-[#ECFDF5] text-[#047857] rounded">{d}</div>
                ))}
                {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} />)}
                {Array.from({ length: daysInMonth }).map((_, i) => (
                  <div key={i + 1} className={`py-2.5 rounded border border-[#F1F5F9] font-semibold ${(firstDay + i) % 7 === 0 ? "text-[#DC2626]" : "text-[#0F172A]"}`}>
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
