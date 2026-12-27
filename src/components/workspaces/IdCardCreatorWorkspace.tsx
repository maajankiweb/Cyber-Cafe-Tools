"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  CreditCard,
  Upload,
  Download,
  Printer,
  RotateCcw,
  Maximize2,
  Minimize2,
  QrCode,
  Barcode,
  Image as ImageIcon,
  Check,
  Sparkles,
  User,
  Building2,
} from "lucide-react";
import QRCode from "qrcode";
import JsBarcode from "jsbarcode";
import { jsPDF } from "jspdf";

type IdCreatorMode = "pro" | "smart";
type Orientation = "vertical" | "horizontal";
type PresetKey = "school" | "college" | "coaching" | "visitor" | "event";
type CodeType = "qr" | "barcode" | "none";

interface ThemeOption {
  id: string;
  label: string;
  primaryRgb: string;
  secondaryRgb: string;
  accentRgb: string;
  swatchClass: string;
}

const THEMES: ThemeOption[] = [
  {
    id: "emerald",
    label: "Emerald Pro",
    primaryRgb: "rgb(4, 120, 87)",
    secondaryRgb: "rgb(236, 253, 245)",
    accentRgb: "rgb(16, 185, 129)",
    swatchClass: "bg-[var(--color-accent)]",
  },
  {
    id: "navy",
    label: "Royal Navy",
    primaryRgb: "rgb(30, 58, 138)",
    secondaryRgb: "rgb(239, 246, 255)",
    accentRgb: "rgb(59, 130, 246)",
    swatchClass: "bg-[rgb(30,58,138)]",
  },
  {
    id: "crimson",
    label: "Crimson Red",
    primaryRgb: "rgb(153, 27, 27)",
    secondaryRgb: "rgb(254, 242, 242)",
    accentRgb: "rgb(220, 38, 38)",
    swatchClass: "bg-[rgb(153,27,27)]",
  },
  {
    id: "slate",
    label: "Corporate Slate",
    primaryRgb: "rgb(15, 23, 42)",
    secondaryRgb: "rgb(248, 250, 252)",
    accentRgb: "rgb(71, 85, 105)",
    swatchClass: "bg-[var(--color-text-primary)]",
  },
  {
    id: "amber",
    label: "Gold Amber",
    primaryRgb: "rgb(180, 83, 9)",
    secondaryRgb: "rgb(255, 251, 235)",
    accentRgb: "rgb(217, 119, 6)",
    swatchClass: "bg-[rgb(180,83,9)]",
  },
  {
    id: "purple",
    label: "Violet Studio",
    primaryRgb: "rgb(91, 33, 182)",
    secondaryRgb: "rgb(245, 243, 255)",
    accentRgb: "rgb(124, 58, 237)",
    swatchClass: "bg-[rgb(91,33,182)]",
  },
];

interface PresetData {
  label: string;
  orgName: string;
  orgSubtitle: string;
  cardTitle: string;
  holderName: string;
  roleOrClass: string;
  idNumber: string;
  dobOrValid: string;
  phone: string;
  bloodGroup: string;
  address: string;
  backInstructions: string;
}

