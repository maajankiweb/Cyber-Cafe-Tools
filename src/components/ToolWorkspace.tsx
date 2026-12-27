"use client";

import dynamic from "next/dynamic";
import type { ToolItem } from "@/data/tools";
import type { PdfExtendedMode } from "@/components/workspaces/PdfExtendedWorkspace";
import type { ImageExtendedMode } from "@/components/workspaces/ImageExtendedWorkspace";
import type { DocumentExtendedMode } from "@/components/workspaces/DocumentExtendedWorkspace";
import type { CalculatorMode } from "@/components/workspaces/CalculatorsWorkspace";
import type { TypingToolMode } from "@/components/workspaces/TypingToolsWorkspace";
import type { QrBarcodeMode } from "@/components/workspaces/QrBarcodeWorkspace";
import type { DesignStudioMode } from "@/components/workspaces/DesignStudioWorkspace";
import type { DevWebToolMode } from "@/components/workspaces/DevWebToolsWorkspace";
import type { CafeOpsTimeUtilityMode } from "@/components/workspaces/CafeOpsTimeUtilityWorkspace";

// Workspaces are lazy-loaded (ssr: false) so each tool page downloads only
// its own workspace code. Previously all 33 workspaces were bundled into
// every tool page (644 kB First Load JS). Educational content, metadata and
// FAQs remain server-rendered in ToolPageShell for SEO.
function WorkspaceLoading() {
  return (
    <div className="p-10 text-center text-sm font-semibold text-[var(--color-text-secondary)]" role="status">
      Loading tool workspace…
    </div>
  );
}

