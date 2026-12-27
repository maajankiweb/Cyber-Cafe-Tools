import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  HelpCircle,
  Info,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { getToolBySlug, type ToolItem } from "@/data/tools";
import { TOOL_PAGE_CUSTOM_CONTENT } from "@/data/toolPageContent";
import { ToolIcon } from "./ToolIcon";
import { ToolFaqAccordion, type ToolFaqItem } from "./ToolFaqAccordion";
import { ToolVisitTracker } from "./ToolVisitTracker";
import { AdSlot } from "./AdSlot";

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
  const custom = TOOL_PAGE_CUSTOM_CONTENT[tool.slug];

  const badgeLabel = custom?.badgeLabel ?? (categoryTitle || "Cyber Cafe Utility");
  const h1Title = custom?.h1 ?? tool.title;
  const subtitle = custom?.subtitle ?? tool.description;
  const trustPills = custom?.trustPills ?? [
    "100% In-Browser Private",
    "Counter & Print Ready",
    "Instant 2-Second Output",
  ];

  const aboutTitle = custom?.aboutTitle ?? `About ${tool.title}`;
  const aboutSubtitle =
    custom?.aboutSubtitle ??
    "Designed for Indian Cyber Cafés, CSC Centers, and Online Form operators for fast, reliable daily counter work.";
  const aboutIntroHeading =
    custom?.aboutIntroHeading ?? `Why ${tool.title} Matters at the Counter`;
  const aboutIntroBody =
    custom?.aboutIntroBody ??
    `${tool.description} Built to eliminate slow desktop software and risky online upload sites, ${tool.title} processes everything directly inside your browser so you can serve customers in seconds.`;
  const advantagesHeading = custom?.advantagesHeading ?? "Key Advantages";
  const advantages = custom?.advantages ?? [
    "100% private in-browser execution — customer files never leave your computer",
    "Zero watermarks, zero registration, and unlimited free daily usage",
    "Instant live preview before downloading or printing",
    "Responsive interface for desktop, laptop, tablet, and mobile",
  ];

  const tableHeading = custom?.tableHeading ?? "Workflow & Output Summary";
  const tableHeaders = custom?.tableHeaders ?? [
    "Use Case",
    "Processing Standard",
    "Counter Recommendation",
  ];
  const tableRows = custom?.tableRows ?? [
    {
      col1: `${tool.title} (Standard Counter Job)`,
      col2: "Browser Instant Render",
      col3: "Ideal for daily Cyber Café & CSC customers",
    },
    {
      col1: "Online Form & Portal Upload",
      col2: "Exact Size / KB Compliant",
      col3: "Ready for SSC, BPSC, NTA, RTPS & Passport portals",
    },
    {
      col1: "A4 / 4×6 Print Output",
      col2: "300 DPI Print-Ready",
      col3: "Calibrated for Epson, Canon & HP printers",
    },
    {
      col1: "Privacy-Sensitive IDs & PDFs",
      col2: "100% Client-Side RAM",
      col3: "Zero server upload; files stay on your PC",
    },
  ];

  const howToTitle = custom?.howToTitle ?? `How to Use ${tool.title}`;
  const howToSubtitle =
    custom?.howToSubtitle ?? "Complete your task in three simple steps right in your browser.";
  const steps = custom?.steps ?? [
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
  ];

  const techSpecs = custom?.specs ?? [
    { label: "Processing Mode", value: "100% Client-Side RAM", badge: "Zero Upload" },
    { label: "Privacy & Security", value: "No Server Storage", badge: "Private" },
    { label: "Output Quality", value: "Print & Portal Ready", badge: "300 DPI / Exact" },
    { label: "Supported Browsers", value: "Chrome, Edge, Firefox, Safari", badge: "Modern Web" },
    { label: "Device Compatibility", value: "Desktop, Tablet & Mobile", badge: "Responsive" },
    { label: "Usage Limits", value: "Unlimited Free Usage", badge: "No Watermark" },
  ];

  const faqs: ToolFaqItem[] = custom?.faqs ?? [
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

  const resolvedRelated = custom?.relatedSlugs
    ? custom.relatedSlugs
        .map((slug) => getToolBySlug(slug))
        .filter((item): item is ToolItem => Boolean(item))
    : relatedTools.slice(0, 4);

  const isFlushWorkspace = Boolean(custom);

  return (
    <div className="space-y-12">
      {/* 1. Centered Hero Header (Matching Screenshot) */}
      <section className="text-center space-y-3 pt-2 no-print">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)] text-[10.5px] font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-bright)]" />
            <span>{badgeLabel}</span>
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-[var(--radius-step8)] bg-[var(--color-surface-muted)] text-[var(--color-text-primary)] border border-[var(--color-border-default)] text-[10.5px] font-bold shadow-[var(--shadow-3)]">
            <Zap className="w-3 h-3 text-[var(--color-accent)]" aria-hidden="true" />
            <span>100% Free</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-[var(--color-text-primary)] tracking-tight">
          {h1Title}
        </h1>

        <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>

        <div className="pt-1 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 px-4 py-1.5 rounded-[var(--radius-step8)] bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] shadow-[var(--shadow-3)] text-[11px] font-semibold text-[var(--color-text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              {trustPills[0]}
            </span>
            <span className="text-[var(--color-border-strong)]" aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              {trustPills[1]}
            </span>
            <span className="text-[var(--color-border-strong)]" aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              {trustPills[2]}
            </span>
          </div>
        </div>

        <div className="flex justify-end items-center gap-2 max-w-[1250px] mx-auto pt-1">
          <ToolVisitTracker slug={tool.slug} />
          <a
            href="#how-to-use"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-[var(--radius-step8)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] active:scale-[0.98] text-[var(--color-on-accent)] text-[11.5px] font-bold shadow-[var(--shadow-2)] transition-all duration-[var(--motion-fast)]"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>How to Use</span>
          </a>
        </div>
      </section>

      {/* 2. Workspace Container Card */}
      <section
        aria-label={`${h1Title} Workspace`}
        className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-lg)] shadow-[var(--shadow-1)] overflow-hidden"
      >
        <div className="bg-[var(--color-surface-subtle)] border-b border-[var(--color-border-default)] px-4 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 no-print">
          {custom?.workspaceTabs ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {custom.workspaceTabs.map((tab, i) => (
                <span
                  key={tab}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[var(--radius-step8)] text-[11px] font-bold ${
                    i === 0
                      ? "bg-[var(--color-surface-strong)] text-[var(--color-accent)] border border-[var(--color-border-accent)]"
                      : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border border-[var(--color-border-default)]"
                  }`}
                >
                  {i === 0 && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-bright)]" />
                  )}
                  {tab}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-[12px] font-bold text-[var(--color-text-primary)]">
              {h1Title} — Interactive Workspace
            </span>
          )}

          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--color-accent)]">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            100% Local Browser Processing
          </span>
        </div>

        <div className={isFlushWorkspace ? "" : "p-4 sm:p-6"}>{children}</div>
      </section>

      <AdSlot slotId={`tool-${tool.slug}`} label="Sponsored / Shop Supplies" />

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
            {aboutTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] max-w-xl mx-auto">
            {aboutSubtitle}
          </p>
        </div>

        <article className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-lg)] p-6 sm:p-8 shadow-[var(--shadow-1)] space-y-6 text-[13.5px] text-[var(--color-text-secondary)] leading-relaxed">
          {custom?.aboutSections ? (
            <>
              {custom.aboutSections.map((sec) => (
                <div key={sec.heading} className="space-y-3">
                  <h3 className="text-[15px] font-extrabold text-[var(--color-text-primary)]">
                    {sec.heading}
                  </h3>
                  {sec.subBlocks.map((sub) => (
                    <div key={sub.subHeading} className="space-y-1.5">
                      <h4 className="text-[13.5px] font-bold text-[var(--color-text-primary)]">
                        {sub.subHeading}
                      </h4>
                      {sub.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  ))}
                  {sec.bullets && (
                    <ul className="list-disc list-inside space-y-1.5">
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {sec.includeTableAfter && (
                    <div className="overflow-x-auto border border-[var(--color-border-default)] rounded-[var(--radius-md)] pt-0">
                      <table className="w-full text-left border-collapse text-[12px] min-w-[520px]">
                        <thead className="bg-[var(--color-surface-subtle)] border-b border-[var(--color-border-default)] text-[var(--color-text-primary)]">
                          <tr>
                            <th className="py-3 px-4 font-bold">{tableHeaders[0]}</th>
                            <th className="py-3 px-4 font-bold">{tableHeaders[1]}</th>
                            <th className="py-3 px-4 font-bold">{tableHeaders[2]}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--color-border-default)]">
                          {tableRows.map((row) => (
                            <tr key={row.col1} className="hover:bg-[var(--color-surface-subtle)]">
                              <td className="py-2.5 px-4 font-semibold text-[var(--color-text-primary)]">
                                {row.col1}
                              </td>
                              <td className="py-2.5 px-4 text-[var(--color-text-secondary)]">
                                {row.col2}
                              </td>
                              <td className="py-2.5 px-4 text-[var(--color-accent)] font-medium">
                                {row.col3}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {sec.highlightNote && (
                    <div className="bg-[var(--color-surface-strong)] border border-[var(--color-border-accent)] rounded-[var(--radius-md)] p-4 flex items-start gap-3">
                      <Info
                        className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <p className="text-[12px] text-[var(--color-text-primary)] font-medium">
                        {sec.highlightNote}
                      </p>
                    </div>
                  )}
                </div>
              ))}

              {custom.focusTags && custom.focusTags.length > 0 && (
                <div className="pt-4 border-t border-dashed border-[var(--color-border-default)] space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                    FOCUS USE CASES &amp; WORKFLOWS:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {custom.focusTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-[var(--radius-step8)] bg-[var(--color-surface-subtle)] border border-[var(--color-border-default)] text-[11px] font-semibold text-[var(--color-text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="space-y-2.5">
                <h3 className="text-[15px] font-extrabold text-[var(--color-text-primary)]">
                  {aboutIntroHeading}
                </h3>
                <p>{aboutIntroBody}</p>
                <p>
                  Built specifically for Indian Cyber Cafés, Common Service Centers (CSC / Jan
                  Seva Kendras), photocopy desks, and DTP studios, <strong>{h1Title}</strong>{" "}
                  eliminates slow desktop software startup times and manual dimension math so
                  operators can serve walk-in customers in seconds.
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-[15px] font-extrabold text-[var(--color-text-primary)]">
                  {advantagesHeading}
                </h3>
                <ul className="list-disc list-inside space-y-1.5">
                  {advantages.map((adv) => (
                    <li key={adv}>{adv}</li>
                  ))}
                </ul>
              </div>

              {/* 1 Responsive Specification Comparison Table */}
              <div className="space-y-2.5">
                <h3 className="text-[15px] font-extrabold text-[var(--color-text-primary)]">
                  {tableHeading}
                </h3>
                <div className="overflow-x-auto border border-[var(--color-border-default)] rounded-[var(--radius-md)]">
                  <table className="w-full text-left border-collapse text-[12px] min-w-[520px]">
                    <thead className="bg-[var(--color-surface-subtle)] border-b border-[var(--color-border-default)] text-[var(--color-text-primary)]">
                      <tr>
                        <th className="py-3 px-4 font-bold">{tableHeaders[0]}</th>
                        <th className="py-3 px-4 font-bold">{tableHeaders[1]}</th>
                        <th className="py-3 px-4 font-bold">{tableHeaders[2]}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-border-default)]">
                      {tableRows.map((row) => (
                        <tr key={row.col1} className="hover:bg-[var(--color-surface-subtle)]">
                          <td className="py-2.5 px-4 font-semibold text-[var(--color-text-primary)]">
                            {row.col1}
                          </td>
                          <td className="py-2.5 px-4 text-[var(--color-text-secondary)]">
                            {row.col2}
                          </td>
                          <td className="py-2.5 px-4 text-[var(--color-accent)] font-medium">
                            {row.col3}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-[15px] font-extrabold text-[var(--color-text-primary)]">
                  100% Client-Side Privacy &amp; Zero Server Storage Architecture
                </h3>
                <h4 className="text-[13.5px] font-bold text-[var(--color-text-primary)]">
                  Local Browser RAM Processing (HTML5 Canvas &amp; WebAssembly)
                </h4>
                <p>
                  Unlike cloud-based converters that upload customer files to remote servers,{" "}
                  <strong>{h1Title}</strong> executes every operation locally inside your
                  browser&apos;s memory. Sensitive documents such as Aadhaar cards, PAN cards,
                  passports, certificates, and customer portraits never leave your computer.
                </p>
                <h4 className="text-[13.5px] font-bold text-[var(--color-text-primary)]">
                  Instant Memory Cleanup &amp; DPDP Compliance
                </h4>
                <p>
                  Once you export your print sheet or close the browser tab, all temporary image
                  buffers are automatically released. This zero-retention workflow aligns with
                  modern Indian data privacy expectations for CSC and cyber café counters.
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-[15px] font-extrabold text-[var(--color-text-primary)]">
                  Printer Calibration, Paper Conservation &amp; Troubleshooting
                </h3>
                <p>
                  All print layouts produced by {h1Title} are calibrated for Epson EcoTank (L3110,
                  L3210, L805), Canon Pixma G-series, HP InkTank, and Brother laser printers. For
                  exact millimeter accuracy, always set your print dialog scale to{" "}
                  <strong>100% / Actual Size</strong> rather than &ldquo;Fit to Page&rdquo;.
                </p>
              </div>

              {/* Highlighted Tip Callout */}
              <div className="bg-[var(--color-surface-strong)] border border-[var(--color-border-accent)] rounded-[var(--radius-md)] p-4 flex items-start gap-3">
                <Info className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-[12px] text-[var(--color-text-primary)] font-medium">
                  {custom?.tipText ? (
                    <>
                      <strong>Pro Tip:</strong> {custom.tipText}
                    </>
                  ) : (
                    <>
                      <strong>Counter Tip:</strong> Bookmark this page or open{" "}
                      <Link
                        href="/gov-all-site"
                        className="text-[var(--color-accent)] font-bold underline"
                      >
                        Gov All Site
                      </Link>{" "}
                      to jump straight to Indian &amp; Bihar government portals after preparing your
                      files.
                    </>
                  )}
                </p>
              </div>
            </>
          )}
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
            {howToTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-text-secondary)]">
            {howToSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((item) => (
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

        {custom?.howToProTip && (
          <div className="bg-[var(--color-surface-strong)] border border-[var(--color-border-accent)] rounded-[var(--radius-md)] p-4 flex items-start gap-3">
            <Info className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[12px] text-[var(--color-text-primary)] font-medium">
              <strong>Workflow Tip:</strong> {custom.howToProTip}
            </p>
          </div>
        )}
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
      {resolvedRelated.length > 0 && (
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
            {resolvedRelated.map((rt) => (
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
