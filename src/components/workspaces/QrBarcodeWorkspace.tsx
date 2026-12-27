"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import JsBarcode from "jsbarcode";
import jsQR from "jsqr";
import { Download, Upload, Copy, Camera, StopCircle, AlertCircle, CheckCircle2 } from "lucide-react";
import { downloadBlob } from "@/lib/pdfjs";

const escWifi = (v: string) => v.replace(/([\\;,:"])/g, "\\$1");
const escVcard = (v: string) => v.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
function ean13CheckDigit(first12: string): number {
  const sum = first12.split("").reduce((acc, ch, i) => acc + Number(ch) * (i % 2 === 0 ? 1 : 3), 0);
  return (10 - (sum % 10)) % 10;
}

export type QrBarcodeMode = "qr-code-generator" | "qr-code-scanner" | "barcode-generator";

export function QrBarcodeWorkspace({
  mode,
  title,
}: {
  mode: QrBarcodeMode;
  title: string;
}) {
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  // Universal QR Generator
  const [qrType, setQrType] = useState<"url" | "wifi" | "text" | "vcard" | "email" | "phone" | "whatsapp" | "upi" | "location">("url");
  const [qrVal, setQrVal] = useState("https://cybercafetools.in");
  const [wifiSsid, setWifiSsid] = useState("CyberCafe_WiFi");
  const [wifiPass, setWifiPass] = useState("12345678");
  const [wifiEnc, setWifiEnc] = useState<"WPA" | "WEP" | "nopass">("WPA");
  const [vcName, setVcName] = useState("Amit Kumar");
  const [vcPhone, setVcPhone] = useState("+919876543210");
  const [vcEmail, setVcEmail] = useState("amit@example.com");
  const [upiId, setUpiId] = useState("shop@upi");
  const [upiName, setUpiName] = useState("Cyber Cafe");
  const [upiAmt, setUpiAmt] = useState("");
  const [lat, setLat] = useState("25.5941");
  const [lng, setLng] = useState("85.1376");
  const [fgColor, setFgColor] = useState("#0F172A");
  const [bgColor, setBgColor] = useState("#FFFFFF");
  const [qrDataUrl, setQrDataUrl] = useState("");

  // Barcode Generator
  const [bcFormat, setBcFormat] = useState<"CODE128" | "EAN13" | "CODE39">("CODE128");
  const [bcValue, setBcValue] = useState("CYBERCAFE2026");
  const bcSvgRef = useRef<SVGSVGElement | null>(null);

  // Scanner
  const [scanResult, setScanResult] = useState("");
  const [camActive, setCamActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Returns { payload } or { error } — never silently substitutes sample data.
  const buildQrPayload = (): { payload?: string; error?: string } => {
    switch (qrType) {
      case "wifi": {
        if (!wifiSsid.trim()) return { error: "Enter the WiFi name (SSID)." };
        if (wifiEnc !== "nopass" && !wifiPass) return { error: "Enter the WiFi password, or choose “No Password”." };
        return {
          payload:
            wifiEnc === "nopass"
              ? `WIFI:T:nopass;S:${escWifi(wifiSsid)};;`
              : `WIFI:T:${wifiEnc};S:${escWifi(wifiSsid)};P:${escWifi(wifiPass)};;`,
        };
      }
      case "vcard": {
        if (!vcName.trim() && !vcPhone.trim()) return { error: "Enter at least a name or phone for the contact card." };
        const lines = ["BEGIN:VCARD", "VERSION:3.0"];
        if (vcName.trim()) lines.push(`FN:${escVcard(vcName.trim())}`);
        if (vcPhone.trim()) lines.push(`TEL:${escVcard(vcPhone.trim())}`);
        if (vcEmail.trim()) lines.push(`EMAIL:${escVcard(vcEmail.trim())}`);
        lines.push("END:VCARD");
        return { payload: lines.join("\r\n") };
      }
      case "email":
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(qrVal.trim())
          ? { payload: `mailto:${qrVal.trim()}` }
          : { error: "Enter a valid email address." };
      case "phone": {
        const digits = qrVal.replace(/[^\d+]/g, "");
        return digits.replace(/\D/g, "").length >= 7
          ? { payload: `tel:${digits}` }
          : { error: "Enter a valid phone number." };
      }
      case "whatsapp": {
        const digits = qrVal.replace(/\D/g, "");
        return digits.length >= 10
          ? { payload: `https://wa.me/${digits}` }
          : { error: "Enter the WhatsApp number with country code (e.g. 919876543210)." };
      }
      case "upi": {
        if (!/^[\w.-]+@[\w.-]+$/.test(upiId.trim())) return { error: "Enter a valid UPI ID (e.g. name@okaxis)." };
        if (!upiName.trim()) return { error: "Enter the payee name." };
        let am = "";
        if (upiAmt.trim()) {
          const n = Number(upiAmt);
          if (!Number.isFinite(n) || n <= 0) return { error: "Amount must be more than ₹0, or leave it blank." };
          am = `&am=${n.toFixed(2)}`;
        }
        return {
          payload: `upi://pay?pa=${encodeURIComponent(upiId.trim())}&pn=${encodeURIComponent(upiName.trim())}${am}&cu=INR`,
        };
      }
      case "location": {
        const la = Number(lat);
        const ln = Number(lng);
        return Number.isFinite(la) && la >= -90 && la <= 90 && Number.isFinite(ln) && ln >= -180 && ln <= 180
          ? { payload: `geo:${la},${ln}` }
          : { error: "Latitude must be −90 to 90 and longitude −180 to 180." };
      }
      default:
        return qrVal.trim() ? { payload: qrVal.trim() } : { error: "Enter the URL or text to encode." };
    }
  };

  useEffect(() => {
    if (mode !== "qr-code-generator") return;
    const { payload, error: payloadError } = buildQrPayload();
    if (!payload) {
      setQrDataUrl("");
      setError(payloadError || "Check the QR details.");
      return;
    }
    if (fgColor.toLowerCase() === bgColor.toLowerCase()) {
      setQrDataUrl("");
      setError("Foreground and background colours are the same — the QR would be invisible. Pick contrasting colours.");
      return;
    }
    let cancelled = false;
    QRCode.toDataURL(payload, {
      width: 720,
      margin: 2,
      color: { dark: fgColor, light: bgColor },
    })
      .then((url) => {
        if (cancelled) return;
        setQrDataUrl(url);
        setError("");
      })
      .catch(() => {
        if (cancelled) return;
        setQrDataUrl("");
        setError("Could not generate QR code — the text may be too long for one QR code.");
      });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, qrType, qrVal, wifiSsid, wifiPass, wifiEnc, vcName, vcPhone, vcEmail, upiId, upiName, upiAmt, lat, lng, fgColor, bgColor]);

  const [bcValid, setBcValid] = useState(false);
  useEffect(() => {
    if (mode !== "barcode-generator" || !bcSvgRef.current) return;
    const value = bcValue.trim();
    const fail = (msg: string) => {
      // Clear the previous barcode so a stale code can never be downloaded.
      if (bcSvgRef.current) bcSvgRef.current.innerHTML = "";
      setBcValid(false);
      setError(msg);
    };
    if (!value) return fail("Enter a barcode value.");
    if (bcFormat === "EAN13") {
      if (!/^\d{12,13}$/.test(value)) return fail("EAN-13 needs exactly 12 digits (check digit added) or 13 digits including the check digit.");
      if (value.length === 13 && ean13CheckDigit(value.slice(0, 12)) !== Number(value[12])) {
        return fail(`Wrong EAN-13 check digit: for ${value.slice(0, 12)} it should be ${ean13CheckDigit(value.slice(0, 12))}, not ${value[12]}.`);
      }
    }
    if (bcFormat === "CODE39" && !/^[0-9A-Z \-.$/+%]+$/.test(value)) {
      return fail("Code 39 allows only capital letters, digits, space and - . $ / + % (no lowercase).");
    }
    try {
      JsBarcode(bcSvgRef.current, value, {
        format: bcFormat,
        lineColor: "#0F172A",
        width: 2,
        height: 80,
        displayValue: true,
      });
      setBcValid(true);
      setError("");
    } catch {
      fail(`Invalid input for ${bcFormat}.`);
    }
  }, [mode, bcFormat, bcValue]);

  const handleScanImage = (file: File) => {
    setError("");
    setStatus("");
    setScanResult("");
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file (JPG/PNG) containing a QR code or barcode.");
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      setError("Could not read that image file. Try a JPG or PNG screenshot/photo of the code.");
    };
    img.onload = async () => {
      const c = document.createElement("canvas");
      c.width = img.width;
      c.height = img.height;
      const ctx = c.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, c.width, c.height);
      const code = jsQR(data.data, c.width, c.height, { inversionAttempts: "attemptBoth" });
      URL.revokeObjectURL(objectUrl);
      if (code?.data) {
        setScanResult(code.data);
        setStatus("QR Code decoded successfully!");
        return;
      }
      if ("BarcodeDetector" in window) {
        try {
          const detector = new (window as any).BarcodeDetector();
          const res = await detector.detect(img);
          if (res?.[0]?.rawValue) {
            setScanResult(res[0].rawValue);
            setStatus("Barcode decoded successfully!");
            return;
          }
        } catch {
          // fallback
        }
      }
      setError("No QR code or barcode detected in this image. Use a sharper, straight-on image with the full code visible (barcodes other than QR need a browser with BarcodeDetector, e.g. Chrome).");
    };
    img.src = objectUrl;
  };

  const startCamera = async () => {
    setError("");
    setStatus("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Camera is not available in this browser/context (it needs HTTPS). Please upload an image instead.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      streamRef.current = stream;
      setCamActive(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 100);
    } catch (e: any) {
      setError(
        e?.name === "NotAllowedError"
          ? "Camera permission was denied. Allow camera access in the browser address bar, or upload an image instead."
          : e?.name === "NotFoundError"
          ? "No camera found on this device. Please upload an image instead."
          : e?.name === "NotReadableError"
          ? "Camera is busy in another app. Close it and retry, or upload an image instead."
          : "Camera access failed. Please upload an image instead."
      );
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCamActive(false);
  };

  // Always release the camera when leaving the tool.
  useEffect(() => () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  useEffect(() => {
    if (!camActive) return;
    const id = setInterval(() => {
      const v = videoRef.current;
      if (!v || v.readyState !== 4) return;
      const c = document.createElement("canvas");
      c.width = v.videoWidth;
      c.height = v.videoHeight;
      const ctx = c.getContext("2d")!;
      ctx.drawImage(v, 0, 0);
      const data = ctx.getImageData(0, 0, c.width, c.height);
      const code = jsQR(data.data, c.width, c.height, { inversionAttempts: "attemptBoth" });
      if (code?.data) {
        setScanResult(code.data);
        setStatus("QR Code scanned from camera!");
        stopCamera();
      }
    }, 350);
    return () => clearInterval(id);
  }, [camActive]);

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 sm:p-6 max-w-3xl mx-auto space-y-5">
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

      {mode === "qr-code-generator" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {(["url", "wifi", "text", "vcard", "email", "phone", "whatsapp", "upi", "location"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setQrType(t)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase border ${
                    qrType === t ? "bg-[#059669] text-white border-[#059669]" : "bg-white border-[#CBD5E1]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            {qrType === "wifi" ? (
              <div className="space-y-2">
                <input type="text" value={wifiSsid} onChange={(e) => setWifiSsid(e.target.value)} placeholder="WiFi Name (SSID)" className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
                <input type="text" value={wifiPass} onChange={(e) => setWifiPass(e.target.value)} placeholder="Password" className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
                <select value={wifiEnc} onChange={(e) => setWifiEnc(e.target.value as any)} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs">
                  <option value="WPA">WPA/WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">No Password</option>
                </select>
              </div>
            ) : qrType === "vcard" ? (
              <div className="space-y-2">
                <input type="text" value={vcName} onChange={(e) => setVcName(e.target.value)} placeholder="Full Name" className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
                <input type="text" value={vcPhone} onChange={(e) => setVcPhone(e.target.value)} placeholder="Phone" className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
                <input type="email" value={vcEmail} onChange={(e) => setVcEmail(e.target.value)} placeholder="Email" className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
            ) : qrType === "upi" ? (
              <div className="space-y-2">
                <input type="text" value={upiId} onChange={(e) => setUpiId(e.target.value)} placeholder="UPI ID (e.g. name@okaxis)" className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
                <input type="text" value={upiName} onChange={(e) => setUpiName(e.target.value)} placeholder="Payee Name" className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
                <input type="number" min="0" step="0.01" value={upiAmt} onChange={(e) => setUpiAmt(e.target.value)} placeholder="Amount (Optional)" className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
            ) : qrType === "location" ? (
              <div className="grid grid-cols-2 gap-2">
                <input type="text" value={lat} onChange={(e) => setLat(e.target.value)} placeholder="Latitude" className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
                <input type="text" value={lng} onChange={(e) => setLng(e.target.value)} placeholder="Longitude" className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
            ) : (
              <textarea
                rows={4}
                value={qrVal}
                onChange={(e) => setQrVal(e.target.value)}
                placeholder="Enter URL, text, email, or phone number..."
                className="w-full p-3 rounded-[10px] border border-[#CBD5E1] text-xs"
              />
            )}
            <div className="flex items-center gap-4 text-xs font-semibold">
              <label className="flex items-center gap-1.5">FG: <input type="color" value={fgColor} onChange={(e) => setFgColor(e.target.value)} /></label>
              <label className="flex items-center gap-1.5">BG: <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} /></label>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center p-5 rounded-[14px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            {qrDataUrl ? (
              <img src={qrDataUrl} alt="Generated QR" className="w-52 h-52 rounded-lg shadow-xs bg-white p-2" />
            ) : (
              <p className="text-xs text-[#64748B] text-center">Fix the detail above to generate the QR code.</p>
            )}
            {qrDataUrl && (
              <p className="text-[10px] font-mono break-all text-[#64748B] text-center max-w-full">
                Encodes: {buildQrPayload().payload}
              </p>
            )}
            {qrDataUrl && (
              <a
                href={qrDataUrl}
                download={`qr-${qrType}.png`}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold"
              >
                <Download className="w-4 h-4" /> Download PNG
              </a>
            )}
          </div>
        </div>
      )}

      {mode === "qr-code-scanner" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#059669] text-white text-xs font-bold cursor-pointer">
              <Upload className="w-4 h-4" /> Upload QR / Barcode Image
              <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) handleScanImage(f); }} />
            </label>
            {!camActive ? (
              <button type="button" onClick={startCamera} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#0F172A] text-white text-xs font-bold">
                <Camera className="w-4 h-4" /> Scan with Camera
              </button>
            ) : (
              <button type="button" onClick={stopCamera} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#DC2626] text-white text-xs font-bold">
                <StopCircle className="w-4 h-4" /> Stop Camera
              </button>
            )}
          </div>
          {camActive && <video ref={videoRef} playsInline muted className="w-full max-w-md rounded-[12px] border border-[#CBD5E1]" />}
          {scanResult && (
            <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0] space-y-2">
              <div className="text-xs font-bold text-[#047857]">Decoded Result:</div>
              <div className="text-sm font-mono break-all text-[#0F172A]">{scanResult}</div>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(scanResult);
                    setStatus("Result copied to clipboard.");
                  } catch {
                    setError("Copy failed — select the result text and press Ctrl+C.");
                  }
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#059669] text-white text-xs font-bold"
              >
                <Copy className="w-3.5 h-3.5" /> Copy Result
              </button>
            </div>
          )}
        </div>
      )}

      {mode === "barcode-generator" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select value={bcFormat} onChange={(e) => setBcFormat(e.target.value as any)} className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs font-bold">
              <option value="CODE128">Code 128 (Alphanumeric)</option>
              <option value="EAN13">EAN-13 (12–13 Digits Retail)</option>
              <option value="CODE39">Code 39</option>
            </select>
            <input
              type="text"
              value={bcValue}
              onChange={(e) => setBcValue(e.target.value)}
              placeholder={bcFormat === "EAN13" ? "Enter 12 or 13 digits" : "Enter barcode value"}
              className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs"
            />
          </div>
          <div className="p-6 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col items-center gap-4">
            <svg ref={bcSvgRef} className="bg-white p-2 rounded" />
            <button
              type="button"
              disabled={!bcValid}
              onClick={() => {
                if (!bcSvgRef.current || !bcValid) return;
                const svgData = new XMLSerializer().serializeToString(bcSvgRef.current);
                const safeName = bcValue.trim().replace(/[^a-zA-Z0-9_-]+/g, "-") || "barcode";
                downloadBlob(new Blob([svgData], { type: "image/svg+xml" }), `barcode-${safeName}.svg`);
                setStatus("Barcode SVG downloaded.");
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-[10px] bg-[#059669] text-white text-xs font-bold disabled:opacity-40"
            >
              <Download className="w-4 h-4" /> Download SVG
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
