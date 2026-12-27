import type { PdfExtendedMode } from "@/components/workspaces/PdfExtendedWorkspace";
import type { ImageExtendedMode } from "@/components/workspaces/ImageExtendedWorkspace";
import type { DocumentExtendedMode } from "@/components/workspaces/DocumentExtendedWorkspace";
import type { CalculatorMode } from "@/components/workspaces/CalculatorsWorkspace";
import type { TypingToolMode } from "@/components/workspaces/TypingToolsWorkspace";
import type { QrBarcodeMode } from "@/components/workspaces/QrBarcodeWorkspace";
import type { DesignStudioMode } from "@/components/workspaces/DesignStudioWorkspace";
import type { DevWebToolMode } from "@/components/workspaces/DevWebToolsWorkspace";
import type { CafeOpsTimeUtilityMode } from "@/components/workspaces/CafeOpsTimeUtilityWorkspace";
import {
  EXTENDED_PDF_TOOLS,
  EXTENDED_IMAGE_TOOLS,
  EXTENDED_DESIGN_TOOLS,
  NEW_TOOL_SECTIONS,
  EXTENDED_HOME_SECTIONS,
} from "./extendedTools";

export interface ToolItem {
  slug: string;
  title: string;
  description: string;
  categoryId: string;
  iconName: string;
  iconBg: string;
  iconColor: string;
  badge?: "NEW" | "POPULAR";
  interactiveType:
    | "passport-photo"
    | "pvc-id-card"
    | "image-resizer"
    | "image-compressor"
    | "jpg-to-pdf"
    | "merge-pdf"
    | "payment-qr"
    | "biodata-resume"
    | "signature-cleaner"
    | "exam-preset"
    | "multi-id-sheet"
    | "pdf-compress"
    | "pdf-split-rotate"
    | "pdf-unlock"
    | "pdf-watermark"
    | "cash-receipt"
    | "age-calculator"
    | "hindi-converter"
    | "rate-card"
    | "customer-file-drop"
    | "daily-closing-report"
    | "bulk-passport-photo"
    | "generic"
    | PdfExtendedMode
    | ImageExtendedMode
    | DocumentExtendedMode
    | CalculatorMode
    | TypingToolMode
    | QrBarcodeMode
    | DesignStudioMode
    | DevWebToolMode
    | CafeOpsTimeUtilityMode;
}

export interface ToolCategory {
  id: string;
  title: string;
  badgeText: string;
  tools: ToolItem[];
}

