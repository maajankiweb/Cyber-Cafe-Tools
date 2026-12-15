import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck, HelpCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { ALL_TOOLS, TOOL_CATEGORIES, getToolBySlug } from "@/data/tools";
import { ToolIcon } from "@/components/ToolIcon";
import { PassportPhotoWorkspace } from "@/components/workspaces/PassportPhotoWorkspace";
import { PvcIdCardWorkspace } from "@/components/workspaces/PvcIdCardWorkspace";
import { ImageToolsWorkspace } from "@/components/workspaces/ImageToolsWorkspace";
import { PdfToolsWorkspace } from "@/components/workspaces/PdfToolsWorkspace";
import { PaymentQrWorkspace } from "@/components/workspaces/PaymentQrWorkspace";
import { BiodataResumeWorkspace } from "@/components/workspaces/BiodataResumeWorkspace";
import { ExamPresetWorkspace } from "@/components/workspaces/ExamPresetWorkspace";
import { MultiIdSheetWorkspace } from "@/components/workspaces/MultiIdSheetWorkspace";
import { PdfAdvancedWorkspace } from "@/components/workspaces/PdfAdvancedWorkspace";
import { CafeBusinessWorkspace } from "@/components/workspaces/CafeBusinessWorkspace";
import { PdfExtendedWorkspace, type PdfExtendedMode } from "@/components/workspaces/PdfExtendedWorkspace";
import { ImageExtendedWorkspace, type ImageExtendedMode } from "@/components/workspaces/ImageExtendedWorkspace";
import { DocumentExtendedWorkspace, type DocumentExtendedMode } from "@/components/workspaces/DocumentExtendedWorkspace";
import { CalculatorsWorkspace, type CalculatorMode } from "@/components/workspaces/CalculatorsWorkspace";
import { TypingToolsWorkspace, type TypingToolMode } from "@/components/workspaces/TypingToolsWorkspace";
import { QrBarcodeWorkspace, type QrBarcodeMode } from "@/components/workspaces/QrBarcodeWorkspace";
import { DesignStudioWorkspace, type DesignStudioMode } from "@/components/workspaces/DesignStudioWorkspace";
import { DevWebToolsWorkspace, type DevWebToolMode } from "@/components/workspaces/DevWebToolsWorkspace";
import { CafeOpsTimeUtilityWorkspace, type CafeOpsTimeUtilityMode } from "@/components/workspaces/CafeOpsTimeUtilityWorkspace";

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
    <div className="min-h-screen flex flex-col bg-[#FAFBFD]">
      <Navbar />
      <main className="flex-1 max-w-[1250px] w-full mx-auto px-4 sm:px-6 py-8 space-y-10">
        <div>
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 no-print">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Link
                  href="/tools"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  All Tools
                </Link>
                {category && (
                  <span className="text-xs text-[#64748B]">• {category.title}</span>
                )}
              </div>
              <h1 className="text-2xl font-extrabold text-[#0F172A]">{tool.title}</h1>
              <p className="text-xs sm:text-sm text-[#64748B] mt-1">{tool.description}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] text-xs font-semibold self-start">
              <ShieldCheck className="w-4 h-4" />
              100% Local Browser Processing
            </span>
          </div>

          {tool.interactiveType === "passport-photo" && (
            <PassportPhotoWorkspace title={tool.title} />
          )}
          {tool.interactiveType === "pvc-id-card" && <PvcIdCardWorkspace title={tool.title} />}
          {(tool.interactiveType === "image-compressor" ||
            tool.interactiveType === "image-resizer" ||
            tool.interactiveType === "signature-cleaner") && (
            <ImageToolsWorkspace mode={tool.interactiveType} title={tool.title} />
          )}
          {(tool.interactiveType === "jpg-to-pdf" || tool.interactiveType === "merge-pdf") && (
            <PdfToolsWorkspace mode={tool.interactiveType} title={tool.title} />
          )}
          {tool.interactiveType === "payment-qr" && <PaymentQrWorkspace />}
          {tool.interactiveType === "biodata-resume" && (
            <BiodataResumeWorkspace title={tool.title} />
          )}
          {tool.interactiveType === "exam-preset" && <ExamPresetWorkspace title={tool.title} />}
          {tool.interactiveType === "multi-id-sheet" && (
            <MultiIdSheetWorkspace title={tool.title} />
          )}
          {(tool.interactiveType === "pdf-compress" ||
            tool.interactiveType === "pdf-split-rotate" ||
            tool.interactiveType === "pdf-unlock" ||
            tool.interactiveType === "pdf-watermark") && (
            <PdfAdvancedWorkspace mode={tool.interactiveType} title={tool.title} />
          )}
          {(tool.interactiveType === "cash-receipt" ||
            tool.interactiveType === "age-calculator" ||
            tool.interactiveType === "hindi-converter" ||
            tool.interactiveType === "rate-card") && (
            <CafeBusinessWorkspace mode={tool.interactiveType} title={tool.title} />
          )}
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
          {tool.interactiveType === "generic" && (
            <ImageToolsWorkspace mode="image-compressor" title={tool.title} />
          )}
        </div>

        {/* Instructions & FAQs */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 no-print">
          <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 space-y-3">
            <h2 className="text-sm font-extrabold text-[#0F172A] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#059669]" />
              How to Use {tool.title}
            </h2>
            <ol className="list-decimal list-inside space-y-1.5 text-xs text-[#475569] leading-relaxed">
              <li>Upload your file or enter your details in the workspace above.</li>
              <li>Adjust any optional settings, layout, or quality options as needed.</li>
              <li>Preview the result live in your browser to verify accuracy.</li>
              <li>Click Download or Print A4 to save your final output immediately.</li>
            </ol>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 space-y-3">
            <h2 className="text-sm font-extrabold text-[#0F172A] flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#059669]" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-2.5 text-xs text-[#475569]">
              <div>
                <strong className="text-[#0F172A]">Is {tool.title} free to use?</strong>
                <p>Yes, all tools on Cyber Cafe Tools are 100% free with no hidden limits or watermarks.</p>
              </div>
              <div>
                <strong className="text-[#0F172A]">Are my files uploaded to a server?</strong>
                <p>No. Processing happens locally inside your browser so your customer documents stay private.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <section className="space-y-4 no-print">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#0F172A]">Related Tools</h2>
              <Link href="/tools" className="text-xs font-bold text-[#059669] hover:underline inline-flex items-center gap-1">
                Browse All Tools <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {relatedTools.map((rt) => (
                <Link
                  key={rt.slug}
                  href={`/tools/${rt.slug}`}
                  className="bg-white border border-[#E2E8F0] hover:border-[#10B981] rounded-[14px] p-4 flex items-center gap-3 transition-all hover:shadow-sm"
                >
                  <span
                    className="w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0"
                    style={{ backgroundColor: rt.iconBg }}
                  >
                    <ToolIcon name={rt.iconName} className="w-5 h-5" style={{ color: rt.iconColor }} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0F172A] truncate">{rt.title}</div>
                    <div className="text-[11px] text-[#64748B] line-clamp-1">{rt.description}</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
