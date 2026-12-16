"use client";

import { useState } from "react";
import { FileText, Printer, RotateCcw, ShieldCheck } from "lucide-react";

type SlipPreset = "aadhaar" | "pan" | "eshram" | "cafe";
type SlipArrangement = "top-1" | "dual-2" | "quad-4";
type ColorTone = "official" | "bw" | "blue";

const PRESET_DATA: Record<
  SlipPreset,
  { heading: string; eid: string; service: string; fee: string; status: string }
> = {
  aadhaar: {
    heading: "AADHAAR ENROLMENT / UPDATE ACKNOWLEDGMENT",
    eid: "1234/56789/01234",
    service: "Address & Mobile Update",
    fee: "50",
    status: "Submitted / Under Process",
  },
  pan: {
    heading: "PAN CARD APPLICATION ACKNOWLEDGMENT SLIP",
    eid: "N-884019283746501",
    service: "New PAN (Form 49A) / Correction",
    fee: "107",
    status: "Submitted to Protean / UTIITSL",
  },
  eshram: {
    heading: "e-SHRAM UAN REGISTRATION SLIP",
    eid: "UAN-3100-4928-1120",
    service: "e-Shram Card Registration & e-KYC",
    fee: "30",
    status: "UAN Generated",
  },
  cafe: {
    heading: "CYBER CAFE & CSC SERVICE RECEIPT",
    eid: "CCT-2026-0412",
    service: "Online Form & Print Service",
    fee: "60",
    status: "Completed",
  },
};

