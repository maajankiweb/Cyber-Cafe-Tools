"use client";

import { useRef, useState } from "react";
import {
  X,
  Store,
  Download,
  Upload,
  CheckCircle2,
  AlertCircle,
  Save,
} from "lucide-react";
import {
  exportAllCafeDataJson,
  importAllCafeDataJson,
  triggerJsonDownload,
  useShopProfile,
  type ShopProfile,
} from "@/lib/shopProfile";

interface ShopProfileModalProps {
  open: boolean;
  onClose: () => void;
}

export function ShopProfileModal({ open, onClose }: ShopProfileModalProps) {
  const { profile, updateProfile } = useShopProfile();
  const [draft, setDraft] = useState<ShopProfile>(profile);
  const [tab, setTab] = useState<"profile" | "backup">("profile");
  const [status, setStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const current =
    draft.shopName === "" &&
    draft.phone === "" &&
    draft.upiId === "" &&
    (profile.shopName || profile.phone || profile.upiId)
      ? profile
      : draft;

  const setField = (key: keyof ShopProfile, val: string) => {
    setDraft((prev) => ({
      ...current,
      ...prev,
      [key]: val,
    }));
    setStatus(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(current);
    setStatus({ type: "ok", msg: "Shop Profile saved! Auto-fill enabled across tools." });
  };

  const handleExport = () => {
    const { json, keyCount } = exportAllCafeDataJson();
    const stamp = new Date().toISOString().slice(0, 10);
    triggerJsonDownload(`cyber-cafe-backup-${stamp}.json`, json);
    setStatus({
      type: "ok",
      msg: `Backup downloaded (${keyCount} saved records included).`,
    });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = importAllCafeDataJson(text);
      if (res.ok) {
        setStatus({
          type: "ok",
          msg: `Restored ${res.count} records successfully!`,
        });
      } else {
        setStatus({ type: "err", msg: res.error || "Invalid backup file." });
      }
    } catch {
      setStatus({ type: "err", msg: "Could not read backup file." });
    } finally {
      e.target.value = "";
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shop Branding Profile and Data Backup"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-[18px] border border-[#E2E8F0] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E8F0] bg-[#FAFBFD]">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-[10px] bg-[#ECFDF5] text-[#047857] flex items-center justify-center">
              <Store className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-[#0F172A]">Shop Profile &amp; Data Backup</h2>
              <p className="text-[11px] text-[#64748B]">
                Save once — auto-fill in Receipts, QR Standees &amp; Galla Hisab
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex border-b border-[#E2E8F0] px-5 pt-3 gap-4 bg-white">
          <button
            type="button"
            onClick={() => {
              setTab("profile");
              setStatus(null);
            }}
            className={`pb-2.5 text-xs font-bold border-b-2 transition-colors ${
              tab === "profile"
                ? "border-[#047857] text-[#047857]"
                : "border-transparent text-[#64748B] hover:text-[#0F172A]"
            }`}
          >
            Shop Branding
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("backup");
              setStatus(null);
            }}
            className={`pb-2.5 text-xs font-bold border-b-2 transition-colors ${
              tab === "backup"
                ? "border-[#047857] text-[#047857]"
                : "border-transparent text-[#64748B] hover:text-[#0F172A]"
            }`}
          >
            Backup / Restore (JSON)
          </button>
        </div>

        <div className="p-5 max-h-[75vh] overflow-y-auto">
          {status && (
            <div
              className={`mb-4 flex items-center gap-2 rounded-[10px] px-3.5 py-2.5 text-xs font-medium ${
                status.type === "ok"
                  ? "bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]"
                  : "bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA]"
              }`}
            >
              {status.type === "ok" ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{status.msg}</span>
            </div>
          )}

          {tab === "profile" ? (
            <form onSubmit={handleSave} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                    Shop / Cyber Café Name
                  </label>
                  <input
                    type="text"
                    value={current.shopName}
                    onChange={(e) => setField("shopName", e.target.value)}
                    placeholder="e.g. Sharma Cyber Cafe & CSC"
                    className="w-full rounded-[10px] border border-[#CBD5E1] px-3 py-2 text-xs outline-none focus:border-[#047857]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                    Owner Name
                  </label>
                  <input
                    type="text"
                    value={current.ownerName}
                    onChange={(e) => setField("ownerName", e.target.value)}
                    placeholder="e.g. Rajesh Sharma"
                    className="w-full rounded-[10px] border border-[#CBD5E1] px-3 py-2 text-xs outline-none focus:border-[#047857]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                    Mobile / WhatsApp Number
                  </label>
                  <input
                    type="text"
                    value={current.phone}
                    onChange={(e) => setField("phone", e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full rounded-[10px] border border-[#CBD5E1] px-3 py-2 text-xs outline-none focus:border-[#047857]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                    UPI ID (for Payment QR)
                  </label>
                  <input
                    type="text"
                    value={current.upiId}
                    onChange={(e) => setField("upiId", e.target.value)}
                    placeholder="e.g. myshop@ybl"
                    className="w-full rounded-[10px] border border-[#CBD5E1] px-3 py-2 text-xs outline-none focus:border-[#047857]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={current.email}
                    onChange={(e) => setField("email", e.target.value)}
                    placeholder="shop@example.com"
                    className="w-full rounded-[10px] border border-[#CBD5E1] px-3 py-2 text-xs outline-none focus:border-[#047857]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                    GST Number (Optional)
                  </label>
                  <input
                    type="text"
                    value={current.gstNumber}
                    onChange={(e) => setField("gstNumber", e.target.value)}
                    placeholder="e.g. 10ABCDE1234F1Z5"
                    className="w-full rounded-[10px] border border-[#CBD5E1] px-3 py-2 text-xs outline-none focus:border-[#047857]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                  Shop Address
                </label>
                <input
                  type="text"
                  value={current.address}
                  onChange={(e) => setField("address", e.target.value)}
                  placeholder="Main Road, Near Block Office, Patna, Bihar"
                  className="w-full rounded-[10px] border border-[#CBD5E1] px-3 py-2 text-xs outline-none focus:border-[#047857]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                  Receipt Footer Note
                </label>
                <input
                  type="text"
                  value={current.footerNote}
                  onChange={(e) => setField("footerNote", e.target.value)}
                  className="w-full rounded-[10px] border border-[#CBD5E1] px-3 py-2 text-xs outline-none focus:border-[#047857]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-[10px] border border-[#E2E8F0] text-xs font-semibold text-[#475569] hover:bg-[#F8FAFC]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#047857] hover:bg-[#065F46] text-white text-xs font-bold transition-colors"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save Shop Profile
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-2">
                <h3 className="text-xs font-bold text-[#0F172A]">Export Full Local Backup (.JSON)</h3>
                <p className="text-[11px] text-[#64748B] leading-relaxed">
                  Downloads your Shop Profile, Daily Galla Hisab, Income/Expense records, Job Orders,
                  Pinned Tools, and Notepad notes into one safe JSON file on your PC.
                </p>
                <button
                  type="button"
                  onClick={handleExport}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#047857] hover:bg-[#065F46] text-white text-xs font-bold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Backup (.JSON)
                </button>
              </div>

              <div className="rounded-[12px] border border-[#E2E8F0] bg-white p-4 space-y-2">
                <h3 className="text-xs font-bold text-[#0F172A]">Restore from Backup (.JSON)</h3>
                <p className="text-[11px] text-[#64748B] leading-relaxed">
                  Select a previously downloaded `cyber-cafe-backup-*.json` file to restore all your
                  saved records in this browser.
                </p>
                <input
                  ref={fileRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportFile}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] border border-[#047857] text-[#047857] hover:bg-[#ECFDF5] text-xs font-bold transition-colors"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Choose Backup File to Restore
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
