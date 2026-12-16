import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";

export const metadata: Metadata = {
  title: "Terms of Service | Cyber Cafe Tools",
  description:
    "Commercial counter licensing and terms of service for Indian Cyber Cafés, CSC centers, and print shops.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface-subtle)]">
      <Navbar />
      <main className="flex-1 max-w-[960px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
        <header className="text-center space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[var(--color-surface-strong)] border border-[var(--color-border-accent)] text-[var(--color-accent)] text-xs font-bold">
            User Agreement &amp; Counter Terms
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--color-text-primary)]">
            Terms of Service
          </h1>
          <p className="text-xs text-[var(--color-text-muted)]">
            Effective Date: November 1, 2026 • Commercial Counter Usage
          </p>
        </header>

        <div className="rounded-[var(--radius-xl)] border border-[var(--color-border-accent)] bg-[var(--color-surface-strong)] p-5">
          <h2 className="text-sm font-bold text-[var(--color-text-primary)]">
            Commercial Counter Licensing for Indian Cyber Cafés &amp; Print Shops
          </h2>
          <p className="text-xs text-[var(--color-text-secondary)] mt-1 leading-relaxed">
            By using Cyber Cafe Tools, you receive a valid commercial license to process customer
            photos, documents, and printouts at your commercial counter, CSC center, or photocopy
            business in compliance with Indian laws.
          </p>
        </div>

        <article className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-xl)] p-6 sm:p-8 shadow-[var(--shadow-1)] space-y-6 text-sm text-[var(--color-text-secondary)] leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              1. Acceptance of Terms
            </h2>
            <p>
              Welcome to Cyber Cafe Tools. By accessing or using our website, tools, APIs, and
              services, you agree to be bound by these Terms of Service. If you are entering into
              this agreement on behalf of a business (such as a cyber café, photocopy shop, CSC
              center, or photography studio), you represent that you have the authority to bind that
              entity to these terms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              2. Permitted Commercial Counter Usage
            </h2>
            <p>
              Cyber Cafe Tools is specifically engineered for commercial document workflow
              acceleration. You are granted a non-exclusive, non-transferable right to:
            </p>
            <ul className="list-disc list-inside space-y-1.5">
              <li>
                Use our formatting engines to create passport photos, stamp size photos, and
                application portrait sheets for your walk-in retail customers.
              </li>
              <li>
                Format and print Aadhaar PVC cards, PAN cards, and voter identity slips for
                authorized document holders.
              </li>
              <li>
                Compress images and convert files (JPG to PDF, PDF to JPG) to assist applicants with
                online government examination and citizen portal submissions.
              </li>
              <li>
                Charge your end customers your customary cyber café printing, scanning, and service
                counter fees.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              3. User Account, Staff Access &amp; Security
            </h2>
            <p>
              When you register an account, you must provide accurate, current, and complete
              information. You are responsible for safeguarding your login credentials and for all
              activities that occur under your account. You may authorize your shop staff or
              counter operators to use your active workspace, provided they do so strictly on shop
              premises in compliance with these terms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              4. Fair Usage &amp; Strict Prohibitions
            </h2>
            <p>
              To protect platform integrity and uphold legal standards, the following activities are
              strictly prohibited and will result in immediate termination of service without refund:
            </p>
            <ul className="list-disc list-inside space-y-1.5">
              <li>
                <strong className="text-[var(--color-text-primary)]">
                  Document Forgery &amp; Fraud:
                </strong>{" "}
                Using our tools to fabricate, alter, or counterfeit government identity documents,
                seals, dates of birth, signatures, marks, or fraudulent exam admission cards.
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">
                  Automated Scraping &amp; Bot Attacks:
                </strong>{" "}
                Circumventing platform controls with automated scripts, headless browsers, scrapers,
                or DDoS attacks.
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">Unauthorized Resale:</strong>{" "}
                Reselling API access, reverse-engineering our client-side software modules, or
                mirroring our web application under a white-label brand without prior written
                authorization.
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">Malicious Content:</strong>{" "}
                Processing images or documents containing malware, viruses, illegal content, or
                intellectual property infringements.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              5. Credit System, Guest Usage &amp; Subscriptions
            </h2>
            <ul className="list-disc list-inside space-y-1.5">
              <li>
                <strong className="text-[var(--color-text-primary)]">Daily Guest Quota:</strong>{" "}
                Client-side utilities run directly in your browser without file uploads.
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">Credit Deductions:</strong> Any
                metered features deduct only upon successful completion; failed runs do not count.
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">Counter Usage:</strong>{" "}
                Operators enjoy fast in-browser counter processing under our Fair Counter Usage
                policy.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              6. Intellectual Property
            </h2>
            <p>
              The Cyber Cafe Tools software, logos, user interface designs, custom CSS styling,
              algorithms, and documentation are the exclusive intellectual property of Cyber Cafe
              Tools and its licensors. All rights not expressly granted herein are reserved.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              7. Disclaimer of Warranties &amp; Printer Calibration
            </h2>
            <p>
              While our tool templates are pre-calibrated to standard physical dimensions (e.g.,
              35×45mm passport size, 85.6×54mm CR-80 PVC cards) and standard inkjet margins (Epson,
              Canon, HP), final output quality depends on your physical printer settings, ink
              levels, paper quality, and printer driver scale settings. Users are advised to perform
              a test print and ensure printer scaling is set to &ldquo;100% / Actual Size&rdquo;
              (not &ldquo;Fit to Page&rdquo;).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              8. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by applicable Indian law, Cyber Cafe Tools shall not be
              liable for any indirect, incidental, special, consequential, or punitive damages,
              including loss of business, lost profits, or customer disputes arising out of your use
              of or inability to use our tools.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              9. Governing Law &amp; Jurisdiction
            </h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the
              Republic of India. Any disputes arising out of or relating to these terms shall be
              subject to the exclusive jurisdiction of the competent courts in India.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">10. Contact Us</h2>
            <p>
              If you have any questions about these Terms of Service, please reach out via our
              Customer Support Desk or email support@mycafetools.com.
            </p>
          </section>
        </article>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