export function AadhaarPanSlipWorkspace() {
  const [preset, setPreset] = useState<SlipPreset>("aadhaar");
  const [arrangement, setArrangement] = useState<SlipArrangement>("top-1");
  const [tone, setTone] = useState<ColorTone>("official");

  const [heading, setHeading] = useState(PRESET_DATA.aadhaar.heading);
  const [eid, setEid] = useState(PRESET_DATA.aadhaar.eid);
  const [dateTime, setDateTime] = useState("15-12-2026 17:15 PM");
  const [applicantName, setApplicantName] = useState("Rahul Kumar");
  const [applicantMobile, setApplicantMobile] = useState("+91 98765 43210");
  const [serviceReq, setServiceReq] = useState(PRESET_DATA.aadhaar.service);
  const [fee, setFee] = useState(PRESET_DATA.aadhaar.fee);
  const [status, setStatus] = useState(PRESET_DATA.aadhaar.status);

  const [shopName, setShopName] = useState("Jan Seva Cyber Cafe & CSC");
  const [operatorName, setOperatorName] = useState("Ashish Kumar");
  const [shopMobile, setShopMobile] = useState("+91 91234 56789");
  const [shopAddress, setShopAddress] = useState("Main Road, Patna, Bihar");

  const applyPreset = (id: SlipPreset) => {
    setPreset(id);
    const d = PRESET_DATA[id];
    setHeading(d.heading);
    setEid(d.eid);
    setServiceReq(d.service);
    setFee(d.fee);
    setStatus(d.status);
  };

  const headerAccent =
    tone === "bw" ? "#0f172a" : tone === "blue" ? "#1d4ed8" : "#047857";

  const slipCount = arrangement === "top-1" ? 1 : arrangement === "dual-2" ? 2 : 4;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[720px]">
      {/* Left Sidebar */}
      <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] bg-[var(--color-surface-muted)] flex flex-col justify-between max-h-[780px] no-print">
        <div className="p-4 space-y-5 overflow-y-auto flex-1">
          {/* 1. Government Slip Presets */}
          <div className="space-y-2">
            <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10.5px] flex items-center justify-center">
                1
              </span>
              <span>Government Slip Presets</span>
            </h2>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: "aadhaar", label: "Aadhaar" },
                  { id: "pan", label: "PAN Card" },
                  { id: "eshram", label: "e-Shram" },
                  { id: "cafe", label: "Cyber Cafe" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => applyPreset(item.id)}
                  className={`py-1.5 px-2.5 rounded-[var(--radius-xs)] text-[11px] font-bold border ${
                    preset === item.id
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Paper Conservation Layout */}
          <div className="space-y-2 pt-3 border-t border-[var(--color-border-default)]">
            <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10.5px] flex items-center justify-center">
                2
              </span>
              <span>Paper Conservation Layout</span>
            </h2>
            <div>
              <label className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1">
                A4 Sheet Slip Arrangement
              </label>
              <select
                value={arrangement}
                onChange={(e) => setArrangement(e.target.value as SlipArrangement)}
                className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              >
                <option value="top-1">Top 1 Slip (Leaves Lower 65% Blank)</option>
                <option value="dual-2">Dual Slips (Customer + Shop Record)</option>
                <option value="quad-4">Quad 4 Slips (Batch Receipts Grid)</option>
              </select>
            </div>
            <div>
              <label className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1">
                Color Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value as ColorTone)}
                className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              >
                <option value="official">Official Header</option>
                <option value="bw">B&amp;W Laser (Eco)</option>
                <option value="blue">Cyber Blue</option>
              </select>
            </div>
          </div>

          {/* 3. Receipt Information */}
          <div className="space-y-2 pt-3 border-t border-[var(--color-border-default)]">
            <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10.5px] flex items-center justify-center">
                3
              </span>
              <span>Receipt Information</span>
            </h2>
            <input
              type="text"
              value={heading}
              onChange={(e) => setHeading(e.target.value)}
              placeholder="Slip Heading"
              className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
            />
            <div className="grid grid-cols-2 gap-1.5">
              <input
                type="text"
                value={eid}
                onChange={(e) => setEid(e.target.value)}
                placeholder="EID / Ack No."
                className="px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              />
              <input
                type="text"
                value={dateTime}
                onChange={(e) => setDateTime(e.target.value)}
                placeholder="Date & Time"
                className="px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <input
                type="text"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="Applicant Name"
                className="px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              />
              <input
                type="text"
                value={applicantMobile}
                onChange={(e) => setApplicantMobile(e.target.value)}
                placeholder="Applicant Mobile"
                className="px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              />
            </div>
            <input
              type="text"
              value={serviceReq}
              onChange={(e) => setServiceReq(e.target.value)}
              placeholder="Service Requested"
              className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
            />
            <div className="grid grid-cols-2 gap-1.5">
              <input
                type="text"
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                placeholder="Fee (₹)"
                className="px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              />
              <input
                type="text"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                placeholder="Status"
                className="px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              />
            </div>
          </div>

          {/* 4. Cyber Cafe Stamp */}
          <div className="space-y-2 pt-3 border-t border-[var(--color-border-default)]">
            <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10.5px] flex items-center justify-center">
                4
              </span>
              <span>Cyber Cafe Stamp</span>
            </h2>
            <input
              type="text"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              placeholder="Center / Shop Name"
              className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
            />
            <div className="grid grid-cols-2 gap-1.5">
              <input
                type="text"
                value={operatorName}
                onChange={(e) => setOperatorName(e.target.value)}
                placeholder="Operator Name"
                className="px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              />
              <input
                type="text"
                value={shopMobile}
                onChange={(e) => setShopMobile(e.target.value)}
                placeholder="Shop Mobile"
                className="px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              />
            </div>
            <input
              type="text"
              value={shopAddress}
              onChange={(e) => setShopAddress(e.target.value)}
              placeholder="Center Address"
              className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
            />
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="border-t border-[var(--color-border-default)] bg-[var(--color-surface-muted)] p-3.5 grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => applyPreset("aadhaar")}
            className="py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] font-bold inline-flex items-center justify-center gap-1"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] font-bold inline-flex items-center justify-center gap-1"
          >
            <FileText className="w-3 h-3" aria-hidden="true" />
            PDF
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="py-2 rounded-[var(--radius-xs)] bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[11px] font-bold inline-flex items-center justify-center gap-1"
          >
            <Printer className="w-3 h-3" aria-hidden="true" />
            Print Slip
          </button>
        </div>
      </aside>

      {/* Right Live A4 Slip Preview */}
      <div className="lg:col-span-8 bg-[var(--color-surface-subtle)] flex flex-col justify-between">
        <div className="px-4 py-2.5 border-b border-[var(--color-border-default)] bg-[var(--color-surface-muted)] flex items-center justify-between text-[11px] font-bold no-print">
          <span className="px-2.5 py-0.5 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)]">
            {arrangement === "top-1"
              ? "Top 1 Slip (65% Paper Saved)"
              : arrangement === "dual-2"
              ? "Dual Slips (50% Paper Saved)"
              : "Quad 4 Slips Grid"}
          </span>
          <span className="text-[var(--color-text-muted)]">A4 (210 × 297 mm)</span>
        </div>

        <div
          className="flex-1 p-6 flex items-start justify-center overflow-auto"
          style={{
            backgroundImage: "radial-gradient(var(--color-border-strong) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        >
          <div className="w-full max-w-[640px] bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] shadow-[var(--shadow-sheet)] p-6 space-y-4">
            <div className={slipCount === 4 ? "grid grid-cols-1 sm:grid-cols-2 gap-3" : "space-y-4"}>
              {Array.from({ length: slipCount }).map((_, idx) => (
                <div
                  key={idx}
                  className="border-2 border-dashed rounded-[var(--radius-xs)] p-4 space-y-2.5"
                  style={{ borderColor: headerAccent }}
                >
                  <div
                    className="pb-2 border-b flex items-center justify-between gap-2"
                    style={{ borderColor: headerAccent }}
                  >
                    <div className="text-[11px] font-extrabold" style={{ color: headerAccent }}>
                      {heading}
                    </div>
                    <span className="text-[9.5px] font-bold text-[var(--color-text-muted)] shrink-0">
                      {slipCount === 2 ? (idx === 0 ? "CUSTOMER COPY" : "SHOP RECORD") : `#${idx + 1}`}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-y-1 gap-x-3 text-[10.5px]">
                    <div>
                      <span className="text-[var(--color-text-muted)]">Ack / EID: </span>
                      <strong className="text-[var(--color-text-primary)]">{eid}</strong>
                    </div>
                    <div>
                      <span className="text-[var(--color-text-muted)]">Date: </span>
                      <strong className="text-[var(--color-text-primary)]">{dateTime}</strong>
                    </div>
                    <div>
                      <span className="text-[var(--color-text-muted)]">Applicant: </span>
                      <strong className="text-[var(--color-text-primary)]">{applicantName}</strong>
                    </div>
                    <div>
                      <span className="text-[var(--color-text-muted)]">Mobile: </span>
                      <strong className="text-[var(--color-text-primary)]">{applicantMobile}</strong>
                    </div>
                    <div>
                      <span className="text-[var(--color-text-muted)]">Service: </span>
                      <strong className="text-[var(--color-text-primary)]">{serviceReq}</strong>
                    </div>
                    <div>
                      <span className="text-[var(--color-text-muted)]">Fee: </span>
                      <strong className="text-[var(--color-text-primary)]">₹{fee}</strong>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[var(--color-border-default)] flex items-center justify-between text-[9.5px] text-[var(--color-text-muted)]">
                    <span>
                      <strong>{shopName}</strong> ({operatorName} • {shopMobile})
                    </span>
                    <span className="font-bold" style={{ color: headerAccent }}>
                      {status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 py-2.5 border-t border-[var(--color-border-default)] bg-[var(--color-surface-muted)] flex flex-wrap items-center justify-between gap-2 no-print">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--color-text-secondary)]">
            <ShieldCheck className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
            Top-Aligned Paper Conservation Ready
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-1.5 rounded-[var(--radius-xs)] bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[11.5px] font-bold inline-flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            Direct Print Slip / Save PDF
          </button>
        </div>
      </div>
    </div>
  );
}