const PassportPhotoWorkspace = dynamic(() => import("@/components/workspaces/PassportPhotoWorkspace").then((m) => m.PassportPhotoWorkspace), { loading: WorkspaceLoading, ssr: false });
const MultiPhotoSheetWorkspace = dynamic(() => import("@/components/workspaces/MultiPhotoSheetWorkspace").then((m) => m.MultiPhotoSheetWorkspace), { loading: WorkspaceLoading, ssr: false });
const FourBySixOnA4Workspace = dynamic(() => import("@/components/workspaces/FourBySixOnA4Workspace").then((m) => m.FourBySixOnA4Workspace), { loading: WorkspaceLoading, ssr: false });
const JointPhotoWorkspace = dynamic(() => import("@/components/workspaces/JointPhotoWorkspace").then((m) => m.JointPhotoWorkspace), { loading: WorkspaceLoading, ssr: false });
const NotaryPhotoWorkspace = dynamic(() => import("@/components/workspaces/NotaryPhotoWorkspace").then((m) => m.NotaryPhotoWorkspace), { loading: WorkspaceLoading, ssr: false });
const PvcIdCardWorkspace = dynamic(() => import("@/components/workspaces/PvcIdCardWorkspace").then((m) => m.PvcIdCardWorkspace), { loading: WorkspaceLoading, ssr: false });
const PvcAutoCropWorkspace = dynamic(() => import("@/components/workspaces/PvcAutoCropWorkspace").then((m) => m.PvcAutoCropWorkspace), { loading: WorkspaceLoading, ssr: false });
const AadhaarPanMaskWorkspace = dynamic(() => import("@/components/workspaces/AadhaarPanMaskWorkspace").then((m) => m.AadhaarPanMaskWorkspace), { loading: WorkspaceLoading, ssr: false });
const AadhaarPanSlipWorkspace = dynamic(() => import("@/components/workspaces/AadhaarPanSlipWorkspace").then((m) => m.AadhaarPanSlipWorkspace), { loading: WorkspaceLoading, ssr: false });
const IdCardCreatorWorkspace = dynamic(() => import("@/components/workspaces/IdCardCreatorWorkspace").then((m) => m.IdCardCreatorWorkspace), { loading: WorkspaceLoading, ssr: false });
const ImageToolsWorkspace = dynamic(() => import("@/components/workspaces/ImageToolsWorkspace").then((m) => m.ImageToolsWorkspace), { loading: WorkspaceLoading, ssr: false });
const PdfToolsWorkspace = dynamic(() => import("@/components/workspaces/PdfToolsWorkspace").then((m) => m.PdfToolsWorkspace), { loading: WorkspaceLoading, ssr: false });
const PaymentQrWorkspace = dynamic(() => import("@/components/workspaces/PaymentQrWorkspace").then((m) => m.PaymentQrWorkspace), { loading: WorkspaceLoading, ssr: false });
const DocumentScannerWorkspace = dynamic(() => import("@/components/workspaces/DocumentScannerWorkspace").then((m) => m.DocumentScannerWorkspace), { loading: WorkspaceLoading, ssr: false });
const FormatConverterWorkspace = dynamic(() => import("@/components/workspaces/FormatConverterWorkspace").then((m) => m.FormatConverterWorkspace), { loading: WorkspaceLoading, ssr: false });
const JobApplicationWorkspace = dynamic(() => import("@/components/workspaces/JobApplicationWorkspace").then((m) => m.JobApplicationWorkspace), { loading: WorkspaceLoading, ssr: false });
const MarriageCardWorkspace = dynamic(() => import("@/components/workspaces/MarriageCardWorkspace").then((m) => m.MarriageCardWorkspace), { loading: WorkspaceLoading, ssr: false });
const BiodataResumeWorkspace = dynamic(() => import("@/components/workspaces/BiodataResumeWorkspace").then((m) => m.BiodataResumeWorkspace), { loading: WorkspaceLoading, ssr: false });
const ExamPresetWorkspace = dynamic(() => import("@/components/workspaces/ExamPresetWorkspace").then((m) => m.ExamPresetWorkspace), { loading: WorkspaceLoading, ssr: false });
const MultiIdSheetWorkspace = dynamic(() => import("@/components/workspaces/MultiIdSheetWorkspace").then((m) => m.MultiIdSheetWorkspace), { loading: WorkspaceLoading, ssr: false });
const PdfAdvancedWorkspace = dynamic(() => import("@/components/workspaces/PdfAdvancedWorkspace").then((m) => m.PdfAdvancedWorkspace), { loading: WorkspaceLoading, ssr: false });
const CafeBusinessWorkspace = dynamic(() => import("@/components/workspaces/CafeBusinessWorkspace").then((m) => m.CafeBusinessWorkspace), { loading: WorkspaceLoading, ssr: false });
const FontConverterWorkspace = dynamic(() => import("@/components/workspaces/FontConverterWorkspace").then((m) => m.FontConverterWorkspace), { loading: WorkspaceLoading, ssr: false });
const ShopPosterWorkspace = dynamic(() => import("@/components/workspaces/ShopPosterWorkspace").then((m) => m.ShopPosterWorkspace), { loading: WorkspaceLoading, ssr: false });
const PdfExtendedWorkspace = dynamic(() => import("@/components/workspaces/PdfExtendedWorkspace").then((m) => m.PdfExtendedWorkspace), { loading: WorkspaceLoading, ssr: false });
const ImageExtendedWorkspace = dynamic(() => import("@/components/workspaces/ImageExtendedWorkspace").then((m) => m.ImageExtendedWorkspace), { loading: WorkspaceLoading, ssr: false });
const DocumentExtendedWorkspace = dynamic(() => import("@/components/workspaces/DocumentExtendedWorkspace").then((m) => m.DocumentExtendedWorkspace), { loading: WorkspaceLoading, ssr: false });
const CalculatorsWorkspace = dynamic(() => import("@/components/workspaces/CalculatorsWorkspace").then((m) => m.CalculatorsWorkspace), { loading: WorkspaceLoading, ssr: false });
const TypingToolsWorkspace = dynamic(() => import("@/components/workspaces/TypingToolsWorkspace").then((m) => m.TypingToolsWorkspace), { loading: WorkspaceLoading, ssr: false });
const QrBarcodeWorkspace = dynamic(() => import("@/components/workspaces/QrBarcodeWorkspace").then((m) => m.QrBarcodeWorkspace), { loading: WorkspaceLoading, ssr: false });
const DesignStudioWorkspace = dynamic(() => import("@/components/workspaces/DesignStudioWorkspace").then((m) => m.DesignStudioWorkspace), { loading: WorkspaceLoading, ssr: false });
const DevWebToolsWorkspace = dynamic(() => import("@/components/workspaces/DevWebToolsWorkspace").then((m) => m.DevWebToolsWorkspace), { loading: WorkspaceLoading, ssr: false });
const CafeOpsTimeUtilityWorkspace = dynamic(() => import("@/components/workspaces/CafeOpsTimeUtilityWorkspace").then((m) => m.CafeOpsTimeUtilityWorkspace), { loading: WorkspaceLoading, ssr: false });
const CustomerFileDropWorkspace = dynamic(() => import("@/components/workspaces/CustomerFileDropWorkspace").then((m) => m.CustomerFileDropWorkspace), { loading: WorkspaceLoading, ssr: false });
const DailyClosingReportWorkspace = dynamic(() => import("@/components/workspaces/DailyClosingReportWorkspace").then((m) => m.DailyClosingReportWorkspace), { loading: WorkspaceLoading, ssr: false });
const BulkPassportPhotoWorkspace = dynamic(() => import("@/components/workspaces/BulkPassportPhotoWorkspace").then((m) => m.BulkPassportPhotoWorkspace), { loading: WorkspaceLoading, ssr: false });
const SmartIdScannerPage = dynamic(
  () => import("@/components/SmartIdScannerPage").then((m) => m.SmartIdScannerPage),
  { loading: WorkspaceLoading, ssr: false }
);

