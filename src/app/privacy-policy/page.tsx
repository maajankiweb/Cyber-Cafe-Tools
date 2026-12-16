import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";

export const metadata: Metadata = {
  title: "Privacy Policy & Zero-Retention Guarantee | Cyber Cafe Tools",
  description:
    "100% in-browser client-side processing privacy policy and DPDP Act compliance for Cyber Cafe Tools.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface-subtle)]">
      <Navbar />
      <main className="flex-1 max-w-[960px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
        <header className="text-center space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[var(--color-surface-strong)] border border-[var(--color-border-accent)] text-[var(--color-accent)] text-xs font-bold">
            Data Protection &amp; Confidentiality
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--color-text-primary)]">
            Privacy Policy
          </h1>
          <p className="text-xs text-[var(--color-text-muted)]">
            Effective Date: November 1, 2026 • Applies to All Tools &amp; Portal Utilities
          </p>
        </header>

        <div className="rounded-[var(--radius-xl)] border border-[var(--color-border-accent)] bg-[var(--color-surface-strong)] p-5 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-bold text-[var(--color-text-primary)]">
              100% In-Browser Client-Side Processing Guarantee
            </h2>
            <p className="text-xs text-[var(--color-text-secondary)] mt-1 leading-relaxed">
              Cyber Cafe Tools executes image straightening, photo formatting, PVC card cropping,
              and PDF merging locally within your web browser using HTML5 Canvas and WebAssembly.
              Customer identification cards (Aadhaar, PAN, Voter ID), certificates, and photos are
              never uploaded to, inspected by, or stored on our servers.
            </p>
          </div>
        </div>

        <article className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-xl)] p-6 sm:p-8 shadow-[var(--shadow-1)] space-y-6 text-sm text-[var(--color-text-secondary)] leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              1. Introduction &amp; Commitment to Privacy
            </h2>
            <p>
              At Cyber Cafe Tools, we recognize the paramount importance of data confidentiality for
              cyber café owners, Xerox shop operators, Common Service Centers (CSC), Jan Seva
              Kendras, and their walk-in customers across India. Every day, thousands of sensitive
              identification and financial documents pass through cyber café counters. We
              engineered our entire platform from the ground up to respect citizen privacy and
              eliminate digital footprints.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              2. The Architecture: How Your Files Are Processed
            </h2>
            <p>
              Unlike traditional online converter services that upload files to cloud processing
              queues, Cyber Cafe Tools operates on a Zero-Upload Architecture:
            </p>
            <ul className="list-disc list-inside space-y-1.5">
              <li>
                <strong className="text-[var(--color-text-primary)]">Client-Side Execution:</strong>{" "}
                When you open a tool such as the Passport Photo Maker, PVC Auto Crop, or Document
                Scanner, the application logic downloads once to your browser. All computations
                (rotation, cropping, DPI resizing, and sheet assembling) happen in your
                computer&apos;s local memory (RAM).
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">Zero Server Transmission:</strong>{" "}
                The raw image and PDF files you select from your disk never travel over the internet
                to our backend servers.
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">Instant Memory Release:</strong>{" "}
                As soon as you refresh the tab, close the browser window, or click Reset, all
                document data loaded in browser memory is permanently destroyed.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              3. What Information We Collect and Why
            </h2>
            <p>
              Because Cyber Cafe Tools provides optional support contact and local browser features,
              only minimal operational telemetry is handled:
            </p>
            <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border-default)]">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-[var(--color-surface-subtle)] text-[var(--color-text-primary)]">
                  <tr>
                    <th className="p-3 border-b border-[var(--color-border-default)]">Information Type</th>
                    <th className="p-3 border-b border-[var(--color-border-default)]">Collected From</th>
                    <th className="p-3 border-b border-[var(--color-border-default)]">Purpose</th>
                    <th className="p-3 border-b border-[var(--color-border-default)]">Retention Period</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 border-b border-[var(--color-border-default)] font-medium text-[var(--color-text-primary)]">
                      Account Credentials (Name, Email, Mobile)
                    </td>
                    <td className="p-3 border-b border-[var(--color-border-default)]">
                      Registered cyber café owners / Support inquiries
                    </td>
                    <td className="p-3 border-b border-[var(--color-border-default)]">
                      Account management, authentication, support
                    </td>
                    <td className="p-3 border-b border-[var(--color-border-default)]">
                      Until account deletion
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 border-b border-[var(--color-border-default)] font-medium text-[var(--color-text-primary)]">
                      Guest Session Key
                    </td>
                    <td className="p-3 border-b border-[var(--color-border-default)]">
                      Guest / free daily visitors
                    </td>
                    <td className="p-3 border-b border-[var(--color-border-default)]">
                      Session state &amp; local preferences
                    </td>
                    <td className="p-3 border-b border-[var(--color-border-default)]">
                      24 Hours (daily reset)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 border-b border-[var(--color-border-default)] font-medium text-[var(--color-text-primary)]">
                      Tool Telemetry (Tool ID, execution status)
                    </td>
                    <td className="p-3 border-b border-[var(--color-border-default)]">
                      Visitors executing tool runs
                    </td>
                    <td className="p-3 border-b border-[var(--color-border-default)]">
                      System health and error debugging
                    </td>
                    <td className="p-3 border-b border-[var(--color-border-default)]">90 Days</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-[var(--color-text-primary)]">
                      Payment Transactions (Order ID, Amount, Ref)
                    </td>
                    <td className="p-3">Subscribers purchasing plans</td>
                    <td className="p-3">
                      Invoicing, GST compliance, and dispute resolution
                    </td>
                    <td className="p-3">As required by Indian tax laws</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              4. What We Never Collect, Store, or Process
            </h2>
            <ul className="list-disc list-inside space-y-1.5">
              <li>
                Customer identity numbers (12-digit Aadhaar number, PAN number, Voter EPIC, Driving
                License).
              </li>
              <li>Biometric scans, fingerprints, or iris data.</li>
              <li>Full-resolution customer photographs, signatures, or document scans.</li>
              <li>Customer personal addresses, phone numbers, or academic certificates.</li>
              <li>
                Credit/debit card numbers or UPI MPINs (all payments are processed off-site via
                PCI-DSS compliant gateways).
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              5. Cookies &amp; Local Browser Storage
            </h2>
            <p>We use essential cookies and browser LocalStorage strictly for:</p>
            <ul className="list-disc list-inside space-y-1.5">
              <li>Maintaining your authenticated cyber café staff session.</li>
              <li>Storing your preferred UI theme, favorites, and recently visited Gov portals.</li>
              <li>
                Preserving your printer layout defaults (e.g. 4×6 photo sheet vs A4 paper
                selection).
              </li>
            </ul>
            <p>
              We do not use third-party behavioral tracking cookies or sell your browsing history to
              advertising brokers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              6. Compliance with Indian Digital Data Protection (DPDP) Act
            </h2>
            <p>
              Cyber Cafe Tools adheres to the guidelines of the Information Technology Act, 2000, the
              IT Rules 2011, and the Digital Personal Data Protection (DPDP) Act, 2023. As a data
              fiduciary, we ensure:
            </p>
            <ul className="list-disc list-inside space-y-1.5">
              <li>
                <strong className="text-[var(--color-text-primary)]">Data Minimization:</strong> Only
                data strictly necessary for providing billing and authentication services is
                requested.
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">
                  Right to Correction &amp; Erasure:
                </strong>{" "}
                Registered users can export their usage logs or permanently delete their account and
                associated data at any time.
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">Grievance Redressal:</strong>{" "}
                A dedicated nodal officer is available to handle data privacy concerns within 48
                business hours.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              7. Security Measures &amp; Encryption
            </h2>
            <p>
              All administrative and customer account communications are protected using end-to-end
              Transport Layer Security (TLS 1.3 / 256-bit SSL). Passwords are cryptographically
              salted and hashed using Argon2id/Bcrypt. Production databases are hosted behind
              enterprise-grade firewalls with automated daily backups and intrusion detection.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              8. Contact Our Data Protection Desk
            </h2>
            <ul className="list-disc list-inside space-y-1">
              <li>
                <strong className="text-[var(--color-text-primary)]">Email:</strong>{" "}
                support@mycafetools.com
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">Grievance Officer:</strong>{" "}
                Data Privacy Desk, Cyber Cafe Tools
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">Response Window:</strong> Within
                48 hours on working business days
              </li>
            </ul>
          </section>
        </article>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