const PRESETS: Record<PresetKey, PresetData> = {
  school: {
    label: "School ID",
    orgName: "ST. XAVIER'S PUBLIC SCHOOL",
    orgSubtitle: "Affiliated to CBSE • New Delhi",
    cardTitle: "STUDENT IDENTITY CARD",
    holderName: "Aarav Kumar",
    roleOrClass: "Class X - Sec A (Roll: 14)",
    idNumber: "SXPS-2026-1042",
    dobOrValid: "DOB: 12-08-2011 • Valid: 2026-27",
    phone: "+91 98765 43210",
    bloodGroup: "O+",
    address: "Boring Road, Patna, Bihar - 800001",
    backInstructions:
      "1. This card is the property of the institution.\n2. Carrying this ID card inside campus is mandatory.\n3. If found, please return to the School Office.",
  },
  college: {
    label: "College ID",
    orgName: "NATIONAL INSTITUTE OF TECH",
    orgSubtitle: "Department of Computer Science",
    cardTitle: "STUDENT ID CARD",
    holderName: "Priya Kumari",
    roleOrClass: "B.Tech CSE • Semester VI",
    idNumber: "NIT-2023-CS089",
    dobOrValid: "Valid Upto: June 2027",
    phone: "+91 91234 56789",
    bloodGroup: "B+",
    address: "Ashok Rajpath, Patna - 800005",
    backInstructions:
      "1. Must be produced on demand by security/library staff.\n2. Non-transferable. Loss must be reported immediately.\n3. Valid for library & exam hall entry.",
  },
  coaching: {
    label: "Coaching ID",
    orgName: "APEX COMPETITIVE ACADEMY",
    orgSubtitle: "UPSC • BPSC • SSC • Railway",
    cardTitle: "BATCH ACCESS PASS",
    holderName: "Rahul Sharma",
    roleOrClass: "BPSC Foundation Batch - Morning",
    idNumber: "ACA-BPSC-409",
    dobOrValid: "Valid: Jan 2026 - Dec 2026",
    phone: "+91 99887 76655",
    bloodGroup: "A+",
    address: "Kankarbagh Main Road, Patna - 800020",
    backInstructions:
      "1. Entry strictly through biometric/QR verification.\n2. Fee receipt must be kept updated.\n3. Contact Reception for duplicate card.",
  },
  visitor: {
    label: "Visitor / Staff",
    orgName: "MAA JANKI CYBER SOLUTIONS",
    orgSubtitle: "Authorized CSC & Digital Seva",
    cardTitle: "EMPLOYEE / STAFF ID",
    holderName: "Vikash Verma",
    roleOrClass: "Senior CSC Operator",
    idNumber: "MJCS-EMP-012",
    dobOrValid: "Valid: 2026-2028",
    phone: "+91 90000 11223",
    bloodGroup: "AB+",
    address: "Station Road, Sitamarhi, Bihar",
    backInstructions:
      "1. Authorized representative for digital services.\n2. Display visibly during working hours.\n3. Report loss immediately to management.",
  },
  event: {
    label: "Event / Corp",
    orgName: "DIGITAL INDIA SUMMIT 2026",
    orgSubtitle: "All-India Tech & CSC Conclave",
    cardTitle: "DELEGATE PASS",
    holderName: "Anjali Singh",
    roleOrClass: "VIP Speaker • Tech Track",
    idNumber: "DIS26-VIP-771",
    dobOrValid: "Event Date: 18-20 Nov 2026",
    phone: "+91 98111 22334",
    bloodGroup: "O-",
    address: "Gyan Bhawan Convention Centre, Patna",
    backInstructions:
      "1. Grants full access to Main Hall & Networking Lounge.\n2. Please scan QR at entry gates.\n3. Emergency Helpline: 1800-11-2026",
  },
};