const BASE_TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: "essential",
    title: "Essential & Quick Services",
    badgeText: "10 Tools",
    tools: [
      {
        slug: "customer-file-drop",
        title: "Customer File Drop (QR)",
        description: "Scan QR on phone to send customer photos & PDFs directly to your counter PC.",
        categoryId: "essential",
        iconName: "QrCode",
        iconBg: "#ECFDF5",
        iconColor: "#047857",
        badge: "NEW",
        interactiveType: "customer-file-drop",
      },
      {
        slug: "daily-closing-report",
        title: "Daily Closing Report (Galla Hisab)",
        description: "Track daily Cash, UPI, prints, udhari & expenses with WhatsApp & PDF export.",
        categoryId: "essential",
        iconName: "Receipt",
        iconBg: "#FFFBEB",
        iconColor: "#B45309",
        badge: "NEW",
        interactiveType: "daily-closing-report",
      },
      {
        slug: "bulk-passport-photo",
        title: "Bulk Passport Photo Sheet",
        description: "Combine 1–12 different customers' photos onto one 4×6 or A4 sheet to save paper.",
        categoryId: "essential",
        iconName: "LayoutGrid",
        iconBg: "#EFF6FF",
        iconColor: "#1D4ED8",
        badge: "NEW",
        interactiveType: "bulk-passport-photo",
      },
      {
        slug: "smart-id-card-scanner",
        title: "Smart ID Card Scanner",
        description: "Front/back ID card layout at exact CR80 size for PVC printing from phone photos.",
        categoryId: "essential",
        iconName: "Sparkles",
        iconBg: "#ECFDF5",
        iconColor: "#047857",
        badge: "NEW",
        interactiveType: "pvc-id-card",
      },
      {
        slug: "id-card-print",
        title: "ID Card Print Layout (PVC)",
        description: "Print standard CR80 PVC ID cards (85.6 × 54 mm) calibrated for lamination.",
        categoryId: "essential",
        iconName: "CreditCard",
        iconBg: "#EFF6FF",
        iconColor: "#1D4ED8",
        interactiveType: "pvc-id-card",
      },
      {
        slug: "pvc-auto-crop",
        title: "PVC Auto Crop",
        description: "Exact card dimensions with cut guides and front/back alignment.",
        categoryId: "essential",
        iconName: "Crop",
        iconBg: "#ECFDF5",
        iconColor: "#059669",
        interactiveType: "pvc-id-card",
      },
      {
        slug: "passport-photo-maker",
        title: "Passport Photo Maker",
        description: "35×45mm photos. Print 8, 16, or 32 on A4 & 4×6 sheets with cut marks.",
        categoryId: "essential",
        iconName: "Camera",
        iconBg: "#FFFBEB",
        iconColor: "#D97706",
        badge: "POPULAR",
        interactiveType: "passport-photo",
      },
      {
        slug: "passport-photo-maker-hd",
        title: "Passport Photo HD Pro",
        description: "Studio-quality HD passport photos with auto brightness & 600 DPI output.",
        categoryId: "essential",
        iconName: "Wand2",
        iconBg: "#ECFEFF",
        iconColor: "#0891B2",
        interactiveType: "passport-photo",
      },
      {
        slug: "smart-id-maker",
        title: "Smart ID Maker",
        description: "Design customized ID cards for employees and students with barcodes and QR codes.",
        categoryId: "essential",
        iconName: "UserCheck",
        iconBg: "#EEF2FF",
        iconColor: "#4F46E5",
        interactiveType: "pvc-id-card",
      },
      {
        slug: "aadhaar-pan-mask-tool",
        title: "Aadhaar / PAN Mask Tool",
        description: "Mask first 8 digits of Aadhaar and redact sensitive PAN details for KYC prints.",
        categoryId: "essential",
        iconName: "ShieldCheck",
        iconBg: "#ECFDF5",
        iconColor: "#047857",
        interactiveType: "pvc-id-card",
      },
      {
        slug: "aadhaar-pan-slip-print",
        title: "Aadhaar / PAN Slip Print Layout",
        description: "Generate compact customer acknowledgment slips for Aadhaar & PAN services.",
        categoryId: "essential",
        iconName: "Receipt",
        iconBg: "#FFFBEB",
        iconColor: "#B45309",
        interactiveType: "pvc-id-card",
      },
      {
        slug: "pro-id-maker",
        title: "Pro ID Card Creator",
        description: "Create corporate & organization ID cards with custom themes and dual-sided print.",
        categoryId: "essential",
        iconName: "CreditCard",
        iconBg: "#EFF6FF",
        iconColor: "#1D4ED8",
        interactiveType: "pvc-id-card",
      },
      {
        slug: "aadhaar-card-cutter",
        title: "Aadhaar / Voter Card Cutter",
        description: "Arrange front & back Aadhaar, Voter or Ayushman cards for lamination.",
        categoryId: "essential",
        iconName: "Scissors",
        iconBg: "#ECFDF5",
        iconColor: "#059669",
        badge: "NEW",
        interactiveType: "pvc-id-card",
      },
      {
        slug: "multi-id-a4-sheet",
        title: "Multiple IDs on A4 Sheet",
        description: "Place 2 to 4 family Aadhaar/PAN cards on one A4 sheet to save paper.",
        categoryId: "essential",
        iconName: "LayoutGrid",
        iconBg: "#EFF6FF",
        iconColor: "#2563EB",
        badge: "NEW",
        interactiveType: "multi-id-sheet",
      },
      {
        slug: "two-sided-scan-joiner",
        title: "2-Sided Scan Joiner",
        description: "Combine separate front & back document scans onto one clean page.",
        categoryId: "essential",
        iconName: "Files",
        iconBg: "#FFFBEB",
        iconColor: "#D97706",
        interactiveType: "pvc-id-card",
      },
      {
        slug: "document-whiten-enhancer",
        title: "Document Whiten Enhancer",
        description: "Clean dark shadows & yellow tint on mobile scans for crisp Xerox print.",
        categoryId: "essential",
        iconName: "Sparkles",
        iconBg: "#F5F3FF",
        iconColor: "#7C3AED",
        badge: "NEW",
        interactiveType: "signature-cleaner",
      },
    ],
  },
  {
    id: "photo-print",
    title: "Photo & Print Utilities",
    badgeText: "9 Tools",
    tools: [
      {
        slug: "photo-crop-and-resize",
        title: "Photo Crop & BG Change",
        description: "Crop to exact exam dimensions and clean white or light blue background.",
        categoryId: "photo-print",
        iconName: "Scissors",
        iconBg: "#ECFDF5",
        iconColor: "#047857",
        badge: "NEW",
        interactiveType: "image-resizer",
      },
      {
        slug: "4x6-photo-print",
        title: "4×6 Photo Print Layout",
        description: "Format photos onto 4×6 inch glossy paper with borderless or tiled prints.",
        categoryId: "photo-print",
        iconName: "LayoutGrid",
        iconBg: "#FFFBEB",
        iconColor: "#D97706",
        badge: "POPULAR",
        interactiveType: "passport-photo",
      },
      {
        slug: "a4-photo-print",
        title: "A4 Photo Print Layout Maker",
        description: "Print 1, 2, 4, 6, or 9 photos per A4 sheet with customizable grids & borders.",
        categoryId: "photo-print",
        iconName: "Printer",
        iconBg: "#ECFDF5",
        iconColor: "#059669",
        interactiveType: "passport-photo",
      },
      {
        slug: "4x6-photos-on-a4",
        title: "4×6 Photos on A4 Sheet",
        description: "Arrange two 4×6 inch photos on an A4 sheet with center trim lines.",
        categoryId: "photo-print",
        iconName: "Maximize2",
        iconBg: "#EFF6FF",
        iconColor: "#2563EB",
        interactiveType: "passport-photo",
      },
      {
        slug: "joint-photo-maker",
        title: "Joint Photo Maker",
        description: "Combine two photos side-by-side for bank accounts, pensions, and ration cards.",
        categoryId: "photo-print",
        iconName: "PenTool",
        iconBg: "#FEF2F2",
        iconColor: "#DC2626",
        interactiveType: "passport-photo",
      },
      {
        slug: "notary-photo-maker",
        title: "Notary & Legal Photo Maker",
        description: "Format legal and notary photos with stamp margins and advocate seal guides.",
        categoryId: "photo-print",
        iconName: "Printer",
        iconBg: "#EDE9FE",
        iconColor: "#6D28D9",
        interactiveType: "passport-photo",
      },
      {
        slug: "passport-photo",
        title: "Fast Passport Photo",
        description: "Quickly create and print passport photos in under 30 seconds for cyber cafes.",
        categoryId: "photo-print",
        iconName: "UserCheck",
        iconBg: "#ECFDF5",
        iconColor: "#047857",
        interactiveType: "passport-photo",
      },
      {
        slug: "photo-crop-resize",
        title: "Fast Photo Cropper",
        description: "Quickly trim, rotate, and resize images to exact mm, px, or target KB.",
        categoryId: "photo-print",
        iconName: "Crop",
        iconBg: "#EFF6FF",
        iconColor: "#2563EB",
        interactiveType: "image-resizer",
      },
      {
        slug: "photo-name-date-stamp",
        title: "Photo Name & Date Stamp",
        description: "Add Name & DOP white strip on photos for SSC, Police & Railway forms.",
        categoryId: "photo-print",
        iconName: "Type",
        iconBg: "#ECFDF5",
        iconColor: "#047857",
        badge: "NEW",
        interactiveType: "passport-photo",
      },
      {
        slug: "signature-cleaner",
        title: "Signature Cleaner",
        description: "Remove grey paper background and export crisp black/blue signatures.",
        categoryId: "photo-print",
        iconName: "PenTool",
        iconBg: "#EFF6FF",
        iconColor: "#1D4ED8",
        badge: "NEW",
        interactiveType: "signature-cleaner",
      },
      {
        slug: "thumb-impression-resizer",
        title: "Thumb Impression Resizer",
        description: "Resize left/right thumb scans to exact exam portal KB & pixel limits.",
        categoryId: "photo-print",
        iconName: "Fingerprint",
        iconBg: "#FFFBEB",
        iconColor: "#D97706",
        interactiveType: "image-resizer",
      },
      {
        slug: "exam-form-preset-converter",
        title: "Exam Form Preset Converter",
        description: "1-click SSC, UPSC, IBPS, NEET, JEE, PAN & Passport photo/sign presets.",
        categoryId: "photo-print",
        iconName: "Crop",
        iconBg: "#F5F3FF",
        iconColor: "#7C3AED",
        badge: "POPULAR",
        interactiveType: "exam-preset",
      },
    ],
  },
  {
    id: "pdf-converters",
    title: "Smart PDF & Document Converters",
    badgeText: "8 Tools",
    tools: [
      {
        slug: "jpg-to-pdf",
        title: "JPG to PDF Converter",
        description: "Combine multiple JPG & PNG photos into print-ready PDF documents instantly.",
        categoryId: "pdf-converters",
        iconName: "FileImage",
        iconBg: "#FEF2F2",
        iconColor: "#DC2626",
        interactiveType: "jpg-to-pdf",
      },
      {
        slug: "merge-pdf",
        title: "Merge PDF Files",
        description: "Combine multiple PDF documents into a single organized PDF file seamlessly.",
        categoryId: "pdf-converters",
        iconName: "Files",
        iconBg: "#ECFDF5",
        iconColor: "#047857",
        interactiveType: "merge-pdf",
      },
      {
        slug: "image-compressor",
        title: "Image Compressor to KB",
        description: "Compress photos to exact target sizes (20KB, 50KB, 100KB) for exam forms.",
        categoryId: "pdf-converters",
        iconName: "Minimize2",
        iconBg: "#EFF6FF",
        iconColor: "#2563EB",
        badge: "POPULAR",
        interactiveType: "image-compressor",
      },
      {
        slug: "delete-pdf-pages",
        title: "Delete PDF Pages",
        description: "Remove unwanted or blank pages from PDF documents with visual selection.",
        categoryId: "pdf-converters",
        iconName: "FileDown",
        iconBg: "#FDF2F8",
        iconColor: "#DB2777",
        interactiveType: "pdf-split-rotate",
      },
      {
        slug: "pdf-compressor",
        title: "PDF Compressor (KB/MB)",
        description: "Optimize PDF files for scholarship, job & ration portal size limits.",
        categoryId: "pdf-converters",
        iconName: "Minimize2",
        iconBg: "#ECFDF5",
        iconColor: "#059669",
        badge: "NEW",
        interactiveType: "pdf-compress",
      },
      {
        slug: "split-rotate-pdf",
        title: "Split & Rotate PDF Pages",
        description: "Extract specific page ranges or rotate upside-down scanned PDF pages.",
        categoryId: "pdf-converters",
        iconName: "Scissors",
        iconBg: "#EFF6FF",
        iconColor: "#2563EB",
        interactiveType: "pdf-split-rotate",
      },
      {
        slug: "pdf-password-remover",
        title: "PDF Unlock (e-Aadhaar)",
        description: "Unlock password-protected PDFs for instant counter printing.",
        categoryId: "pdf-converters",
        iconName: "Unlock",
        iconBg: "#FFFBEB",
        iconColor: "#D97706",
        badge: "NEW",
        interactiveType: "pdf-unlock",
      },
      {
        slug: "pdf-watermark-pagenum",
        title: "PDF Page Number & Stamp",
        description: "Add page numbers or custom cyber café stamp text to every PDF page.",
        categoryId: "pdf-converters",
        iconName: "Hash",
        iconBg: "#F5F3FF",
        iconColor: "#7C3AED",
        interactiveType: "pdf-watermark",
      },
    ],
  },
  {
    id: "creative-studio",
    title: "Creative & Cyber Cafe Business Studio",
    badgeText: "7 Tools",
    tools: [
      {
        slug: "cv-resume-maker",
        title: "CV & Resume Maker",
        description: "Build professional CVs with photo upload, clean layout, and instant PDF.",
        categoryId: "creative-studio",
        iconName: "Briefcase",
        iconBg: "#EFF6FF",
        iconColor: "#2563EB",
        interactiveType: "biodata-resume",
      },
      {
        slug: "job-application-maker",
        title: "Job Application Maker",
        description: "Generate formal job application & cover letters ready for standard A4 print.",
        categoryId: "creative-studio",
        iconName: "FileText",
        iconBg: "#FFFBEB",
        iconColor: "#D97706",
        interactiveType: "biodata-resume",
      },
      {
        slug: "bio-data-maker",
        title: "Bio Data Maker",
        description: "Create professional biodatas with structured sections, photo upload, and PDF export.",
        categoryId: "creative-studio",
        iconName: "FileText",
        iconBg: "#ECFDF5",
        iconColor: "#047857",
        interactiveType: "biodata-resume",
      },
      {
        slug: "resume-print",
        title: "Resume Print Layout",
        description: "Calibrate and print resumes with margin scaling and duplex guides.",
        categoryId: "creative-studio",
        iconName: "Printer",
        iconBg: "#EFF6FF",
        iconColor: "#2563EB",
        interactiveType: "biodata-resume",
      },
      {
        slug: "marriage-card-creator",
        title: "Marriage Bio-data & Card Maker",
        description: "Create traditional Hindu, Jain, Sikh & modern marriage biodata cards.",
        categoryId: "creative-studio",
        iconName: "Heart",
        iconBg: "#FEF2F2",
        iconColor: "#DC2626",
        interactiveType: "biodata-resume",
      },
      {
        slug: "jpg-to-pdf-converter",
        title: "JPG to PDF Converter Studio",
        description: "Convert JPG images to top-aligned A4 PDF documents with drag-and-drop.",
        categoryId: "pdf-tools",
        iconName: "FilePlus",
        iconBg: "#EFF6FF",
        iconColor: "#2563EB",
        interactiveType: "jpg-to-pdf",
      },
      {
        slug: "document-scanner-pdf",
        title: "Document Scanner & PDF",
        description: "Online scanner with Magic Color, Xerox B&W, and multi-page 300 DPI PDF export.",
        categoryId: "pdf-tools",
        iconName: "Scan",
        iconBg: "#ECFDF5",
        iconColor: "#059669",
        interactiveType: "jpg-to-pdf",
      },
      {
        slug: "upi-qr-code-generator",
        title: "Payment QR Standee",
        description: "Generate branded PhonePe, GPay & Paytm counter UPI QR tent cards.",
        categoryId: "creative-studio",
        iconName: "QrCode",
        iconBg: "#ECFDF5",
        iconColor: "#047857",
        interactiveType: "payment-qr",
      },
      {
        slug: "font-converter",
        title: "Font Converter",
        description: "Text case, slug and formatting converter with live preview. For KrutiDev ↔ Unicode use the Hindi converter.",
        categoryId: "creative-studio",
        iconName: "Type",
        iconBg: "#EFF6FF",
        iconColor: "#2563EB",
        interactiveType: "hindi-converter",
      },
      {
        slug: "unicode-to-krutidev",
        title: "Unicode to KrutiDev Converter",
        description: "Convert Mangal Unicode to KrutiDev 010 and vice versa for DTP and court typing.",
        categoryId: "creative-studio",
        iconName: "Languages",
        iconBg: "#FFFBEB",
        iconColor: "#D97706",
        interactiveType: "hindi-converter",
      },
      {
        slug: "pro-poster-maker",
        title: "Pro Poster & Notice Maker",
        description: "Create high-impact notices and promotional posters for cyber cafes and studios.",
        categoryId: "creative-studio",
        iconName: "Megaphone",
        iconBg: "#FEF2F2",
        iconColor: "#DC2626",
        interactiveType: "rate-card",
      },
      {
        slug: "shop-promotion",
        title: "Shop Promotion & Rate Banner",
        description: "Create eye-catching promotional offers and discount flyers for CSC kiosks.",
        categoryId: "creative-studio",
        iconName: "Sparkles",
        iconBg: "#ECFDF5",
        iconColor: "#059669",
        interactiveType: "rate-card",
      },
      {
        slug: "shop-rate-list-banner",
        title: "Shop Rate List Banner",
        description: "Design high-visibility service tariff charts and price banners for instant A4 print.",
        categoryId: "creative-studio",
        iconName: "LayoutGrid",
        iconBg: "#EDE9FE",
        iconColor: "#6D28D9",
        interactiveType: "rate-card",
      },
      {
        slug: "cash-receipt-generator",
        title: "Cash & Print Receipt Maker",
        description: "Generate itemized customer bills & online form submission slips.",
        categoryId: "creative-studio",
        iconName: "Receipt",
        iconBg: "#ECFDF5",
        iconColor: "#059669",
        badge: "NEW",
        interactiveType: "cash-receipt",
      },
      {
        slug: "age-dob-calculator",
        title: "Exam Age & DOB Calculator",
        description: "Calculate exact Years, Months & Days for SSC, UPSC & Police eligibility.",
        categoryId: "creative-studio",
        iconName: "Calculator",
        iconBg: "#EFF6FF",
        iconColor: "#1D4ED8",
        badge: "NEW",
        interactiveType: "age-calculator",
      },
      {
        slug: "hindi-krutidev-unicode",
        title: "Hindi KrutiDev ↔ Unicode",
        description: "Convert Hindi text between Unicode (Mangal) & KrutiDev 010 instantly.",
        categoryId: "creative-studio",
        iconName: "Languages",
        iconBg: "#FFFBEB",
        iconColor: "#D97706",
        interactiveType: "hindi-converter",
      },
      {
        slug: "shop-rate-card-maker",
        title: "Shop Rate Card & Notice",
        description: "Create printable Xerox, Print & Online Form rate cards for your counter.",
        categoryId: "creative-studio",
        iconName: "Stamp",
        iconBg: "#F5F3FF",
        iconColor: "#7C3AED",
        badge: "NEW",
        interactiveType: "rate-card",
      },
    ],
  },
];

