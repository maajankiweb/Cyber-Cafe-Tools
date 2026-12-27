"use client";

import { useCallback, useEffect, useState } from "react";
import QRCode from "qrcode";
import {
  QrCode,
  RefreshCw,
  Trash2,
  Download,
  Copy,
  Check,
  Smartphone,
  FileText,
  Image as ImageIcon,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";

interface DropFile {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  dataUrl: string;
  uploadedAt: number;
}

function makeRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function CustomerFileDropWorkspace() {
  const [roomCode, setRoomCode] = useState<string>("");
  const [origin, setOrigin] = useState<string>("");
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [files, setFiles] = useState<DropFile[]>([]);
  const [copied, setCopied] = useState(false);
  const [polling, setPolling] = useState(true);
  const [expiresIn, setExpiresIn] = useState(30);

  useEffect(() => {
    setOrigin(window.location.origin);
    setRoomCode(makeRoomCode());
  }, []);

  const uploadUrl = roomCode && origin ? `${origin}/file-drop/${roomCode}` : "";

  useEffect(() => {
    if (!uploadUrl) return;
    QRCode.toDataURL(uploadUrl, { width: 260, margin: 2, color: { dark: "#047857", light: "#FFFFFF" } })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(""));
  }, [uploadUrl]);

  const fetchFiles = useCallback(async () => {
    if (!roomCode) return;
    try {
      const res = await fetch(`/api/file-drop?room=${encodeURIComponent(roomCode)}`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = (await res.json()) as { files?: DropFile[]; expiresInMinutes?: number };
      setFiles(data.files || []);
      if (data.expiresInMinutes) setExpiresIn(data.expiresInMinutes);
    } catch {
      // ignore transient network issues
    }
  }, [roomCode]);

  useEffect(() => {
    if (!roomCode || !polling) return;
    fetchFiles();
    const timer = window.setInterval(fetchFiles, 2500);
    return () => window.clearInterval(timer);
  }, [roomCode, polling, fetchFiles]);

  const handleClearRoom = async () => {
    if (!roomCode) return;
    await fetch(`/api/file-drop?room=${encodeURIComponent(roomCode)}`, { method: "DELETE" }).catch(
      () => undefined
    );
    setFiles([]);
  };

  const handleNewRoom = () => {
    setFiles([]);
    setRoomCode(makeRoomCode());
  };

  const copyLink = async () => {
    if (!uploadUrl) return;
    try {
      await navigator.clipboard.writeText(uploadUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const downloadFile = (file: DropFile) => {
    const a = document.createElement("a");
    a.href = file.dataUrl;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: QR Code Card */}
        <div className="lg:col-span-5 bg-white rounded-[16px] border border-[#E2E8F0] p-5 flex flex-col items-center text-center shadow-xs">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#047857] text-[11px] font-bold mb-3">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Ask Customer to Scan QR</span>
          </div>

          <div className="w-[230px] h-[230px] rounded-[16px] border-2 border-dashed border-[#10B981]/50 bg-[#F8FAFC] flex items-center justify-center p-2">
            {qrDataUrl ? (
              <img src={qrDataUrl} alt="Customer File Drop QR Code" className="w-full h-full object-contain rounded-[10px]" />
            ) : (
              <QrCode className="w-12 h-12 text-[#94A3B8] animate-pulse" />
            )}
          </div>

          <div className="mt-4 w-full rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2.5">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
              Temporary Room Code
            </div>
            <div className="text-2xl font-extrabold tracking-[0.25em] text-[#047857] mt-0.5">
              {roomCode || "------"}
            </div>
            <div className="text-[11px] text-[#64748B] mt-1">
              Auto-expires in ~{expiresIn} min • Max 8 MB/file
            </div>
          </div>

          <div className="mt-3.5 w-full flex flex-wrap gap-2 justify-center">
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] border border-[#E2E8F0] bg-white hover:bg-[#ECFDF5] text-xs font-semibold text-[#0F172A] transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#047857]" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Copied!" : "Copy Link"}
            </button>
            {uploadUrl && (
              <a
                href={uploadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-semibold text-[#0F172A] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open Upload Page
              </a>
            )}
            <button
              type="button"
              onClick={handleNewRoom}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] bg-[#047857] hover:bg-[#065F46] text-white text-xs font-bold transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              New QR
            </button>
          </div>

          <div className="mt-4 flex items-start gap-2 text-left text-[11px] text-[#475569] bg-[#ECFDF5]/60 border border-[#A7F3D0]/70 rounded-[10px] p-3">
            <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
            <span>
              No WhatsApp saving needed! Customer scans QR, picks Photo/PDF on phone, and it appears
              here automatically. Works best on a single server or local shop Wi-Fi.
            </span>
          </div>
        </div>

        {/* Right: Incoming Files Inbox */}
        <div className="lg:col-span-7 bg-white rounded-[16px] border border-[#E2E8F0] p-5 flex flex-col shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#E2E8F0]">
            <div>
              <h3 className="text-sm font-bold text-[#0F172A]">
                Received Files ({files.length})
              </h3>
              <p className="text-[11px] text-[#64748B]">
                {polling ? "Live listening every 2.5 seconds..." : "Auto-refresh paused"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPolling((v) => !v)}
                className="px-3 py-1.5 rounded-[8px] border border-[#E2E8F0] text-[11px] font-semibold text-[#334155] hover:bg-[#F8FAFC]"
              >
                {polling ? "Pause" : "Resume"}
              </button>
              <button
                type="button"
                onClick={fetchFiles}
                className="px-3 py-1.5 rounded-[8px] border border-[#E2E8F0] text-[11px] font-semibold text-[#334155] hover:bg-[#F8FAFC]"
              >
                Refresh
              </button>
              <button
                type="button"
                onClick={handleClearRoom}
                disabled={files.length === 0}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] border border-[#FECACA] bg-[#FEF2F2] text-[11px] font-semibold text-[#B91C1C] disabled:opacity-40"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            </div>
          </div>

          {files.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-14 text-center">
              <div className="w-14 h-14 rounded-full bg-[#ECFDF5] text-[#047857] flex items-center justify-center mb-3">
                <QrCode className="w-7 h-7" />
              </div>
              <p className="text-sm font-bold text-[#0F172A]">Waiting for customer files...</p>
              <p className="text-xs text-[#64748B] max-w-xs mt-1">
                Scan the QR code with any phone camera to send Aadhaar photos, Passport selfies, or PDFs directly here.
              </p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[460px] overflow-y-auto pr-1">
              {files.map((file) => {
                const isImg = file.mimeType.startsWith("image/");
                return (
                  <div
                    key={file.id}
                    className="rounded-[12px] border border-[#E2E8F0] p-3 flex flex-col gap-2.5 bg-[#FAFBFD]"
                  >
                    <div className="flex items-center gap-2.5">
                      {isImg ? (
                        <img
                          src={file.dataUrl}
                          alt={file.name}
                          className="w-12 h-12 rounded-[8px] object-cover border border-[#E2E8F0] shrink-0"
                        />
                      ) : (
                        <span className="w-12 h-12 rounded-[8px] bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center shrink-0">
                          <FileText className="w-6 h-6" />
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-[#0F172A] truncate" title={file.name}>
                          {file.name}
                        </div>
                        <div className="text-[11px] text-[#64748B] flex items-center gap-1 mt-0.5">
                          {isImg ? <ImageIcon className="w-3 h-3" /> : <FileText className="w-3 h-3" />}
                          <span>{formatBytes(file.size)}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => downloadFile(file)}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-[8px] bg-[#047857] hover:bg-[#065F46] text-white text-xs font-bold transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download to PC
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
