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
    heading: "AADHAAR SERVICE — SHOP RECEIPT",
    eid: "",
    service: "Address & Mobile Update",
    fee: "50",
    status: "Submitted / Under Process",
  },
  pan: {
    heading: "PAN APPLICATION — SHOP RECEIPT",
    eid: "",
    service: "New PAN (Form 49A) / Correction",
    fee: "107",
    status: "Submitted",
  },
  eshram: {
    heading: "e-SHRAM SERVICE — SHOP RECEIPT",
    eid: "",
    service: "e-Shram Card Registration & e-KYC",
    fee: "30",
    status: "Submitted",
  },
  cafe: {
    heading: "CYBER CAFE & CSC SERVICE RECEIPT",
    eid: "",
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
  const [dateTime, setDateTime] = useState(() => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  });
  const [applicantName, setApplicantName] = useState("");
  const [applicantMobile, setApplicantMobile] = useState("");
  const [serviceReq, setServiceReq] = useState(PRESET_DATA.aadhaar.service);
  const [fee, setFee] = useState(PRESET_DATA.aadhaar.fee);
  const [status, setStatus] = useState(PRESET_DATA.aadhaar.status);

  const [shopName, setShopName] = useState("");
  const [operatorName, setOperatorName] = useState("");
  const [shopMobile, setShopMobile] = useState("");
  const [shopAddress, setShopAddress] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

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

  const resetAll = () => {
    applyPreset("aadhaar");
    setArrangement("top-1");
    setTone("official");
    setApplicantName("");
    setApplicantMobile("");
    setShopName("");
    setOperatorName("");
    setShopMobile("");
    setShopAddress("");
    setStatusMsg("");
  };

  const exportPdf = async (printNow: boolean) => {
    if (!applicantName.trim() || !serviceReq.trim()) {
      setStatusMsg("Enter applicant name and service before printing the receipt.");
      return;
    }
    if (fee.trim() && !/^\d+(\.\d{1,2})?$/.test(fee.trim())) {
      setStatusMsg("Fee must be a number, e.g. 50 or 107.50.");
      return;
    }
    setStatusMsg("");
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const accent: [number, number, number] =
        tone === "bw" ? [15, 23, 42] : tone === "blue" ? [29, 78, 216] : [4, 120, 87];
      const drawSlip = (x: number, y: number, w: number, copyLabel: string) => {
        doc.setDrawColor(...accent);
        doc.setLineDashPattern([2, 1.5], 0);
        doc.rect(x, y, w, 62);
        doc.setLineDashPattern([], 0);
        doc.setTextColor(...accent);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        doc.text(doc.splitTextToSize(heading || "SERVICE RECEIPT", w - 34), x + 4, y + 7);
        doc.setFontSize(7);
        doc.setTextColor(100, 116, 139);
        doc.text(copyLabel, x + w - 4, y + 7, { align: "right" });
        doc.setDrawColor(...accent);
        doc.line(x + 4, y + 12, x + w - 4, y + 12);
        doc.setTextColor(15, 23, 42);
        doc.setFontSize(9);
        const rows: [string, string][] = [
          ["Ack / EID:", eid || "-"],
          ["Date:", dateTime || "-"],
          ["Applicant:", applicantName],
          ["Mobile:", applicantMobile || "-"],
          ["Service:", serviceReq],
          ["Fee:", fee.trim() ? `Rs. ${fee.trim()}` : "-"],
          ["Status:", status || "-"],
        ];
        rows.forEach(([k, v], i) => {
          const ry = y + 18 + i * 5.2;
          doc.setFont("helvetica", "normal");
          doc.setTextColor(100, 116, 139);
          doc.text(k, x + 4, ry);
          doc.setFont("helvetica", "bold");
          doc.setTextColor(15, 23, 42);
          doc.text(doc.splitTextToSize(v, w - 30)[0] || "", x + 26, ry);
        });
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(71, 85, 105);
        const shopLine = [shopName, operatorName, shopMobile].filter(Boolean).join(" • ");
        if (shopLine) doc.text(doc.splitTextToSize(shopLine, w - 8)[0], x + 4, y + 56);
        if (shopAddress.trim())
          doc.text(doc.splitTextToSize(shopAddress, w - 8)[0], x + 4, y + 59.5);
      };
      if (slipCount === 1) {
        drawSlip(12, 12, 186, "CUSTOMER COPY");
      } else if (slipCount === 2) {
        drawSlip(12, 12, 186, "CUSTOMER COPY");
        drawSlip(12, 82, 186, "SHOP RECORD");
      } else {
        drawSlip(10, 12, 92, "#1");
        drawSlip(108, 12, 92, "#2");
        drawSlip(10, 82, 92, "#3");
        drawSlip(108, 82, 92, "#4");
      }
      if (printNow) {
        doc.autoPrint();
        const win = window.open(doc.output("bloburl"), "_blank", "noopener,noreferrer");
        if (!win) setStatusMsg("Print window was blocked. Allow pop-ups or use PDF download.");
      } else {
        doc.save("service-receipt-slip.pdf");
      }
    } catch {
      setStatusMsg("Could not create the PDF. Please try again.");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[720px]">
      {/* Left Sidebar */}
      <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] bg-[var(--color-surface-muted)] flex flex-col justify-between max-h-[780px] no-print">
        <div className="p-4 space-y-5 overflow-y-auto flex-1">
          {statusMsg && (
            <p role="alert" className="text-xs font-semibold text-[var(--color-error-text)]">
              {statusMsg}
            </p>
          )}
          <p className="text-[11px] text-[var(--color-text-muted)]">
            This creates your shop&apos;s service receipt. It is not a government
            acknowledgment slip — enter the real Ack/EID from the official portal.
          </p>
          {/* 1. Service Receipt Presets */}
          <div className="space-y-2">
            <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10.5px] flex items-center justify-center">
                1
              </span>
              <span>Service Receipt Presets</span>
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
              <select aria-label="A4 sheet slip arrangement"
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
              <select aria-label="Color tone"
                value={tone}
                onChange={(e) => setTone(e.target.value as ColorTone)}
                className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              >
                <option value="official">Green Header</option>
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
              placeholder="Slip Heading" aria-label="Slip Heading"
              className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
            />
            <div className="grid grid-cols-2 gap-1.5">
              <input
                type="text"
                value={eid}
                onChange={(e) => setEid(e.target.value)}
                placeholder="EID / Ack No." aria-label="EID / Ack No."
                className="px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              />
              <input
                type="text"
                value={dateTime}
                onChange={(e) => setDateTime(e.target.value)}
                placeholder="Date & Time" aria-label="Date & Time"
                className="px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <input
                type="text"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="Applicant Name" aria-label="Applicant Name"
                className="px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              />
              <input
                type="text"
                value={applicantMobile}
                onChange={(e) => setApplicantMobile(e.target.value)}
                placeholder="Applicant Mobile" aria-label="Applicant Mobile"
                className="px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              />
            </div>
            <input
              type="text"
              value={serviceReq}
              onChange={(e) => setServiceReq(e.target.value)}
              placeholder="Service Requested" aria-label="Service Requested"
              className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
            />
            <div className="grid grid-cols-2 gap-1.5">
              <input
                type="text"
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                placeholder="Fee (₹)" aria-label="Fee (₹)"
                className="px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              />
              <input
                type="text"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                placeholder="Status" aria-label="Status"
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
              placeholder="Center / Shop Name" aria-label="Center / Shop Name"
              className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
            />
            <div className="grid grid-cols-2 gap-1.5">
              <input
                type="text"
                value={operatorName}
                onChange={(e) => setOperatorName(e.target.value)}
                placeholder="Operator Name" aria-label="Operator Name"
                className="px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              />
              <input
                type="text"
                value={shopMobile}
                onChange={(e) => setShopMobile(e.target.value)}
                placeholder="Shop Mobile" aria-label="Shop Mobile"
                className="px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
              />
            </div>
            <input
              type="text"
              value={shopAddress}
              onChange={(e) => setShopAddress(e.target.value)}
              placeholder="Center Address" aria-label="Center Address"
              className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px]"
            />
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="border-t border-[var(--color-border-default)] bg-[var(--color-surface-muted)] p-3.5 grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={resetAll}
            className="py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] font-bold inline-flex items-center justify-center gap-1"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => void exportPdf(false)}
            className="py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] font-bold inline-flex items-center justify-center gap-1"
          >
            <FileText className="w-3 h-3" aria-hidden="true" />
            PDF
          </button>
          <button
            type="button"
            onClick={() => void exportPdf(true)}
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
                      <strong className="text-[var(--color-text-primary)]">{eid || "—"}</strong>
                    </div>
                    <div>
                      <span className="text-[var(--color-text-muted)]">Date: </span>
                      <strong className="text-[var(--color-text-primary)]">{dateTime}</strong>
                    </div>
                    <div>
                      <span className="text-[var(--color-text-muted)]">Applicant: </span>
                      <strong className="text-[var(--color-text-primary)]">{applicantName || "—"}</strong>
                    </div>
                    <div>
                      <span className="text-[var(--color-text-muted)]">Mobile: </span>
                      <strong className="text-[var(--color-text-primary)]">{applicantMobile || "—"}</strong>
                    </div>
                    <div>
                      <span className="text-[var(--color-text-muted)]">Service: </span>
                      <strong className="text-[var(--color-text-primary)]">{serviceReq}</strong>
                    </div>
                    <div>
                      <span className="text-[var(--color-text-muted)]">Fee: </span>
                      <strong className="text-[var(--color-text-primary)]">{fee.trim() ? `₹${fee.trim()}` : "—"}</strong>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[var(--color-border-default)] flex items-center justify-between text-[9.5px] text-[var(--color-text-muted)]">
                    <span>
                      <strong>{shopName || "Shop Name"}</strong>
                      {operatorName || shopMobile ? ` (${[operatorName, shopMobile].filter(Boolean).join(" • ")})` : ""}
                      {shopAddress && <span className="block">{shopAddress}</span>}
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
            Shop receipt — not a government acknowledgment
          </span>
          <button
            type="button"
            onClick={() => void exportPdf(true)}
            className="px-4 py-1.5 rounded-[var(--radius-xs)] bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[11.5px] font-bold inline-flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
}
