import type { Metadata } from "next";
import { Store } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";

export const metadata: Metadata = {
  title: "About Us | Cyber Cafe Tools",
  description:
    "Empowering 20,000+ cyber café owners, Xerox shop operators, and citizen service centers across India with instant print automation tools.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface-subtle)]">
      <Navbar />
      <main className="flex-1 max-w-[960px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        <header className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[var(--color-surface-strong)] border border-[var(--color-border-accent)] text-[var(--color-accent)] text-xs font-bold">
            About Our Platform
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--color-text-primary)]">
            About Us
          </h1>
          <p className="text-sm text-[var(--color-text-secondary)] max-w-2xl mx-auto leading-relaxed">
            Empowering 20,000+ cyber café owners, Xerox shop operators, and citizen service centers
            across India with instant print automation tools.
          </p>
        </header>

        <div className="rounded-[var(--radius-xl)] border border-[var(--color-border-accent)] bg-[var(--color-surface-strong)] p-5 flex items-start gap-3">
          <Store className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-bold text-[var(--color-text-primary)]">
              The Dedicated Workstation for Bharat&apos;s Cyber Cafés &amp; Print Desks
            </h2>
            <p className="text-xs text-[var(--color-text-secondary)] mt-1 leading-relaxed">
              Built specifically for the everyday reality of Indian cyber café operators, Xerox
              centers, and CSC Jan Seva Kendras. We replace slow, complicated desktop software with
              instant 15-second browser automation.
            </p>
          </div>
        </div>

        <article className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-xl)] p-6 sm:p-8 shadow-[var(--shadow-1)] space-y-6 text-sm text-[var(--color-text-secondary)] leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">1. Who We Are</h2>
            <p>
              Cyber Cafe Tools is India&apos;s leading cloud-powered utility suite designed exclusively
              for the retail document processing ecosystem. Across more than 300,000 cyber cafés,
              Common Service Centers (CSC), photo studios, and photocopy shops, operators spend
              countless hours wrestling with heavy desktop editors (like Photoshop and CorelDraw)
              just to perform repetitive tasks — such as arranging passport photos on 4×6 sheets,
              straightening tilted mobile scans, or extracting front and back sides of an Aadhaar
              card onto a single page.
            </p>
            <p>
              We created Cyber Cafe Tools to eliminate that complexity. With our zero-install,
              browser-based suite, any cyber café owner or apprentice staff member can generate
              professional, print-ready documents in less than 15 seconds — serving customers
              faster, reducing queues, and maximizing daily counter earnings.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              2. The Problem We Solve at the Counter
            </h2>
            <p>
              In a busy cyber café, speed is everything. When 5 customers are waiting in line for
              online form submissions, exam printouts, and passport photos:
            </p>
            <ul className="list-disc list-inside space-y-1.5">
              <li>Opening heavy desktop graphics software takes 1 to 2 minutes just to load.</li>
              <li>
                Manual cropping, DPI resolution adjustment, and page margin calculations waste
                precious operator time.
              </li>
              <li>
                Crooked mobile camera photos sent over WhatsApp require frustrating manual
                perspective distortion corrections.
              </li>
              <li>
                Inkjet printer margins on standard photo paper (4×6 and A4) often clip image
                borders, wasting expensive photo paper.
              </li>
            </ul>
            <p>
              Cyber Cafe Tools solves all of these challenges with smart, single-click presets
              pre-calibrated to the exact paper specifications of Epson, Canon, HP, and Brother
              counter printers.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              3. Our Core Pillars
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                <strong className="text-[var(--color-text-primary)]">100% In-Browser Privacy:</strong>{" "}
                Customer identity documents never leave your computer. All processing happens in
                local browser memory without storing files on cloud servers.
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">Millimeter Precision:</strong>{" "}
                Every layout is calibrated to physical standards — from 35×45mm and 2×2 inch photo
                sizes to 85.60×53.98mm CR-80 card specifications.
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">Paper &amp; Ink Conservation:</strong>{" "}
                Smart layouts position prints to save paper and minimize ink waste, allowing cyber
                cafés to reuse remaining page space for future prints.
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">Zero Learning Curve:</strong>{" "}
                Clean, intuitive controls allow even newly hired counter staff to format documents
                with zero graphic design experience.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              4. Platform Roadmap &amp; Continuous Innovation
            </h2>
            <p>
              We continuously expand our tool collection based on direct feedback from cyber café
              operators across tier 1, tier 2, and rural Indian markets. From integrated official
              citizen portal shortcuts (UIDAI, NSDL, Parivahan, PM-JAY, and Bihar RTPS/Bhumi) to
              modern document straighteners, Cyber Cafe Tools is committed to being the
              indispensable digital workbench for document centers nationwide.
            </p>
          </section>
        </article>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