const PDF_EXTENDED_MODES = new Set<string>([
  "pdf-to-jpg", "pdf-to-png", "png-to-pdf", "pdf-page-extractor", "pdf-page-organizer",
  "pdf-password-protector", "pdf-header-footer", "pdf-to-text", "pdf-metadata-viewer",
  "pdf-metadata-editor", "pdf-crop-tool", "pdf-repair-tool", "pdf-sign-tool",
  "pdf-print-layout", "pdf-grayscale-converter", "pdf-compare-tool", "pdf-viewer",
  "pdf-editor", "pdf-form-filler",
]);

const IMAGE_EXTENDED_MODES = new Set<string>([
  "jpg-to-png", "png-to-jpg", "webp-to-jpg", "jpg-to-webp", "png-to-webp",
  "image-format-converter", "image-rotator-flipper", "image-background-remover",
  "signature-maker", "photo-collage-maker", "photo-dpi-calculator", "image-color-picker",
  "image-watermark-tool", "image-border-maker", "photo-enhancer", "image-grayscale-converter",
  "image-blur-tool", "image-metadata-viewer",
]);

const DOC_EXTENDED_MODES = new Set<string>([
  "txt-to-pdf", "html-to-pdf", "csv-to-pdf", "rtf-to-pdf", "word-to-pdf",
  "excel-to-pdf", "pdf-to-word", "pdf-to-excel", "online-text-editor",
  "biodata-maker", "invoice-generator", "certificate-maker", "letter-generator",
  "a4-page-setup-formatter", "word-character-counter",
]);

const CALCULATOR_MODES = new Set<string>([
  "date-difference-calculator", "percentage-calculator", "gst-calculator",
  "emi-loan-calculator", "interest-calculator", "discount-profit-loss-calculator",
  "cgpa-gpa-calculator", "average-ratio-fraction-calculator", "time-hours-calculator",
  "salary-income-tax-calculator", "electricity-fuel-calculator", "unit-converter",
]);

