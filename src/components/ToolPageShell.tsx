import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  HelpCircle,
  Info,
  Lock,
  Printer,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import type { ToolItem } from "@/data/tools";
import { ToolIcon } from "./ToolIcon";
import { ToolFaqAccordion, type ToolFaqItem } from "./ToolFaqAccordion";

interface ToolPageShellProps {
  tool: ToolItem;
  categoryTitle?: string;
  relatedTools: ToolItem[];
  children: React.ReactNode;
}

export function ToolPageShell({
  tool,
  categoryTitle,
  relatedTools,
  children,
}: ToolPageShellProps) {
  const comparisonRows = [
    {
      useCase: `${tool.title} (Standard Counter Job)`,
      format: "Browser Instant Render",
      recommendation: "Ideal for daily Cyber Café & CSC customers",
    },
    {
      useCase: "Online Form & Portal Upload",
      format: "Exact Size / KB Compliant",
      recommendation: "Ready for SSC, BPSC, NTA, RTPS & Passport portals",
    },
    {
      useCase: "A4 / 4×6 Print Output",
      format: "300 DPI Print-Ready",
      recommendation: "Calibrated for Epson, Canon & HP printers",
    },
    {
      useCase: "Privacy-Sensitive IDs & PDFs",
      format: "100% Client-Side RAM",
      recommendation: "Zero server upload; files stay on your PC",
    },
  ];

  const techSpecs = [
    { label: "Processing Mode", value: "100% Client-Side RAM", badge: "Zero Upload" },
    { label: "Privacy & Security", value: "No Server Storage", badge: "Private" },
    { label: "Output Quality", value: "Print & Portal Ready", badge: "300 DPI / Exact" },
    { label: "Supported Browsers", value: "Chrome, Edge, Firefox, Safari", badge: "Modern Web" },
    { label: "Device Compatibility", value: "Desktop, Tablet & Mobile", badge: "Responsive" },
    { label: "Usage Limits", value: "Unlimited Free Usage", badge: "No Watermark" },
  ];

  const faqs: ToolFaqItem[] = [
    {
      q: `Is ${tool.title} free to use for Cyber Café & CSC counters?`,
      a: `Yes. ${tool.title} is 100% free with unlimited daily usage and no watermarks or sign-up requirements.`,
    },
    {
      q: "Are customer documents or photos uploaded to any server?",
      a: "No. Every file is processed locally inside your browser's memory so sensitive customer Aadhaar, PAN, and form documents never leave your device.",
    },
    {
      q: `Can I use ${tool.title} on mobile as well as desktop printers?`,
      a: "Yes. The workspace adapts cleanly to mobile, tablet, and desktop screens, and print-ready outputs work directly with Epson, Canon, and HP printers.",
    },
    {
      q: "What should I check before printing the final output?",
      a: "Verify the live preview in the workspace above, and in your browser print dialog keep Scale at 100% (Actual Size) for exact physical dimensions.",
    },
  ];

  const visibleRelated = relatedTools.slice(0, 4);

  return (
    <div className="space-y-12">
      {/* 1. Centered Hero Header */}
      <section className="text-center space-y-3 pt-1 no-print">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Link
            href="/tools"
            className="inline-flex items-center gap-1 px-3 py-1 rounded-[var(--radius-step8)] bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] hover:border-[var(--color-accent)] text-[11px] font-bold text-[var(--color-accent)] transition-colors"
          >
            <ArrowLeft className="w-3 h-3" aria-hidden="true" />
            <span>All Tools</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[11px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{categoryTitle || "Cyber Cafe Utility"}</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-[var(--color-text-primary)] tracking-tight">
          {tool.title}
        </h1>

        <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] max-w-2xl mx-auto leading-relaxed">
          {tool.description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-[11.5px] font-semibold text-[var(--color-text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
            100% In-Browser Private
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Printer className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
            Counter &amp; Print Ready
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
            Instant 2-Second Output
          </span>
        </div>

        <div className="flex justify-end max-w-[1200px] mx-auto pt-1">
          <a
            href="#how-to-use"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[var(--radius-step8)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] active:scale-[0.98] text-[var(--color-on-accent)] text-[11.5px] font-bold shadow-[var(--shadow-2)] transition-all duration-[var(--motion-fast)]"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>How to Use</span>
          </a>
        </div>
      </section>

      {/* 2. Workspace Container Card */}
      <section
        aria-label={`${tool.title} Workspace`}
        className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-lg)] shadow-[var(--shadow-1)] overflow-hidden"
      >
        <div className="bg-[var(--color-surface-subtle)] border-b border-[var(--color-border-default)] px-4 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 no-print">
          <span className="text-[12px] font-bold text-[var(--color-text-primary)]">
            {tool.title} — Interactive Workspace
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--color-accent)]">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            100% Local Browser Processing
          </span>
        </div>

        <div className="p-4 sm:p-6">{children}</div>
      </section>

      {/* 3. About Tool Section */}
      <section className="space-y-5 no-print" aria-labelledby="about-tool-heading">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[11px] font-bold uppercase tracking-wider">
            About This Tool
          </span>
          <h2
            id="about-tool-heading"
            className="text-xl sm:text-2xl font-extrabold text-[var(--color-text-primary)]"
          >
            About {tool.title}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] max-w-xl mx-auto">
            Designed for Indian Cyber Cafés, CSC Centers, and Online Form operators for fast,
            reliable daily counter work.
          </p>
        </div>

        <article className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-lg)] p-6 sm:p-8 shadow-[var(--shadow-1)] space-y-6 text-[13.5px] text-[var(--color-text-secondary)] leading-relaxed">
          <div className="space-y-2">
            <h3 className="text-[15px] font-extrabold text-[var(--color-text-primary)]">
              Why {tool.title} Matters at the Counter
            </h3>
            <p>
              {tool.description} Built to eliminate slow desktop software and risky online upload
              sites, {tool.title} processes everything directly inside your browser so you can serve
              customers in seconds.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-[15px] font-extrabold text-[var(--color-text-primary)]">
              Key Advantages
            </h3>
            <ul className="list-disc list-inside space-y-1.5">
              <li>100% private in-browser execution — customer files never leave your computer</li>
              <li>Zero watermarks, zero registration, and unlimited free daily usage</li>
              <li>Instant live preview before downloading or printing</li>
              <li>Responsive interface for desktop, laptop, tablet, and mobile</li>
            </ul>
          </div>

          {/* 1 Responsive Specification Comparison Table */}
          <div className="space-y-2.5">
            <h3 className="text-[15px] font-extrabold text-[var(--color-text-primary)]">
              Workflow &amp; Output Summary
            </h3>
            <div className="overflow-x-auto border border-[var(--color-border-default)] rounded-[var(--radius-md)]">
              <table className="w-full text-left border-collapse text-[12px] min-w-[520px]">
                <thead className="bg-[var(--color-surface-subtle)] border-b border-[var(--color-border-default)] text-[var(--color-text-primary)]">
                  <tr>
                    <th className="py-3 px-4 font-bold">Use Case</th>
                    <th className="py-3 px-4 font-bold">Processing Standard</th>
                    <th className="py-3 px-4 font-bold">Counter Recommendation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border-default)]">
                  {comparisonRows.map((row) => (
                    <tr key={row.useCase} className="hover:bg-[var(--color-surface-subtle)]">
                      <td className="py-2.5 px-4 font-semibold text-[var(--color-text-primary)]">
                        {row.useCase}
                      </td>
                      <td className="py-2.5 px-4 text-[var(--color-text-secondary)]">
                        {row.format}
                      </td>
                      <td className="py-2.5 px-4 text-[var(--color-accent)] font-medium">
                        {row.recommendation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Highlighted Tip Callout */}
          <div className="bg-[var(--color-surface-strong)] border border-[var(--color-border-accent)] rounded-[var(--radius-md)] p-4 flex items-start gap-3">
            <Info className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[12px] text-[var(--color-text-primary)] font-medium">
              <strong>Counter Tip:</strong> Bookmark this page or open{" "}
              <Link href="/gov-all-site" className="text-[var(--color-accent)] font-bold underline">
                Gov All Site
              </Link>{" "}
              to jump straight to Indian &amp; Bihar government portals after preparing your files.
            </p>
          </div>
        </article>
      </section>

      {/* 4. Step-by-Step Guide (3 Cards) */}
      <section id="how-to-use" className="space-y-5 no-print" aria-labelledby="howto-tool-heading">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[11px] font-bold uppercase tracking-wider">
            Step-by-Step Guide
          </span>
          <h2
            id="howto-tool-heading"
            className="text-xl sm:text-2xl font-extrabold text-[var(--color-text-primary)]"
          >
            How to Use {tool.title}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-text-secondary)]">
            Complete your task in three simple steps right in your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              step: "STEP 1",
              title: "Upload or Enter Details",
              desc: "Select your source file or enter your details in the interactive workspace above.",
            },
            {
              step: "STEP 2",
              title: "Adjust & Preview",
              desc: "Configure layout, quality, or preset options and verify the live preview immediately.",
            },
            {
              step: "STEP 3",
              title: "Download or Print",
              desc: "Export your final file or print directly on A4 / 4×6 sheets with zero watermarks.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-lg)] p-5 shadow-[var(--shadow-1)] space-y-2"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-[var(--radius-step8)] bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[10px] font-bold uppercase tracking-wider">
                {item.step}
              </span>
              <h3 className="text-[14px] font-extrabold text-[var(--color-text-primary)]">
                {item.title}
              </h3>
              <p className="text-[12px] text-[var(--color-text-secondary)] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Technical Specifications (2x3 Grid) */}
      <section className="space-y-5 no-print" aria-labelledby="specs-tool-heading">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[11px] font-bold uppercase tracking-wider">
            Specifications
          </span>
          <h2
            id="specs-tool-heading"
            className="text-xl sm:text-2xl font-extrabold text-[var(--color-text-primary)]"
          >
            Technical Specifications &amp; Standards
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {techSpecs.map((spec) => (
            <div
              key={spec.label}
              className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-md)] p-4 flex items-center justify-between gap-3 shadow-[var(--shadow-3)]"
            >
              <div>
                <div className="text-[11px] font-semibold text-[var(--color-text-muted)]">
                  {spec.label}
                </div>
                <div className="text-[13px] font-extrabold text-[var(--color-text-primary)] mt-0.5">
                  {spec.value}
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[10.5px] font-bold shrink-0">
                {spec.badge}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Frequently Asked Questions (Accordion) */}
      <section className="space-y-5 no-print" aria-labelledby="faq-tool-heading">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[11px] font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            FAQ
          </span>
          <h2
            id="faq-tool-heading"
            className="text-xl sm:text-2xl font-extrabold text-[var(--color-text-primary)]"
          >
            Frequently Asked Questions
          </h2>
        </div>

        <ToolFaqAccordion items={faqs} />
      </section>

      {/* 7. Related Cyber Cafe Tools (4-Card Row) */}
      {visibleRelated.length > 0 && (
        <section className="space-y-5 no-print" aria-labelledby="related-tool-heading">
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[11px] font-bold uppercase tracking-wider">
              More Tools
            </span>
            <h2
              id="related-tool-heading"
              className="text-xl sm:text-2xl font-extrabold text-[var(--color-text-primary)]"
            >
              Related Cyber Cafe Tools
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {visibleRelated.map((rt) => (
              <Link
                key={rt.slug}
                href={`/tools/${rt.slug}`}
                className="group bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-tint)] rounded-[var(--radius-lg)] p-4 text-center shadow-[var(--shadow-1)] transition-all duration-[var(--motion-fast)] flex flex-col items-center gap-2"
              >
                <span
                  className="w-10 h-10 rounded-[var(--radius-sm)] flex items-center justify-center"
                  style={{ backgroundColor: rt.iconBg, color: rt.iconColor }}
                >
                  <ToolIcon name={rt.iconName} className="w-5 h-5" />
                </span>
                <h3 className="text-[13px] font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]">
                  {rt.title}
                </h3>
                <p className="text-[11px] text-[var(--color-text-muted)] line-clamp-2">
                  {rt.description}
                </p>
                <span className="mt-auto text-[11px] font-bold text-[var(--color-accent)] inline-flex items-center gap-1">
                  Open Tool <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