const dedupeBySlug = <T extends { slug: string }>(items: T[]): T[] => {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.slug)) return false;
    seen.add(item.slug);
    return true;
  });
};

export const TOOL_CATEGORIES: ToolCategory[] = [
  ...BASE_TOOL_CATEGORIES.map((cat) => {
    if (cat.id === "photo-print") {
      const merged = [...cat.tools, ...EXTENDED_IMAGE_TOOLS];
      const deduped = dedupeBySlug(merged);
      return { ...cat, badgeText: `${deduped.length} Tools`, tools: deduped };
    }
    if (cat.id === "pdf-converters") {
      const merged = [...cat.tools, ...EXTENDED_PDF_TOOLS];
      const deduped = dedupeBySlug(merged);
      return { ...cat, badgeText: `${deduped.length} Tools`, tools: deduped };
    }
    if (cat.id === "creative-studio") {
      const merged = [...cat.tools, ...EXTENDED_DESIGN_TOOLS];
      const deduped = dedupeBySlug(merged);
      return { ...cat, badgeText: `${deduped.length} Tools`, tools: deduped };
    }
    return cat;
  }),
  ...NEW_TOOL_SECTIONS.map((s) => ({
    id: s.id,
    title: s.title,
    badgeText: s.badgeText,
    tools: dedupeBySlug(s.tools),
  })),
];