const TYPING_MODES = new Set<string>([
  "hindi-typing-tool", "hindi-english-translator", "case-converter",
  "text-cleaner-sorter", "typing-speed-test", "text-compare-diff",
]);

const QR_BARCODE_MODES = new Set<string>([
  "qr-code-generator", "qr-code-scanner", "barcode-generator",
]);

const DESIGN_STUDIO_MODES = new Set<string>([
  "visiting-card-maker", "id-card-designer", "invitation-card-maker",
  "poster-banner-maker", "logo-maker", "printable-calendar-maker",
]);

const DEV_WEB_MODES = new Set<string>([
  "password-generator-checker", "random-uuid-generator", "base64-url-html-encoder",
  "json-xml-formatter", "code-minifier", "color-converter", "number-converter",
  "lorem-slug-meta-generator",
]);

const CAFE_OPS_TIME_UTILITY_MODES = new Set<string>([
  "printing-cost-calculator", "paper-size-margin-calculator", "print-page-counter",
  "cafe-income-expense-tracker", "customer-token-queue-manager", "printing-job-order-register",
  "computer-usage-timer", "digital-clock-world-clock", "stopwatch-countdown-timer",
  "timezone-converter", "holiday-calendar", "file-size-converter", "zip-creator-extractor",
  "file-inspector-hash", "text-to-speech-stt", "device-screen-browser-info",
  "internet-speed-test", "online-notepad",
]);



