"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Upload,
  Download,
  Printer,
  RotateCcw,
  Maximize2,
  Minimize2,
  Heart,
} from "lucide-react";
import { jsPDF } from "jspdf";

type Tradition = "hindu" | "jain" | "sikh" | "modern";
type SchemeId = "gold" | "emerald" | "crimson" | "sapphire";

const SCHEMES: Record<SchemeId, { label: string; borderRgb: string; accentRgb: string; bgRgb: string }> = {
  gold: {
    label: "Royal Gold",
    borderRgb: "rgb(180, 83, 9)",
    accentRgb: "rgb(146, 64, 14)",
    bgRgb: "rgb(255, 251, 235)",
  },
  emerald: {
    label: "Emerald Green",
    borderRgb: "rgb(4, 120, 87)",
    accentRgb: "rgb(6, 95, 70)",
    bgRgb: "rgb(236, 253, 245)",
  },
  crimson: {
    label: "Crimson Red",
    borderRgb: "rgb(153, 27, 27)",
    accentRgb: "rgb(127, 29, 29)",
    bgRgb: "rgb(254, 242, 242)",
  },
  sapphire: {
    label: "Sapphire Blue",
    borderRgb: "rgb(30, 58, 138)",
    accentRgb: "rgb(30, 64, 175)",
    bgRgb: "rgb(239, 246, 255)",
  },
};

const TRADITION_INVOCATIONS: Record<Tradition, string> = {
  hindu: "|| श्री गणेशाय नमः ||  MARRIAGE BIODATA",
  jain: "|| ॐ नमो अरिहंताणं ||  MARRIAGE BIODATA",
  sikh: "|| ੴ सतिनामु ||  MARRIAGE BIODATA",
  modern: "MATRIMONIAL PROFILE & BIODATA",
};

