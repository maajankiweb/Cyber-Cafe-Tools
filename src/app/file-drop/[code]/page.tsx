"use client";

import { useParams } from "next/navigation";
import { useRef, useState } from "react";
import { Upload, CheckCircle2, AlertCircle, Printer, ShieldCheck } from "lucide-react";

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function MobileFileDropPage() {
  const params = useParams<{ code: string }>();
  const roomCode = (params?.code || "").toUpperCase();
  const inputRef = useRef<HTMLInputElement>(null);

  const [uploading, setUploading] = useState(false);
  const [sentFiles, setSentFiles] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = e.target.files;
    if (!list || list.length === 0) return;
    setError(null);
    setUploading(true);
    try {
      for (let i = 0; i < list.length; i++) {
        const file = list[i];
        if (file.size > 8 * 1024 * 1024) {
          setError(`"${file.name}" is larger than 8 MB.`);
          continue;
        }
        const dataUrl = await readFileAsDataUrl(file);
        const res = await fetch("/api/file-drop", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            room: roomCode,
            name: file.name,
            mimeType: file.type || "application/octet-stream",
            size: file.size,
            dataUrl,
          }),
        });
        if (!res.ok) {
          const data = (await res.json().catch(() => ({}))) as { error?: string };
          setError(data.error || `Failed to send ${file.name}`);
          continue;
        }
        setSentFiles((prev) => [file.name, ...prev]);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-[20px] border border-[#E2E8F0] shadow-lg p-6 text-center space-y-5">
        <div className="flex flex-col items-center gap-2">
          <span className="w-12 h-12 rounded-[14px] bg-[#047857] text-white flex items-center justify-center shadow-sm">
            <Printer className="w-6 h-6" />
          </span>
          <h1 className="text-lg font-extrabold text-[#0F172A]">Send Files to Counter PC</h1>
          <p className="text-xs text-[#64748B]">
            Room Code:{" "}
            <span className="font-extrabold tracking-[0.18em] text-[#047857] bg-[#ECFDF5] px-2 py-0.5 rounded">
              {roomCode}
            </span>
          </p>
        </div>

        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*,application/pdf,.doc,.docx"
          onChange={handleFiles}
          className="hidden"
        />

        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="w-full py-10 px-4 rounded-[16px] border-2 border-dashed border-[#10B981] bg-[#ECFDF5]/60 hover:bg-[#ECFDF5] active:scale-[0.99] transition-all flex flex-col items-center gap-2 disabled:opacity-60"
        >
          <Upload className="w-9 h-9 text-[#047857]" />
          <span className="text-sm font-bold text-[#047857]">
            {uploading ? "Sending files..." : "Tap to Select Photo or PDF"}
          </span>
          <span className="text-[11px] text-[#475569]">
            JPG, PNG, PDF • Max 8 MB per file
          </span>
        </button>

        {error && (
          <div className="flex items-center gap-2 text-left text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-[10px] p-3">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {sentFiles.length > 0 && (
          <div className="text-left space-y-2">
            <div className="text-xs font-bold text-[#047857] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              Sent to Counter PC ({sentFiles.length})
            </div>
            <ul className="space-y-1.5 max-h-40 overflow-y-auto">
              {sentFiles.map((name, idx) => (
                <li
                  key={`${name}-${idx}`}
                  className="text-xs text-[#334155] bg-[#F8FAFC] border border-[#E2E8F0] rounded-[8px] px-3 py-2 truncate"
                >
                  ✓ {name}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-start gap-2 text-left text-[11px] text-[#64748B] bg-[#F8FAFC] rounded-[10px] p-3">
          <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
          <span>Files auto-delete after 30 minutes or when the shop operator clears the room.</span>
        </div>
      </div>
    </div>
  );
}