export interface HomeToolCard {
  slug: string;
  title: string;
  description: string;
  iconName: string;
  iconBg: string;
  iconColor: string;
  badge?: "AI" | "HOT" | "NEW" | "POPULAR";
}

export interface HomeToolSection {
  id: string;
  title: string;
  badgeText: string;
  rightText: string;
  cols: 5 | 6;
  tools: HomeToolCard[];
}

const BASE_HOME_TOOL_SECTIONS: HomeToolSection[] = [
  {
    id: "essential",
    title: "Essential & Quick Services",
    badgeText: "Most Used",
    rightText: "Daily shop printing tasks",
    cols: 6,
    tools: [
      {
        slug: "customer-file-drop",
        title: "Customer File Drop",
        description: "Receive phone photos/PDFs via QR",
        iconName: "QrCode",
        iconBg: "#CCFBF1",
        iconColor: "#0F766E",
        badge: "NEW",
      },
      {
        slug: "daily-closing-report",
        title: "Galla Hisab Report",
        description: "Daily cash, UPI & udhari closing",
        iconName: "Receipt",
        iconBg: "#FEF3C7",
        iconColor: "#B45309",
        badge: "NEW",
      },
      {
        slug: "bulk-passport-photo",
        title: "Bulk Passport Sheet",
        description: "Multi-customer photos on 1 sheet",
        iconName: "LayoutGrid",
        iconBg: "#E0F2FE",
        iconColor: "#0369A1",
        badge: "NEW",
      },
      {
        slug: "smart-id-card-scanner",
        title: "ID Card Scanner",
        description: "Front/back ID layout at exact PVC size",
        iconName: "Sparkles",
        iconBg: "#CCFBF1",
        iconColor: "#0F766E",
        badge: "AI",
      },
      {
        slug: "id-card-print",
        title: "ID Card Print",
        description: "Front & back together on single page",
        iconName: "CreditCard",
        iconBg: "#E0F2FE",
        iconColor: "#0369A1",
      },
      {
        slug: "pvc-auto-crop",
        title: "PVC Auto Crop",
        description: "Exact card dimensions with cut guides",
        iconName: "Crop",
        iconBg: "#D1FAE5",
        iconColor: "#059669",
      },
      {
        slug: "passport-photo-maker",
        title: "Passport Photo",
        description: "6, 8, or 12 photos on 4×6 paper",
        iconName: "Camera",
        iconBg: "#FEF3C7",
        iconColor: "#D97706",
        badge: "HOT",
      },
      {
        slug: "photo-crop-and-resize",
        title: "Photo Crop & BG",
        description: "Change to clean white or light blue",
        iconName: "Scissors",
        iconBg: "#CCFBF1",
        iconColor: "#0D9488",
      },
      {
        slug: "cv-resume-maker",
        title: "Resume & Biodata",
        description: "Clean 1-page ready formats",
        iconName: "FileText",
        iconBg: "#E0E7FF",
        iconColor: "#4338CA",
      },
      {
        slug: "aadhaar-card-cutter",
        title: "Aadhaar Card Cutter",
        description: "Front & back lamination cut layout",
        iconName: "Scissors",
        iconBg: "#CCFBF1",
        iconColor: "#0D9488",
        badge: "NEW",
      },
      {
        slug: "multi-id-a4-sheet",
        title: "Multi-ID A4 Sheet",
        description: "Fit 2–4 family ID cards on one A4",
        iconName: "LayoutGrid",
        iconBg: "#E0E7FF",
        iconColor: "#4338CA",
        badge: "NEW",
      },
      {
        slug: "two-sided-scan-joiner",
        title: "2-Sided Scan Joiner",
        description: "Join front & back scans on one page",
        iconName: "Files",
        iconBg: "#FEF3C7",
        iconColor: "#D97706",
      },
      {
        slug: "document-whiten-enhancer",
        title: "Doc Whiten Enhancer",
        description: "Remove dark shadows from phone scans",
        iconName: "Sparkles",
        iconBg: "#EDE9FE",
        iconColor: "#6D28D9",
        badge: "NEW",
      },
    ],
  },
  {
    id: "photo-print",
    title: "Photo & Print Utilities",
    badgeText: "Studio Ready",
    rightText: "Standard 4×6 and A4 photo paper layouts",
    cols: 6,
    tools: [
      {
        slug: "photo-crop-and-resize",
        title: "Remove BG",
        description: "1-click white or transparent background",
        iconName: "Scissors",
        iconBg: "#CCFBF1",
        iconColor: "#0D9488",
        badge: "NEW",
      },
      {
        slug: "4x6-photo-print",
        title: "4×6 Photo Print",
        description: "Standard studio print layout",
        iconName: "FileImage",
        iconBg: "#FEF3C7",
        iconColor: "#D97706",
        badge: "POPULAR",
      },
      {
        slug: "a4-photo-print",
        title: "A4 Photo Print",
        description: "Full-page multi-photo tile",
        iconName: "LayoutGrid",
        iconBg: "#D1FAE5",
        iconColor: "#059669",
      },
      {
        slug: "4x6-photos-on-a4",
        title: "4×6 Photos On A4",
        description: "Fit multiple 4×6 sheets onto A4",
        iconName: "Maximize2",
        iconBg: "#E0F2FE",
        iconColor: "#0284C7",
      },
      {
        slug: "joint-photo-maker",
        title: "Joint Photo Maker",
        description: "Combine two passport photos together",
        iconName: "UserCheck",
        iconBg: "#FFE4E6",
        iconColor: "#E11D48",
      },
      {
        slug: "notary-photo-maker",
        title: "Notary & Stamp Photo",
        description: "Attestation ready bordered prints",
        iconName: "Printer",
        iconBg: "#EDE9FE",
        iconColor: "#6D28D9",
      },
      {
        slug: "photo-name-date-stamp",
        title: "Name & Date Stamp",
        description: "Add Name + DOP strip for SSC/Police",
        iconName: "Type",
        iconBg: "#CCFBF1",
        iconColor: "#0D9488",
        badge: "NEW",
      },
      {
        slug: "signature-cleaner",
        title: "Signature Cleaner",
        description: "Clean grey paper & export crisp sign",
        iconName: "PenTool",
        iconBg: "#E0F2FE",
        iconColor: "#0369A1",
        badge: "NEW",
      },
      {
        slug: "thumb-impression-resizer",
        title: "Thumb Print Resizer",
        description: "Resize thumb scans to exact exam KB",
        iconName: "Fingerprint",
        iconBg: "#FEF3C7",
        iconColor: "#D97706",
      },
      {
        slug: "exam-form-preset-converter",
        title: "Exam Form Presets",
        description: "1-click SSC, UPSC, PAN & NEET sizes",
        iconName: "Crop",
        iconBg: "#EDE9FE",
        iconColor: "#6D28D9",
        badge: "POPULAR",
      },
    ],
  },
  {
    id: "pdf-converters",
    title: "Smart PDF & Document Converters",
    badgeText: "Zero Quality Loss",
    rightText: "Safe for official job portal uploads",
    cols: 6,
    tools: [
      {
        slug: "jpg-to-pdf",
        title: "JPG to PDF",
        description: "Merge camera scans into single file",
        iconName: "FileText",
        iconBg: "#FEE2E2",
        iconColor: "#DC2626",
      },
      {
        slug: "pdf-to-jpg",
        title: "PDF to JPG",
        description: "Convert PDF pages to high-res JPG",
        iconName: "FileImage",
        iconBg: "#FEF3C7",
        iconColor: "#D97706",
      },
      {
        slug: "merge-pdf",
        title: "Merge PDF",
        description: "Join multiple PDF files into one",
        iconName: "Files",
        iconBg: "#D1FAE5",
        iconColor: "#059669",
      },
      {
        slug: "image-compressor",
        title: "Compress File",
        description: "Shrink under 100KB, 200KB or 500KB",
        iconName: "Minimize2",
        iconBg: "#E0F2FE",
        iconColor: "#0284C7",
      },
      {
        slug: "delete-pdf-pages",
        title: "Delete PDF Page",
        description: "Remove unwanted pages quickly",
        iconName: "FileDown",
        iconBg: "#FFE4E6",
        iconColor: "#E11D48",
      },
      {
        slug: "png-to-pdf",
        title: "PNG to PDF",
        description: "Convert PNGs into clean A4 PDF",
        iconName: "FileText",
        iconBg: "#CCFBF1",
        iconColor: "#0D9488",
      },
      {
        slug: "pdf-compressor",
        title: "Compress PDF",
        description: "Optimize PDF size for govt portals",
        iconName: "FileDown",
        iconBg: "#CCFBF1",
        iconColor: "#0D9488",
        badge: "NEW",
      },
      {
        slug: "split-rotate-pdf",
        title: "Split & Rotate PDF",
        description: "Extract pages or fix upside-down scans",
        iconName: "Scissors",
        iconBg: "#E0F2FE",
        iconColor: "#0369A1",
      },
      {
        slug: "pdf-password-remover",
        title: "Unlock PDF",
        description: "Remove e-Aadhaar / bank PDF password",
        iconName: "Unlock",
        iconBg: "#FEF3C7",
        iconColor: "#D97706",
        badge: "NEW",
      },
      {
        slug: "pdf-watermark-pagenum",
        title: "PDF Stamp & Number",
        description: "Add page numbers & shop stamp to PDF",
        iconName: "Hash",
        iconBg: "#EDE9FE",
        iconColor: "#7C3AED",
      },
    ],
  },
  {
    id: "creative-studio",
    title: "Creative & ID Design Studio",
    badgeText: "Templates Ready",
    rightText: "Ready-made layouts for shop customers",
    cols: 5,
    tools: [
      {
        slug: "marriage-card-creator",
        title: "Marriage Biodata",
        description: "Traditional & modern biodata cards",
        iconName: "Heart",
        iconBg: "#FFE4E6",
        iconColor: "#E11D48",
      },
      {
        slug: "pro-id-maker",
        title: "Pro ID Maker",
        description: "School, staff & visitor badges",
        iconName: "CreditCard",
        iconBg: "#E0F2FE",
        iconColor: "#0284C7",
      },
      {
        slug: "pro-poster-maker",
        title: "Pro Poster Maker",
        description: "To-Let, Vacancy & Shop Notice posters",
        iconName: "Megaphone",
        iconBg: "#FEF3C7",
        iconColor: "#D97706",
      },
      {
        slug: "job-application-maker",
        title: "Application Letter",
        description: "Standard office & bank formats",
        iconName: "Briefcase",
        iconBg: "#EDE9FE",
        iconColor: "#7C3AED",
      },
      {
        slug: "shop-promotion",
        title: "Shop Promo Maker",
        description: "Offer flyers & rate banners",
        iconName: "Sparkles",
        iconBg: "#D1FAE5",
        iconColor: "#059669",
      },
      {
        slug: "cash-receipt-generator",
        title: "Cash Receipt Maker",
        description: "Print customer bills & form slips",
        iconName: "Receipt",
        iconBg: "#D1FAE5",
        iconColor: "#059669",
        badge: "NEW",
      },
      {
        slug: "age-dob-calculator",
        title: "Age & DOB Calculator",
        description: "Exact Y/M/D for exam eligibility",
        iconName: "Calculator",
        iconBg: "#E0F2FE",
        iconColor: "#0284C7",
        badge: "NEW",
      },
      {
        slug: "hindi-krutidev-unicode",
        title: "KrutiDev ↔ Unicode",
        description: "Hindi font converter for portals",
        iconName: "Languages",
        iconBg: "#FEF3C7",
        iconColor: "#D97706",
      },
      {
        slug: "shop-rate-card-maker",
        title: "Shop Rate Card",
        description: "Printable Xerox & form price list",
        iconName: "Stamp",
        iconBg: "#EDE9FE",
        iconColor: "#7C3AED",
        badge: "NEW",
      },
      {
        slug: "upi-qr-code-generator",
        title: "Payment QR Standee",
        description: "Counter PhonePe/GPay/Paytm QR",
        iconName: "QrCode",
        iconBg: "#CCFBF1",
        iconColor: "#059669",
      },
    ],
  },
];

