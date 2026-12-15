"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download, Printer } from "lucide-react";

export function PaymentQrWorkspace() {
  const [shopName, setShopName] = useState("Cyber Cafe Tools Counter");
  const [upiId, setUpiId] = useState("myshop@ybl");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("Print & Online Form Fee");
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  useEffect(() => {
    const params = new URLSearchParams({
      pa: upiId.trim() || "myshop@ybl",
      pn: shopName.trim() || "Cyber Cafe",
      cu: "INR",
    });
    if (amount.trim()) params.set("am", amount.trim());
    if (note.trim()) params.set("tn", note.trim());

    const upiUri = `upi://pay?${params.toString()}`;
    QRCode.toDataURL(upiUri, { width: 320, margin: 2 })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(""));
  }, [shopName, upiId, amount, note]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4 no-print">
        <h2 className="text-base font-bold text-[#0F172A]">Counter UPI QR Details</h2>

        <div>
          <label className="block text-xs font-semibold text-[#0F172A] mb-1">Shop / Cafe Name</label>
          <input
            type="text"
            value={shopName}
            onChange={(e) => setShopName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs outline-none focus:border-[#047857]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0F172A] mb-1">UPI ID (VPA)</label>
          <input
            type="text"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            placeholder="e.g. 9876543210@ybl"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs outline-none focus:border-[#047857]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#0F172A] mb-1">
              Fixed Amount (₹ Optional)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Leave blank for any"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs outline-none focus:border-[#047857]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0F172A] mb-1">Payment Note</label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs outline-none focus:border-[#047857]"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          {qrDataUrl && (
            <a
              href={qrDataUrl}
              download="cyber-cafe-upi-qr.png"
              className="flex-1 py-2.5 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              Download QR PNG
            </a>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="px-5 py-2.5 rounded-xl border border-[#E2E8F0] hover:border-[#047857] text-[#0F172A] text-xs font-bold flex items-center justify-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            Print Tent Card
          </button>
        </div>
      </div>

      {/* Printable Tent Card */}
      <div className="bg-white border-2 border-[#047857] rounded-2xl overflow-hidden shadow-md max-w-sm mx-auto w-full text-center">
        <div className="bg-[#047857] text-white py-4 px-5">
          <div className="text-xs uppercase tracking-wider opacity-90">Scan &amp; Pay via UPI</div>
          <div className="text-lg font-extrabold mt-0.5">{shopName || "Cyber Cafe"}</div>
        </div>
        <div className="p-6 flex flex-col items-center">
          {qrDataUrl && (
            <img
              src={qrDataUrl}
              alt="UPI Payment QR Code"
              className="w-56 h-56 border border-[#E2E8F0] rounded-xl p-2 bg-white"
            />
          )}
          {amount && (
            <div className="mt-3 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#047857] text-xs font-bold">
              Amount: ₹{amount}
            </div>
          )}
          <div className="mt-3 text-xs font-semibold text-[#0F172A]">{upiId}</div>
          <div className="mt-3 flex items-center gap-2 text-[11px] font-semibold text-[#475569]">
            <span className="px-2 py-0.5 rounded bg-[#F1F5F9]">GPay</span>
            <span className="px-2 py-0.5 rounded bg-[#F1F5F9]">PhonePe</span>
            <span className="px-2 py-0.5 rounded bg-[#F1F5F9]">Paytm</span>
            <span className="px-2 py-0.5 rounded bg-[#F1F5F9]">BHIM</span>
          </div>
        </div>
      </div>
    </div>
  );
}