export function MarriageCardWorkspace() {
  const [scheme, setScheme] = useState<SchemeId>("gold");
  const [tradition, setTradition] = useState<Tradition>("hindu");
  const [invocation, setInvocation] = useState(TRADITION_INVOCATIONS.hindu);
  const [fullName, setFullName] = useState("Ananya Sharma");
  const [dob, setDob] = useState("15 August 1998");
  const [height, setHeight] = useState("5 ft 4 in");
  const [birthTimePlace, setBirthTimePlace] = useState("10:30 AM • Patna, Bihar");
  const [complexion, setComplexion] = useState("Fair");
  const [manglik, setManglik] = useState("Non-Manglik");
  const [gotraCaste, setGotraCaste] = useState("Bhardwaj / Brahmin");
  const [education, setEducation] = useState("B.Tech (CSE) • NIT Patna");
  const [occupation, setOccupation] = useState("Software Engineer (₹12 LPA)");
  const [fatherInfo, setFatherInfo] = useState("Shri Rajesh Sharma (Bank Manager)");
  const [motherInfo, setMotherInfo] = useState("Smt. Sunita Sharma (Homemaker)");
  const [siblings, setSiblings] = useState("1 Younger Brother (Studying)");
  const [nativePlace, setNativePlace] = useState("Boring Road, Patna, Bihar");
  const [contact, setContact] = useState("+91 98765 43210 / +91 91234 56789");
  const [photoImg, setPhotoImg] = useState<HTMLImageElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleTradition = (t: Tradition) => {
    setTradition(t);
    setInvocation(TRADITION_INVOCATIONS[t]);
  };

  const [photoError, setPhotoError] = useState("");
  const loadPhoto = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setPhotoError("Please choose an image file (JPG/PNG) for the portrait photo.");
      return;
    }
    setPhotoError("");
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => setPhotoImg(img);
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const renderBiodata = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const W = 1240;
    const H = 1754; // A4 @ 150 DPI for crisp fast rendering
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pal = SCHEMES[scheme];
    ctx.fillStyle = pal.bgRgb;
    ctx.fillRect(0, 0, W, H);

    // Ornate double border
    ctx.strokeStyle = pal.borderRgb;
    ctx.lineWidth = 10;
    ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.lineWidth = 3;
    ctx.strokeRect(54, 54, W - 108, H - 108);

    // Header Invocation
    ctx.fillStyle = pal.accentRgb;
    ctx.textAlign = "center";
    ctx.font = "bold 34px serif";
    ctx.fillText(invocation, W / 2, 130, W - 180);

    // Divider line
    ctx.strokeStyle = pal.borderRgb;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(160, 156);
    ctx.lineTo(W - 160, 156);
    ctx.stroke();

    // Portrait Photo on top-right
    const photoX = W - 360;
    const photoY = 210;
    const photoW = 240;
    const photoH = 300;
    ctx.fillStyle = "rgb(255, 255, 255)";
    ctx.fillRect(photoX, photoY, photoW, photoH);
    if (photoImg) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(photoX, photoY, photoW, photoH);
      ctx.clip();
      const scale = Math.max(photoW / photoImg.width, photoH / photoImg.height);
      const dw = photoImg.width * scale;
      const dh = photoImg.height * scale;
      ctx.drawImage(photoImg, photoX + (photoW - dw) / 2, photoY + (photoH - dh) / 2, dw, dh);
      ctx.restore();
    } else {
      ctx.fillStyle = "rgb(148, 163, 184)";
      ctx.font = "600 22px sans-serif";
      ctx.fillText("PORTRAIT PHOTO", photoX + photoW / 2, photoY + photoH / 2);
    }
    ctx.strokeStyle = pal.borderRgb;
    ctx.lineWidth = 4;
    ctx.strokeRect(photoX, photoY, photoW, photoH);

    // Candidate Name
    ctx.textAlign = "left";
    ctx.fillStyle = "rgb(15, 23, 42)";
    ctx.font = "bold 46px serif";
    ctx.fillText(fullName, 100, 250, W - 500);

    const drawSection = (title: string, rows: [string, string][], startY: number, maxLabelW = 260) => {
      let y = startY;
      ctx.fillStyle = pal.accentRgb;
      ctx.font = "bold 28px serif";
      ctx.fillText(title, 100, y);
      y += 14;
      ctx.strokeStyle = pal.borderRgb;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(100, y);
      ctx.lineTo(photoX - 40 > 700 && startY < 520 ? photoX - 40 : W - 100, y);
      ctx.stroke();
      y += 42;

      rows.forEach(([k, v]) => {
        // Rows beside the portrait photo get a narrower value column so text
        // never runs underneath the photo.
        const besidePhoto = y < photoY + photoH;
        const valueMaxW = (besidePhoto ? photoX - 40 : W - 100) - (100 + maxLabelW);
        ctx.fillStyle = "rgb(51, 65, 85)";
        ctx.font = "bold 24px sans-serif";
        ctx.fillText(k, 100, y, maxLabelW - 10);
        ctx.fillStyle = "rgb(15, 23, 42)";
        ctx.font = "500 24px sans-serif";
        ctx.fillText(`:  ${v}`, 100 + maxLabelW, y, Math.max(120, valueMaxW));
        y += 46;
      });
      return y + 20;
    };

    let nextY = drawSection(
      "PERSONAL DETAILS",
      [
        ["Date of Birth", dob],
        ["Birth Time & Place", birthTimePlace],
        ["Height / Complexion", `${height} • ${complexion}`],
        ["Gotra / Caste", gotraCaste],
        ["Horoscope", manglik],
        ["Education", education],
        ["Occupation", occupation],
      ],
      310
    );

    nextY = drawSection(
      "FAMILY BACKGROUND",
      [
        ["Father's Name", fatherInfo],
        ["Mother's Name", motherInfo],
        ["Siblings", siblings],
        ["Native Place", nativePlace],
      ],
      Math.max(nextY, 720)
    );

    drawSection(
      "CONTACT DETAILS",
      [["Phone / WhatsApp", contact]],
      nextY + 10
    );
  }, [
    scheme,
    invocation,
    fullName,
    dob,
    height,
    birthTimePlace,
    complexion,
    manglik,
    gotraCaste,
    education,
    occupation,
    fatherInfo,
    motherInfo,
    siblings,
    nativePlace,
    contact,
    photoImg,
  ]);

  useEffect(() => {
    renderBiodata();
  }, [renderBiodata]);

  const exportJpg = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = `marriage-biodata-${fullName.trim().replace(/[^a-zA-Z0-9]+/g, "_") || "candidate"}.jpg`;
    link.href = canvasRef.current.toDataURL("image/jpeg", 0.95);
    link.click();
  };

  const exportPdf = (printNow: boolean) => {
    if (!canvasRef.current) return;
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    pdf.addImage(canvasRef.current.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, 210, 297);
    if (printNow) {
      pdf.autoPrint();
      const win = window.open(pdf.output("bloburl"), "_blank", "noopener,noreferrer");
      if (!win) pdf.save(`marriage-biodata-${fullName.trim().replace(/[^a-zA-Z0-9]+/g, "_") || "candidate"}.pdf`);
    } else {
      pdf.save(`marriage-biodata-${fullName.trim().replace(/[^a-zA-Z0-9]+/g, "_") || "candidate"}.pdf`);
    }
  };

  return (
    <div
      className={
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col bg-[var(--color-surface-muted)] overflow-y-auto"
          : "w-full bg-[var(--color-surface-muted)]"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-4 py-2.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-primary)]">
          <Heart className="h-4 w-4 text-[var(--color-accent)]" />
          Royal Foil & Traditional Borders • Matrimonial Studio
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => { handleTradition("hindu"); setScheme("gold"); }}
            className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs"
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            {isFullscreen ? "Exit" : "Full Screen"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] p-4 space-y-3 max-h-[760px] overflow-y-auto">
          <div>
            <span className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              Color Scheme & Royal Theme
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(SCHEMES) as SchemeId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setScheme(id)}
                  className={`rounded-[var(--radius-md)] py-1.5 text-xs font-medium border ${
                    scheme === id
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  {SCHEMES[id].label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              Tradition & Presets
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {(
                [
                  { id: "hindu", label: "Hindu" },
                  { id: "jain", label: "Jain" },
                  { id: "sikh", label: "Sikh" },
                  { id: "modern", label: "Modern" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleTradition(t.id)}
                  className={`rounded-[var(--radius-md)] py-1.5 text-xs font-medium border ${
                    tradition === t.id
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="w-full flex items-center justify-center gap-2 rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] py-2.5 text-xs font-semibold text-[var(--color-text-primary)] hover:border-[var(--color-accent)]"
          >
            <Upload className="h-4 w-4 text-[var(--color-accent)]" />
            {photoImg ? "Change Portrait Photo" : "Choose Portrait Photo"}
          </button>
          {photoError && <p role="alert" className="text-xs font-semibold text-[var(--color-error-text)]">{photoError}</p>}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => e.target.files?.[0] && loadPhoto(e.target.files[0])}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Candidate Full Name"
              className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              placeholder="Date of Birth"
              className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="Height"
              className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              value={birthTimePlace}
              onChange={(e) => setBirthTimePlace(e.target.value)}
              placeholder="Birth Time & Place"
              className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              value={complexion}
              onChange={(e) => setComplexion(e.target.value)}
              placeholder="Complexion"
              className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              value={gotraCaste}
              onChange={(e) => setGotraCaste(e.target.value)}
              placeholder="Gotra / Caste"
              className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              value={manglik}
              onChange={(e) => setManglik(e.target.value)}
              placeholder="Manglik / Horoscope"
              className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              value={education}
              onChange={(e) => setEducation(e.target.value)}
              placeholder="Education"
              className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              placeholder="Occupation & Package"
              className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              value={fatherInfo}
              onChange={(e) => setFatherInfo(e.target.value)}
              placeholder="Father's Name & Occupation"
              className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-2.5 py-1.5 text-xs sm:col-span-2"
            />
            <input
              type="text"
              value={motherInfo}
              onChange={(e) => setMotherInfo(e.target.value)}
              placeholder="Mother's Name & Occupation"
              className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-2.5 py-1.5 text-xs sm:col-span-2"
            />
            <input
              type="text"
              value={siblings}
              onChange={(e) => setSiblings(e.target.value)}
              placeholder="Brothers & Sisters"
              className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              value={nativePlace}
              onChange={(e) => setNativePlace(e.target.value)}
              placeholder="Native Place"
              className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Phone & WhatsApp Numbers"
              className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] px-2.5 py-1.5 text-xs sm:col-span-2"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between bg-[var(--color-surface-subtle)] p-4 sm:p-6">
          <div className="flex justify-center py-2">
            <canvas
              ref={canvasRef}
              className="max-h-[470px] w-auto rounded-[var(--radius-lg)] border border-[var(--color-border-default)] shadow-[var(--shadow-1)]"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-[var(--color-border-default)] pt-4">
            <button
              type="button"
              onClick={exportJpg}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)]"
            >
              WhatsApp Image (JPG)
            </button>
            <button
              type="button"
              onClick={() => exportPdf(false)}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)]"
            >
              <Download className="h-4 w-4" /> Download PDF
            </button>
            <button
              type="button"
              onClick={() => exportPdf(true)}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-[var(--color-on-accent)] shadow-[var(--shadow-2)] hover:bg-[var(--color-accent-hover)]"
            >
              <Printer className="h-4 w-4" /> Print Biodata (A4)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
