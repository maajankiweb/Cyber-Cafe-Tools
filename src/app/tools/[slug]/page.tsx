import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { ALL_TOOLS, TOOL_CATEGORIES, getToolBySlug } from "@/data/tools";
import { ToolPageShell } from "@/components/ToolPageShell";
import { PassportPhotoWorkspace } from "@/components/workspaces/PassportPhotoWorkspace";
import { MultiPhotoSheetWorkspace } from "@/components/workspaces/MultiPhotoSheetWorkspace";
import { FourBySixOnA4Workspace } from "@/components/workspaces/FourBySixOnA4Workspace";
import { JointPhotoWorkspace } from "@/components/workspaces/JointPhotoWorkspace";
import { NotaryPhotoWorkspace } from "@/components/workspaces/NotaryPhotoWorkspace";
import { PvcIdCardWorkspace } from "@/components/workspaces/PvcIdCardWorkspace";
import { PvcAutoCropWorkspace } from "@/components/workspaces/PvcAutoCropWorkspace";
import { AadhaarPanMaskWorkspace } from "@/components/workspaces/AadhaarPanMaskWorkspace";
import { AadhaarPanSlipWorkspace } from "@/components/workspaces/AadhaarPanSlipWorkspace";
import { IdCardCreatorWorkspace } from "@/components/workspaces/IdCardCreatorWorkspace";
import { ImageToolsWorkspace } from "@/components/workspaces/ImageToolsWorkspace";
import { PdfToolsWorkspace } from "@/components/workspaces/PdfToolsWorkspace";
import { PaymentQrWorkspace } from "@/components/workspaces/PaymentQrWorkspace";
import { DocumentScannerWorkspace } from "@/components/workspaces/DocumentScannerWorkspace";
import { FormatConverterWorkspace } from "@/components/workspaces/FormatConverterWorkspace";
import { JobApplicationWorkspace } from "@/components/workspaces/JobApplicationWorkspace";
import { MarriageCardWorkspace } from "@/components/workspaces/MarriageCardWorkspace";
import { BiodataResumeWorkspace } from "@/components/workspaces/BiodataResumeWorkspace";
import { ExamPresetWorkspace } from "@/components/workspaces/ExamPresetWorkspace";
import { MultiIdSheetWorkspace } from "@/components/workspaces/MultiIdSheetWorkspace";
import { PdfAdvancedWorkspace } from "@/components/workspaces/PdfAdvancedWorkspace";
import { CafeBusinessWorkspace } from "@/components/workspaces/CafeBusinessWorkspace";
import { FontConverterWorkspace } from "@/components/workspaces/FontConverterWorkspace";
import { ShopPosterWorkspace } from "@/components/workspaces/ShopPosterWorkspace";
import { PdfExtendedWorkspace, type PdfExtendedMode } from "@/components/workspaces/PdfExtendedWorkspace";
import { ImageExtendedWorkspace, type ImageExtendedMode } from "@/components/workspaces/ImageExtendedWorkspace";
import { DocumentExtendedWorkspace, type DocumentExtendedMode } from "@/components/workspaces/DocumentExtendedWorkspace";
import { CalculatorsWorkspace, type CalculatorMode } from "@/components/workspaces/CalculatorsWorkspace";
import { TypingToolsWorkspace, type TypingToolMode } from "@/components/workspaces/TypingToolsWorkspace";
import { QrBarcodeWorkspace, type QrBarcodeMode } from "@/components/workspaces/QrBarcodeWorkspace";
import { DesignStudioWorkspace, type DesignStudioMode } from "@/components/workspaces/DesignStudioWorkspace";
import { DevWebToolsWorkspace, type DevWebToolMode } from "@/components/workspaces/DevWebToolsWorkspace";
import { CafeOpsTimeUtilityWorkspace, type CafeOpsTimeUtilityMode } from "@/components/workspaces/CafeOpsTimeUtilityWorkspace";
import { CustomerFileDropWorkspace } from "@/components/workspaces/CustomerFileDropWorkspace";
import { DailyClosingReportWorkspace } from "@/components/workspaces/DailyClosingReportWorkspace";
import { BulkPassportPhotoWorkspace } from "@/components/workspaces/BulkPassportPhotoWorkspace";
import { SmartIdScannerPage } from "@/components/SmartIdScannerPage";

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

export function generateStaticParams() {
  return ALL_TOOLS.map((t) => ({ slug: t.slug }));
}

export default async function ToolWorkspacePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const category = TOOL_CATEGORIES.find((c) => c.id === tool.categoryId);
  const relatedTools = (category?.tools || ALL_TOOLS)
    .filter((t) => t.slug !== tool.slug)
    .slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface-subtle)]">
      <Navbar />
      <main className="flex-1 max-w-[1250px] w-full mx-auto px-4 sm:px-6 py-8 space-y-10">
        {tool.slug === "smart-id-card-scanner" ? (
          <SmartIdScannerPage />
        ) : (
          <ToolPageShell
            tool={tool}
            categoryTitle={category?.title}
            relatedTools={relatedTools}
          >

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
          </ToolPageShell>
        )}
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