export function IdCardCreatorWorkspace({ mode = "pro" }: { mode?: IdCreatorMode }) {
  const [preset, setPreset] = useState<PresetKey>("school");
  const [orientation, setOrientation] = useState<Orientation>("vertical");
  const [theme, setTheme] = useState<ThemeOption>(THEMES[0]);
  const [codeType, setCodeType] = useState<CodeType>("qr");
  const [showBack, setShowBack] = useState(true);
  const [a4TopAligned, setA4TopAligned] = useState(true);
  const [copiesOnA4, setCopiesOnA4] = useState<1 | 2 | 4>(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [orgName, setOrgName] = useState(PRESETS.school.orgName);
  const [orgSubtitle, setOrgSubtitle] = useState(PRESETS.school.orgSubtitle);
  const [cardTitle, setCardTitle] = useState(PRESETS.school.cardTitle);
  const [holderName, setHolderName] = useState(PRESETS.school.holderName);
  const [roleOrClass, setRoleOrClass] = useState(PRESETS.school.roleOrClass);
  const [idNumber, setIdNumber] = useState(PRESETS.school.idNumber);
  const [dobOrValid, setDobOrValid] = useState(PRESETS.school.dobOrValid);
  const [phone, setPhone] = useState(PRESETS.school.phone);
  const [bloodGroup, setBloodGroup] = useState(PRESETS.school.bloodGroup);
  const [address, setAddress] = useState(PRESETS.school.address);
  const [backInstructions, setBackInstructions] = useState(PRESETS.school.backInstructions);

  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [photoImg, setPhotoImg] = useState<HTMLImageElement | null>(null);
  const [logoImg, setLogoImg] = useState<HTMLImageElement | null>(null);
  const [codeImg, setCodeImg] = useState<HTMLImageElement | null>(null);

  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [codeError, setCodeError] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const applyPreset = (key: PresetKey) => {
    setPreset(key);
    const p = PRESETS[key];
    setOrgName(p.orgName);
    setOrgSubtitle(p.orgSubtitle);
    setCardTitle(p.cardTitle);
    setHolderName(p.holderName);
    setRoleOrClass(p.roleOrClass);
    setIdNumber(p.idNumber);
    setDobOrValid(p.dobOrValid);
    setPhone(p.phone);
    setBloodGroup(p.bloodGroup);
    setAddress(p.address);
    setBackInstructions(p.backInstructions);
  };

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    target: "photo" | "logo"
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setStatusMsg("Unsupported file. Upload a JPG, PNG, or WEBP image.");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setStatusMsg("File exceeds 15 MB. Choose a smaller image.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.onload = () => {
        if (target === "photo") {
          setPhotoUrl(dataUrl);
          setPhotoImg(img);
        } else {
          setLogoUrl(dataUrl);
          setLogoImg(img);
        }
      };
      img.onerror = () => setStatusMsg("Could not read that image. Try another JPG or PNG.");
      img.src = dataUrl;
    };
    reader.onerror = () => setStatusMsg("Could not read that file.");
    reader.readAsDataURL(file);
  };

  // Generate QR or Barcode image whenever relevant fields change
  useEffect(() => {
    let cancelled = false;
    const generateCode = async () => {
      if (codeType === "none") {
        setCodeImg(null);
        setCodeError(null);
        return;
      }
      try {
        if (codeType === "qr") {
          const payload = `ID:${idNumber}\nName:${holderName}\nOrg:${orgName}\nPh:${phone}`;
          const url = await QRCode.toDataURL(payload, {
            width: 240,
            margin: 1,
            color: { dark: "#0f172a", light: "#ffffff" },
          });
          const img = new Image();
          img.onload = () => {
            if (!cancelled) setCodeImg(img);
          };
          img.src = url;
        } else {
          const tempCanvas = document.createElement("canvas");
          JsBarcode(tempCanvas, idNumber || "ID-0001", {
            format: "CODE128",
            width: 2,
            height: 55,
            displayValue: true,
            fontSize: 14,
            margin: 4,
          });
          const img = new Image();
          img.onload = () => {
            if (!cancelled) setCodeImg(img);
          };
          img.src = tempCanvas.toDataURL("image/png");
        }
        if (!cancelled) setCodeError(null);
      } catch {
        if (!cancelled) {
          setCodeImg(null);
          setCodeError(
            codeType === "barcode"
              ? "Barcode could not be generated from this ID number. Use letters, numbers, and hyphens only."
              : "QR code could not be generated. Shorten the ID/name/organization text."
          );
        }
      }
    };
    generateCode();
    return () => {
      cancelled = true;
    };
  }, [codeType, idNumber, holderName, orgName, phone]);

  // Draw Front & Back CR-80 cards at 300 DPI (54x85.6 mm -> 638x1011 px vertical, or 1011x638 horizontal)
  const drawCards = useCallback(() => {
    const W = orientation === "vertical" ? 638 : 1011;
    const H = orientation === "vertical" ? 1011 : 638;

    const front = frontCanvasRef.current;
    if (front) {
      front.width = W;
      front.height = H;
      const ctx = front.getContext("2d");
      if (ctx) {
        // Card background
        ctx.fillStyle = "rgb(255, 255, 255)";
        ctx.fillRect(0, 0, W, H);

        if (orientation === "vertical") {
          // Header banner
          ctx.fillStyle = theme.primaryRgb;
          ctx.fillRect(0, 0, W, 195);
          ctx.fillStyle = theme.accentRgb;
          ctx.fillRect(0, 195, W, 12);

          // Logo
          if (logoImg) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(86, 98, 52, 0, Math.PI * 2);
            ctx.fillStyle = "rgb(255, 255, 255)";
            ctx.fill();
            ctx.clip();
            const lScale = Math.max(104 / logoImg.width, 104 / logoImg.height);
            ctx.drawImage(logoImg, 34 + (104 - logoImg.width * lScale) / 2, 46 + (104 - logoImg.height * lScale) / 2, logoImg.width * lScale, logoImg.height * lScale);
            ctx.restore();
          }

          // Org Name & Subtitle
          ctx.fillStyle = "rgb(255, 255, 255)";
          ctx.textAlign = logoImg ? "left" : "center";
          const textX = logoImg ? 156 : W / 2;
          ctx.font = "bold 28px sans-serif";
          ctx.fillText(orgName.slice(0, 28), textX, 88, logoImg ? W - 180 : W - 40);
          ctx.font = "500 19px sans-serif";
          ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
          ctx.fillText(orgSubtitle.slice(0, 38), textX, 124, logoImg ? W - 180 : W - 40);

          // Card Title Pill
          ctx.fillStyle = theme.secondaryRgb;
          ctx.fillRect(70, 228, W - 140, 44);
          ctx.fillStyle = theme.primaryRgb;
          ctx.textAlign = "center";
          ctx.font = "bold 21px sans-serif";
          ctx.fillText(cardTitle.toUpperCase(), W / 2, 257, W - 160);

          // Photo Box
          const photoW = 240;
          const photoH = 290;
          const photoX = (W - photoW) / 2;
          const photoY = 294;
          ctx.fillStyle = "rgb(241, 245, 249)";
          ctx.fillRect(photoX, photoY, photoW, photoH);
          if (photoImg) {
            const scale = Math.max(photoW / photoImg.width, photoH / photoImg.height);
            const dw = photoImg.width * scale;
            const dh = photoImg.height * scale;
            ctx.save();
            ctx.beginPath();
            ctx.rect(photoX, photoY, photoW, photoH);
            ctx.clip();
            ctx.drawImage(
              photoImg,
              photoX + (photoW - dw) / 2,
              photoY + (photoH - dh) / 2,
              dw,
              dh
            );
            ctx.restore();
          } else {
            ctx.fillStyle = "rgb(148, 163, 184)";
            ctx.font = "600 20px sans-serif";
            ctx.fillText("UPLOAD PHOTO", W / 2, photoY + photoH / 2);
          }
          ctx.strokeStyle = theme.primaryRgb;
          ctx.lineWidth = 5;
          ctx.strokeRect(photoX, photoY, photoW, photoH);

          // Holder Name & Role
          ctx.fillStyle = "rgb(15, 23, 42)";
          ctx.font = "bold 36px sans-serif";
          ctx.fillText(holderName || "Candidate Name", W / 2, 636, W - 60);

          ctx.fillStyle = theme.primaryRgb;
          ctx.font = "bold 23px sans-serif";
          ctx.fillText(roleOrClass || "Designation / Class", W / 2, 676, W - 60);

          // Metadata block
          ctx.textAlign = "left";
          ctx.fillStyle = "rgb(51, 65, 85)";
          ctx.font = "600 21px sans-serif";
          ctx.fillText(`ID No: ${idNumber}`, 54, 738, W - 108);
          ctx.fillText(dobOrValid, 54, 774, W - 108);
          ctx.fillText(`Phone: ${phone}`, 54, 810, W - 108);
          ctx.fillText(`Blood Group: ${bloodGroup}`, 54, 846, W - 108);

          // Footer strip + Signature
          ctx.fillStyle = theme.secondaryRgb;
          ctx.fillRect(0, 880, W, 136);
          ctx.fillStyle = theme.primaryRgb;
          ctx.fillRect(0, 1004, W, 12);

          if (codeImg) {
            if (codeType === "qr") {
              ctx.drawImage(codeImg, 44, 892, 100, 100);
            } else {
              ctx.drawImage(codeImg, 36, 902, 240, 82);
            }
          }

          ctx.textAlign = "right";
          ctx.fillStyle = "rgb(51, 65, 85)";
          ctx.font = "italic 20px sans-serif";
          ctx.fillText("Authorized Signatory", W - 44, 976);
          ctx.strokeStyle = "rgb(148, 163, 184)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(W - 240, 948);
          ctx.lineTo(W - 44, 948);
          ctx.stroke();
        } else {
          // Horizontal layout (1011 x 638)
          ctx.fillStyle = theme.primaryRgb;
          ctx.fillRect(0, 0, W, 136);
          ctx.fillStyle = theme.accentRgb;
          ctx.fillRect(0, 136, W, 10);

          if (logoImg) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(80, 68, 44, 0, Math.PI * 2);
            ctx.fillStyle = "rgb(255, 255, 255)";
            ctx.fill();
            ctx.clip();
            const lScale = Math.max(88 / logoImg.width, 88 / logoImg.height);
            ctx.drawImage(logoImg, 36 + (88 - logoImg.width * lScale) / 2, 24 + (88 - logoImg.height * lScale) / 2, logoImg.width * lScale, logoImg.height * lScale);
            ctx.restore();
          }

          ctx.fillStyle = "rgb(255, 255, 255)";
          ctx.textAlign = "left";
          ctx.font = "bold 32px sans-serif";
          ctx.fillText(orgName, logoImg ? 142 : 40, 66, W - 360);
          ctx.font = "500 20px sans-serif";
          ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
          ctx.fillText(orgSubtitle, logoImg ? 142 : 40, 102, W - 360);

          // Card Title Badge on right
          ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
          ctx.fillRect(W - 290, 42, 254, 52);
          ctx.fillStyle = "rgb(255, 255, 255)";
          ctx.textAlign = "center";
          ctx.font = "bold 19px sans-serif";
          ctx.fillText(cardTitle, W - 163, 75, 236);

          // Left Photo
          const photoX = 44;
          const photoY = 178;
          const photoW = 240;
          const photoH = 300;
          ctx.fillStyle = "rgb(241, 245, 249)";
          ctx.fillRect(photoX, photoY, photoW, photoH);
          if (photoImg) {
            const scale = Math.max(photoW / photoImg.width, photoH / photoImg.height);
            const dw = photoImg.width * scale;
            const dh = photoImg.height * scale;
            ctx.save();
            ctx.beginPath();
            ctx.rect(photoX, photoY, photoW, photoH);
            ctx.clip();
            ctx.drawImage(
              photoImg,
              photoX + (photoW - dw) / 2,
              photoY + (photoH - dh) / 2,
              dw,
              dh
            );
            ctx.restore();
          } else {
            ctx.fillStyle = "rgb(148, 163, 184)";
            ctx.font = "600 20px sans-serif";
            ctx.fillText("PHOTO", photoX + photoW / 2, photoY + photoH / 2);
          }
          ctx.strokeStyle = theme.primaryRgb;
          ctx.lineWidth = 4;
          ctx.strokeRect(photoX, photoY, photoW, photoH);

          // Right Details
          ctx.textAlign = "left";
          ctx.fillStyle = "rgb(15, 23, 42)";
          ctx.font = "bold 38px sans-serif";
          ctx.fillText(holderName || "Candidate Name", 320, 224, W - 360);
          ctx.fillStyle = theme.primaryRgb;
          ctx.font = "bold 24px sans-serif";
          ctx.fillText(roleOrClass || "Designation / Class", 320, 266, W - 360);

          ctx.fillStyle = "rgb(51, 65, 85)";
          ctx.font = "600 22px sans-serif";
          ctx.fillText(`ID Number: ${idNumber}`, 320, 326, W - 520);
          ctx.fillText(dobOrValid, 320, 366, W - 520);
          ctx.fillText(`Phone: ${phone}`, 320, 406, W - 520);
          ctx.fillText(`Blood Group: ${bloodGroup}`, 320, 446, W - 520);

          if (codeImg) {
            if (codeType === "qr") {
              ctx.drawImage(codeImg, W - 180, 320, 140, 140);
            } else {
              ctx.drawImage(codeImg, 320, 466, 280, 74);
            }
          }

          // Footer
          ctx.fillStyle = theme.secondaryRgb;
          ctx.fillRect(0, 544, W, 94);
          ctx.fillStyle = theme.primaryRgb;
          ctx.fillRect(0, 626, W, 12);
          ctx.fillStyle = "rgb(51, 65, 85)";
          ctx.font = "500 20px sans-serif";
          ctx.fillText(address, 44, 594, W - 300);
          ctx.textAlign = "right";
          ctx.font = "italic 20px sans-serif";
          ctx.fillText("Authorized Signatory", W - 44, 594);
        }

        // Card outer border
        ctx.strokeStyle = "rgb(203, 213, 225)";
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, W - 4, H - 4);
      }
    }

    const back = backCanvasRef.current;
    if (back && showBack) {
      back.width = W;
      back.height = H;
      const ctx = back.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "rgb(255, 255, 255)";
        ctx.fillRect(0, 0, W, H);

        ctx.fillStyle = theme.primaryRgb;
        ctx.fillRect(0, 0, W, 92);
        ctx.fillStyle = "rgb(255, 255, 255)";
        ctx.textAlign = "center";
        ctx.font = "bold 26px sans-serif";
        ctx.fillText("TERMS & EMERGENCY INFO", W / 2, 56);

        ctx.textAlign = "left";
        ctx.fillStyle = "rgb(15, 23, 42)";
        ctx.font = "bold 22px sans-serif";
        ctx.fillText("Residential / Campus Address:", 44, 152);
        ctx.fillStyle = "rgb(51, 65, 85)";
        ctx.font = "500 21px sans-serif";
        const wrap = (text: string, maxW: number): string[] => {
          const out: string[] = [];
          text.split("\n").forEach((para) => {
            let line = "";
            para.split(/\s+/).forEach((word) => {
              const test = line ? `${line} ${word}` : word;
              if (ctx.measureText(test).width > maxW && line) {
                out.push(line);
                line = word;
              } else {
                line = test;
              }
            });
            if (line) out.push(line);
          });
          return out;
        };
        const addrLines = wrap(address, W - 88).slice(0, 2);
        addrLines.forEach((line, i) => ctx.fillText(line, 44, 190 + i * 30));
        const instrY = 190 + addrLines.length * 30 + 40;

        ctx.fillStyle = "rgb(15, 23, 42)";
        ctx.font = "bold 22px sans-serif";
        ctx.fillText("Instructions:", 44, instrY);
        ctx.fillStyle = "rgb(51, 65, 85)";
        ctx.font = "500 20px sans-serif";
        const maxInstrLines = Math.max(0, Math.floor((H - 300 - (instrY + 40)) / 34));
        wrap(backInstructions, W - 88)
          .slice(0, maxInstrLines)
          .forEach((line, idx) => {
            ctx.fillText(line, 44, instrY + 40 + idx * 34);
          });

        if (codeImg) {
          const cx = W / 2;
          if (codeType === "qr") {
            ctx.drawImage(codeImg, cx - 80, H - 270, 160, 160);
          } else {
            ctx.drawImage(codeImg, cx - 160, H - 200, 320, 90);
          }
        }

        ctx.fillStyle = theme.secondaryRgb;
        ctx.fillRect(0, H - 84, W, 84);
        ctx.fillStyle = theme.primaryRgb;
        ctx.textAlign = "center";
        ctx.font = "bold 20px sans-serif";
        ctx.fillText(`${orgName} • ${phone}`, W / 2, H - 36, W - 60);

        ctx.strokeStyle = "rgb(203, 213, 225)";
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, W - 4, H - 4);
      }
    }
  }, [
    orientation,
    theme,
    orgName,
    orgSubtitle,
    cardTitle,
    holderName,
    roleOrClass,
    idNumber,
    dobOrValid,
    phone,
    bloodGroup,
    address,
    backInstructions,
    photoImg,
    logoImg,
    codeImg,
    codeType,
    showBack,
  ]);

  useEffect(() => {
    drawCards();
  }, [drawCards]);

  const handleDownloadPng = (side: "front" | "back") => {
    const canvas = side === "front" ? frontCanvasRef.current : backCanvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `${holderName.replace(/[^a-z0-9]+/gi, "_").replace(/^_+|_+$/g, "") || "id-card"}-${side}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    setStatusMsg(`Downloaded ${side.toUpperCase()} card PNG at 300 DPI.`);
  };

  const handleExportPdf = (action: "download" | "print") => {
    const front = frontCanvasRef.current;
    if (!front) return;
    setIsExporting(true);
    try {
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const cardW = orientation === "vertical" ? 54 : 85.6;
      const cardH = orientation === "vertical" ? 85.6 : 54;
      const frontData = front.toDataURL("image/png");
      const backData =
        showBack && backCanvasRef.current ? backCanvasRef.current.toDataURL("image/png") : null;

      const startY = a4TopAligned ? 12 : 40;
      const gap = 8;

      if (backData && copiesOnA4 === 1) {
        const totalW = cardW * 2 + gap;
        const startX = (210 - totalW) / 2;
        pdf.addImage(frontData, "PNG", startX, startY, cardW, cardH);
        pdf.addImage(backData, "PNG", startX + cardW + gap, startY, cardW, cardH);
      } else {
        const cols = copiesOnA4 === 1 ? 1 : orientation === "vertical" ? 3 : 2;
        const usedCols = Math.min(cols, copiesOnA4);
        const startX = (210 - (usedCols * cardW + (usedCols - 1) * gap)) / 2;
        for (let i = 0; i < copiesOnA4; i++) {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const x = startX + col * (cardW + gap);
          const y = startY + row * (cardH + gap);
          pdf.addImage(frontData, "PNG", x, y, cardW, cardH);
        }
      }

      if (action === "print") {
        pdf.autoPrint();
        const win = window.open(pdf.output("bloburl"), "_blank", "noopener,noreferrer");
        setStatusMsg(win ? "Opened A4 print-ready sheet in a new tab. Print at 100% scale." : "Print window was blocked. Allow pop-ups or download the PDF.");
      } else {
        pdf.save(`${holderName.replace(/[^a-z0-9]+/gi, "_").replace(/^_+|_+$/g, "") || "id-card"}-a4-sheet.pdf`);
        setStatusMsg("Saved A4 PDF sheet at exact CR80 size.");
      }
    } catch {
      setStatusMsg("Could not create the PDF. Try downloading the PNG instead.");
    } finally {
      setIsExporting(false);
    }
  };

  const resetAll = () => {
    applyPreset("school");
    setPhotoUrl(null);
    setPhotoImg(null);
    setLogoUrl(null);
    setLogoImg(null);
    setStatusMsg("Reset to default School ID template.");
  };

  return (
    <div
      className={
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col bg-[var(--color-surface-muted)] overflow-y-auto"
          : "w-full bg-[var(--color-surface-muted)]"
      }
    >
      {/* Top Studio Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-surface-strong)] px-2.5 py-1 text-xs font-semibold text-[var(--color-accent)] border border-[var(--color-border-accent)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {mode === "smart" ? "Smart ID Studio" : "Pro ID Card Studio"}
          </span>
          {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              className={`rounded-[var(--radius-md)] px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)] ${
                preset === key
                  ? "bg-[var(--color-accent)] text-[var(--color-on-accent)]"
                  : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border border-[var(--color-border-default)] hover:bg-[var(--color-surface-strong)]"
              }`}
            >
              {PRESETS[key].label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                Exit
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                Fullscreen
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Controls Panel */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] p-4 space-y-4 max-h-[760px] overflow-y-auto">
          {/* Orientation & Theme */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
                Card Orientation (CR-80)
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setOrientation("vertical")}
                  className={`rounded-[var(--radius-md)] py-1.5 text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)] ${
                    orientation === "vertical"
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  Vertical 54×85.6
                </button>
                <button
                  type="button"
                  onClick={() => setOrientation("horizontal")}
                  className={`rounded-[var(--radius-md)] py-1.5 text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)] ${
                    orientation === "horizontal"
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                  }`}
                >
                  Horizontal 85.6×54
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
                Color Theme
              </label>
              <div className="flex flex-wrap items-center gap-2">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    title={t.label}
                    aria-label={`Select ${t.label} theme`}
                    onClick={() => setTheme(t)}
                    className={`h-7 w-7 rounded-full ${t.swatchClass} flex items-center justify-center text-[var(--color-on-accent)] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)] ${
                      theme.id === t.id ? "ring-2 ring-offset-2 ring-[var(--color-text-primary)] scale-110" : ""
                    }`}
                  >
                    {theme.id === t.id && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Photo & Logo Upload */}
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col items-center justify-center gap-1 rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] p-3 text-center cursor-pointer hover:border-[var(--color-accent)] transition-colors">
              <User className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
              <span className="text-xs font-semibold text-[var(--color-text-primary)]">
                {photoUrl ? "Change Photo" : "Upload Photo"}
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => handleImageUpload(e, "photo")}
              />
            </label>
            <label className="flex flex-col items-center justify-center gap-1 rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] p-3 text-center cursor-pointer hover:border-[var(--color-accent)] transition-colors">
              <Building2 className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
              <span className="text-xs font-semibold text-[var(--color-text-primary)]">
                {logoUrl ? "Change Logo" : "Upload Org Logo"}
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => handleImageUpload(e, "logo")}
              />
            </label>
          </div>

          {/* Organization & Holder Details */}
          <div className="space-y-2.5">
            <div>
              <label htmlFor="id-org" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                Organization / School Name
              </label>
              <input
                id="id-org"
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-sm text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="id-subtitle" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                  Subtitle / Affiliation
                </label>
                <input
                  id="id-subtitle"
                  type="text"
                  value={orgSubtitle}
                  onChange={(e) => setOrgSubtitle(e.target.value)}
                  className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-sm text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                />
              </div>
              <div>
                <label htmlFor="id-title" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                  Card Title Badge
                </label>
                <input
                  id="id-title"
                  type="text"
                  value={cardTitle}
                  onChange={(e) => setCardTitle(e.target.value)}
                  className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-sm text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="id-holder" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                  Holder Full Name
                </label>
                <input
                  id="id-holder"
                  type="text"
                  value={holderName}
                  onChange={(e) => setHolderName(e.target.value)}
                  className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-sm text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                />
              </div>
              <div>
                <label htmlFor="id-role" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                  Class / Designation
                </label>
                <input
                  id="id-role"
                  type="text"
                  value={roleOrClass}
                  onChange={(e) => setRoleOrClass(e.target.value)}
                  className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-sm text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="id-number" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                  ID Number
                </label>
                <input
                  id="id-number"
                  type="text"
                  value={idNumber}
                  onChange={(e) => setIdNumber(e.target.value)}
                  className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-sm text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                />
              </div>
              <div>
                <label htmlFor="id-dob" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                  DOB / Validity
                </label>
                <input
                  id="id-dob"
                  type="text"
                  value={dobOrValid}
                  onChange={(e) => setDobOrValid(e.target.value)}
                  className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-sm text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="id-phone" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                  Phone Number
                </label>
                <input
                  id="id-phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-sm text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                />
              </div>
              <div>
                <label htmlFor="id-blood" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                  Blood Group
                </label>
                <input
                  id="id-blood"
                  type="text"
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-sm text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="id-address" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                Address
              </label>
              <input
                id="id-address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-3 py-1.5 text-sm text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
              />
            </div>
          </div>

          {/* QR / Barcode & Back Side */}
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] p-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--color-text-primary)]">
                Verification Code
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCodeType("qr")}
                  className={`inline-flex items-center gap-1 rounded-[var(--radius-sm)] px-2 py-1 text-xs font-medium ${
                    codeType === "qr"
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border border-[var(--color-border-default)]"
                  }`}
                >
                  <QrCode className="h-3 w-3" aria-hidden="true" />
                  QR
                </button>
                <button
                  type="button"
                  onClick={() => setCodeType("barcode")}
                  className={`inline-flex items-center gap-1 rounded-[var(--radius-sm)] px-2 py-1 text-xs font-medium ${
                    codeType === "barcode"
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border border-[var(--color-border-default)]"
                  }`}
                >
                  <Barcode className="h-3 w-3" aria-hidden="true" />
                  Barcode
                </button>
                <button
                  type="button"
                  onClick={() => setCodeType("none")}
                  className={`rounded-[var(--radius-sm)] px-2 py-1 text-xs font-medium ${
                    codeType === "none"
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border border-[var(--color-border-default)]"
                  }`}
                >
                  None
                </button>
              </div>
            </div>

            {codeError && (
              <p role="alert" className="text-xs font-semibold text-[#DC2626]">
                {codeError}
              </p>
            )}
            <label className="flex items-center gap-2 text-xs font-medium text-[var(--color-text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={showBack}
                onChange={(e) => setShowBack(e.target.checked)}
                className="rounded border-[var(--color-border-strong)] text-[var(--color-accent)]"
              />
              Include Back Side (Terms & Emergency Info)
            </label>

            {showBack && (
              <textarea
                rows={3}
                value={backInstructions}
                onChange={(e) => setBackInstructions(e.target.value)}
                aria-label="Back side instructions"
                className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2.5 py-1.5 text-xs text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
              />
            )}
          </div>
        </div>

        {/* Right Live Preview & Export Panel */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-[var(--color-surface-subtle)] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-text-primary)]">
              <CreditCard className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
              Live CR-80 300 DPI Preview ({orientation === "vertical" ? "54×85.6 mm" : "85.6×54 mm"})
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="flex items-center gap-1.5 text-xs text-[var(--color-text-secondary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={a4TopAligned}
                  onChange={(e) => setA4TopAligned(e.target.checked)}
                />
                Top-Aligned A4
              </label>
              <select
                value={copiesOnA4}
                onChange={(e) => setCopiesOnA4(Number(e.target.value) as 1 | 2 | 4)}
                aria-label="Copies per A4 sheet"
                className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] px-2 py-1 text-xs text-[var(--color-text-primary)]"
              >
                <option value={1}>Front + Back (1 Set)</option>
                <option value={2}>2 Front Copies</option>
                <option value={4}>4 Front Copies</option>
              </select>
            </div>
          </div>

          {/* Canvas Preview Area */}
          <div className="flex flex-wrap items-center justify-center gap-6 py-4">
            <div className="flex flex-col items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                Front Side
              </span>
              <canvas
                ref={frontCanvasRef}
                className="max-h-[380px] w-auto rounded-[var(--radius-lg)] shadow-[var(--shadow-1)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)]"
              />
              <button
                type="button"
                onClick={() => handleDownloadPng("front")}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-accent)] hover:underline"
              >
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Download Front PNG
              </button>
            </div>

            {showBack && (
              <div className="flex flex-col items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                  Back Side
                </span>
                <canvas
                  ref={backCanvasRef}
                  className="max-h-[380px] w-auto rounded-[var(--radius-lg)] shadow-[var(--shadow-1)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)]"
                />
                <button
                  type="button"
                  onClick={() => handleDownloadPng("back")}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-accent)] hover:underline"
                >
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  Download Back PNG
                </button>
              </div>
            )}
          </div>

          {/* Bottom Export Bar */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border-default)] pt-4">
            <p className="text-xs text-[var(--color-text-muted)]">
              {statusMsg || "Sample template loaded — edit every field before printing • Exact CR80 size"}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={isExporting}
                onClick={() => handleExportPdf("download")}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-3.5 py-2 text-xs font-semibold text-[var(--color-text-primary)] hover:bg-[var(--color-surface-strong)] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download A4 PDF
              </button>
              <button
                type="button"
                disabled={isExporting}
                onClick={() => handleExportPdf("print")}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-[var(--color-on-accent)] shadow-[var(--shadow-2)] hover:bg-[var(--color-accent-hover)] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                Print A4 Sheet
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