export function ToolWorkspace({ tool }: { tool: ToolItem }) {
  if (tool.slug === "smart-id-card-scanner") return <SmartIdScannerPage />;
  return (
    <>
      {tool.interactiveType === "passport-photo" &&
            (tool.slug === "4x6-photo-print" ? (
              <MultiPhotoSheetWorkspace mode="4x6" />
            ) : tool.slug === "a4-photo-print" ? (
              <MultiPhotoSheetWorkspace mode="a4" />
            ) : tool.slug === "4x6-photos-on-a4" ? (
              <FourBySixOnA4Workspace />
            ) : tool.slug === "joint-photo-maker" ? (
              <JointPhotoWorkspace />
            ) : tool.slug === "notary-photo-maker" ? (
              <NotaryPhotoWorkspace />
            ) : (
              <PassportPhotoWorkspace title={tool.title} />
            ))}
          {tool.interactiveType === "pvc-id-card" &&
            (tool.slug === "pvc-auto-crop" ? (
              <PvcAutoCropWorkspace />
            ) : tool.slug === "aadhaar-pan-mask-tool" ? (
              <AadhaarPanMaskWorkspace />
            ) : tool.slug === "aadhaar-pan-slip-print" ? (
              <AadhaarPanSlipWorkspace />
            ) : tool.slug === "pro-id-maker" ? (
              <IdCardCreatorWorkspace mode="pro" />
            ) : tool.slug === "smart-id-maker" ? (
              <IdCardCreatorWorkspace mode="smart" />
            ) : (
              <PvcIdCardWorkspace title={tool.title} variant="layout" />
            ))}
          {(tool.interactiveType === "image-compressor" ||
            tool.interactiveType === "image-resizer" ||
            tool.interactiveType === "signature-cleaner") &&
            (tool.slug === "jpg-to-png" || tool.slug === "png-to-jpg" ? (
              <FormatConverterWorkspace mode={tool.slug} />
            ) : (
              <ImageToolsWorkspace mode={tool.interactiveType} title={tool.title} />
            ))}
          {(tool.interactiveType === "jpg-to-pdf" || tool.interactiveType === "merge-pdf") &&
            (tool.slug === "document-scanner-pdf" ? (
              <DocumentScannerWorkspace />
            ) : (
              <PdfToolsWorkspace mode={tool.interactiveType} title={tool.title} />
            ))}
          {tool.interactiveType === "payment-qr" && <PaymentQrWorkspace />}
          {tool.interactiveType === "biodata-resume" &&
            (tool.slug === "job-application-maker" ? (
              <JobApplicationWorkspace />
            ) : tool.slug === "marriage-card-creator" ? (
              <MarriageCardWorkspace />
            ) : (
              <BiodataResumeWorkspace title={tool.title} />
            ))}
          {tool.interactiveType === "exam-preset" && <ExamPresetWorkspace title={tool.title} />}
          {tool.interactiveType === "multi-id-sheet" && (
            <MultiIdSheetWorkspace title={tool.title} />
          )}
          {(tool.interactiveType === "pdf-compress" ||
            tool.interactiveType === "pdf-split-rotate" ||
            tool.interactiveType === "pdf-unlock" ||
            tool.interactiveType === "pdf-watermark") &&
            (tool.slug === "pdf-to-jpg" ? (
              <FormatConverterWorkspace mode="pdf-to-jpg" />
            ) : (
              <PdfAdvancedWorkspace mode={tool.interactiveType} title={tool.title} />
            ))}
          {(tool.interactiveType === "cash-receipt" ||
            tool.interactiveType === "age-calculator" ||
            tool.interactiveType === "hindi-converter" ||
            tool.interactiveType === "rate-card") &&
            (tool.slug === "font-converter" ? (
              <FontConverterWorkspace />
            ) : tool.slug === "pro-poster-maker" ? (
              <ShopPosterWorkspace mode="poster" />
            ) : tool.slug === "shop-promotion" ? (
              <ShopPosterWorkspace mode="promo" />
            ) : tool.slug === "shop-rate-list-banner" ? (
              <ShopPosterWorkspace mode="rate" />
            ) : (
              <CafeBusinessWorkspace mode={tool.interactiveType} title={tool.title} />
            ))}
          {PDF_EXTENDED_MODES.has(tool.interactiveType) && (
            <PdfExtendedWorkspace mode={tool.interactiveType as PdfExtendedMode} title={tool.title} />
          )}
          {IMAGE_EXTENDED_MODES.has(tool.interactiveType) && (
            <ImageExtendedWorkspace mode={tool.interactiveType as ImageExtendedMode} title={tool.title} />
          )}
          {DOC_EXTENDED_MODES.has(tool.interactiveType) && (
            <DocumentExtendedWorkspace mode={tool.interactiveType as DocumentExtendedMode} title={tool.title} />
          )}
          {CALCULATOR_MODES.has(tool.interactiveType) && (
            <CalculatorsWorkspace mode={tool.interactiveType as CalculatorMode} title={tool.title} />
          )}
          {TYPING_MODES.has(tool.interactiveType) && (
            <TypingToolsWorkspace mode={tool.interactiveType as TypingToolMode} title={tool.title} />
          )}
          {QR_BARCODE_MODES.has(tool.interactiveType) && (
            <QrBarcodeWorkspace mode={tool.interactiveType as QrBarcodeMode} title={tool.title} />
          )}
          {DESIGN_STUDIO_MODES.has(tool.interactiveType) && (
            <DesignStudioWorkspace mode={tool.interactiveType as DesignStudioMode} title={tool.title} />
          )}
          {DEV_WEB_MODES.has(tool.interactiveType) && (
            <DevWebToolsWorkspace mode={tool.interactiveType as DevWebToolMode} title={tool.title} />
          )}
          {CAFE_OPS_TIME_UTILITY_MODES.has(tool.interactiveType) && (
            <CafeOpsTimeUtilityWorkspace mode={tool.interactiveType as CafeOpsTimeUtilityMode} title={tool.title} />
          )}
          {tool.interactiveType === "customer-file-drop" && <CustomerFileDropWorkspace />}
          {tool.interactiveType === "daily-closing-report" && <DailyClosingReportWorkspace />}
          {tool.interactiveType === "bulk-passport-photo" && <BulkPassportPhotoWorkspace />}
          {tool.interactiveType === "generic" && (
            <ImageToolsWorkspace mode="image-compressor" title={tool.title} />
          )}
                        </>
  );
}