const toHomeCard = (t: ToolItem): HomeToolCard => ({
  slug: t.slug,
  title: t.title,
  description: t.description,
  iconName: t.iconName,
  iconBg: t.iconBg,
  iconColor: t.iconColor,
  badge: t.badge,
});

export const HOME_TOOL_SECTIONS: HomeToolSection[] = [
  ...BASE_HOME_TOOL_SECTIONS.map((sec) => {
    sec = { ...sec, tools: dedupeBySlug(sec.tools) };
    if (sec.id === "photo-print") {
      return { ...sec, tools: [...sec.tools, ...EXTENDED_IMAGE_TOOLS.map(toHomeCard)] };
    }
    if (sec.id === "pdf-converters") {
      return { ...sec, tools: [...sec.tools, ...EXTENDED_PDF_TOOLS.map(toHomeCard)] };
    }
    if (sec.id === "creative-studio") {
      return { ...sec, tools: [...sec.tools, ...EXTENDED_DESIGN_TOOLS.map(toHomeCard)] };
    }
    return sec;
  }),
  ...EXTENDED_HOME_SECTIONS,
];

export const ALL_TOOLS: ToolItem[] = dedupeBySlug(TOOL_CATEGORIES.flatMap((c) => c.tools));

export function getToolBySlug(slug: string): ToolItem | undefined {
  return ALL_TOOLS.find((t) => t.slug === slug);
}
