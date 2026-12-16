import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Cyber Cafe Tools",
  description:
    "7-day money-back satisfaction guarantee, cancellation rules, and refund processing timelines.",
};

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface-subtle)]">
      <Navbar />
      <main className="flex-1 max-w-[960px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
        <header className="text-center space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[var(--color-surface-strong)] border border-[var(--color-border-accent)] text-[var(--color-accent)] text-xs font-bold">
            Customer Protection Guarantee
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--color-text-primary)]">
            Refund Policy
          </h1>
          <p className="text-xs text-[var(--color-text-muted)]">
            Effective Date: November 1, 2026 • 7-Day Satisfaction Guarantee
          </p>
        </header>

        <div className="rounded-[var(--radius-xl)] border border-[var(--color-border-accent)] bg-[var(--color-surface-strong)] p-5">
          <h2 className="text-sm font-bold text-[var(--color-text-primary)]">
            100% Risk-Free 7-Day Money-Back Satisfaction Guarantee
          </h2>
          <p className="text-xs text-[var(--color-text-secondary)] mt-1 leading-relaxed">
            We stand behind the quality and speed of our tools. If you subscribe to any paid plan
            and find that it does not fit your cyber café counter needs, simply contact us within 7
            days for a prompt, hassle-free refund.
          </p>
        </div>

        <article className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-xl)] p-6 sm:p-8 shadow-[var(--shadow-1)] space-y-6 text-sm text-[var(--color-text-secondary)] leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              1. Purpose &amp; Scope
            </h2>
            <p>
              At Cyber Cafe Tools, our mission is to deliver dependable, lightning-fast tools that
              save time and increase counter profitability for cyber café owners, CSC VLEs, and
              document centers. We recognize that shop requirements vary, which is why we maintain
              a fair, transparent refund and cancellation framework.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              2. 7-Day Money-Back Guarantee for Subscriptions
            </h2>
            <p>
              If you purchase a Monthly or Yearly Unlimited counter subscription and are not
              completely satisfied with our platform&apos;s capabilities, you are eligible for a 100%
              full refund under the following conditions:
            </p>
            <ul className="list-disc list-inside space-y-1.5">
              <li>
                The refund request is submitted within 7 calendar days from the initial subscription
                transaction date.
              </li>
              <li>
                The request is for your initial subscription purchase (renewals and subsequent
                billing cycles are covered under standard cancellation terms).
              </li>
              <li>
                Your account has not engaged in prohibited abusive activities (such as mass
                automated scraping or unauthorized multi-shop sharing).
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              3. Cancellation of Recurring Plans
            </h2>
            <p>
              You have full autonomy over your subscription. You may cancel your subscription at any
              time directly from your Account → Subscription dashboard:
            </p>
            <ul className="list-disc list-inside space-y-1.5">
              <li>
                <strong className="text-[var(--color-text-primary)]">
                  Immediate Access Preservation:
                </strong>{" "}
                When you cancel recurring renewal, your account remains fully active with Unlimited
                privileges until the end of your current paid billing period.
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">No Surprise Charges:</strong>{" "}
                Once cancelled, you will never be charged for subsequent billing periods.
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">
                  Self-Service 1-Click Toggle:
                </strong>{" "}
                No need to call or wait for support confirmation to stop upcoming renewals.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              4. Refund Processing Timelines &amp; Methods
            </h2>
            <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border-default)]">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-[var(--color-surface-subtle)] text-[var(--color-text-primary)]">
                  <tr>
                    <th className="p-3 border-b border-[var(--color-border-default)]">Payment Channel</th>
                    <th className="p-3 border-b border-[var(--color-border-default)]">Gateway Provider</th>
                    <th className="p-3 border-b border-[var(--color-border-default)]">Processing Time</th>
                    <th className="p-3 border-b border-[var(--color-border-default)]">Credit Destination</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 border-b border-[var(--color-border-default)] font-medium text-[var(--color-text-primary)]">
                      UPI (Google Pay, PhonePe, Paytm, BHIM)
                    </td>
                    <td className="p-3 border-b border-[var(--color-border-default)]">
                      Razorpay / Cashfree
                    </td>
                    <td className="p-3 border-b border-[var(--color-border-default)]">
                      1 to 3 Business Days
                    </td>
                    <td className="p-3 border-b border-[var(--color-border-default)]">
                      Directly to originating Bank / UPI account
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 border-b border-[var(--color-border-default)] font-medium text-[var(--color-text-primary)]">
                      Debit &amp; Credit Cards
                    </td>
                    <td className="p-3 border-b border-[var(--color-border-default)]">
                      Razorpay / Stripe
                    </td>
                    <td className="p-3 border-b border-[var(--color-border-default)]">
                      5 to 7 Business Days
                    </td>
                    <td className="p-3 border-b border-[var(--color-border-default)]">
                      Bank card billing statement
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-[var(--color-text-primary)]">Net Banking</td>
                    <td className="p-3">Authorized Indian Banks</td>
                    <td className="p-3">3 to 5 Business Days</td>
                    <td className="p-3">Direct account credit</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              5. Non-Refundable Scenarios
            </h2>
            <ul className="list-disc list-inside space-y-1.5">
              <li>Refund requests made after the 7-day initial guarantee window has expired.</li>
              <li>
                Accounts suspended or terminated due to document forgery, fraudulent identity
                creation, or breaches of our Terms of Service.
              </li>
              <li>
                Issues arising from external hardware failure, third-party printer driver
                incompatibility, or local internet outages unrelated to our web software.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">
              6. How to Submit a Refund Request
            </h2>
            <ul className="list-disc list-inside space-y-1.5">
              <li>
                <strong className="text-[var(--color-text-primary)]">Email:</strong>{" "}
                support@mycafetools.com
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">Subject Line:</strong> Refund
                Request - [Your Registered Email / Order ID]
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">Details Needed:</strong>{" "}
                Registered email address, Payment Transaction ID, and a brief description of why
                the platform did not meet your expectations.
              </li>
            </ul>
            <p>
              Our billing team will review and process your request within 24 to 48 hours of
              receipt.
            </p>
          </section>
        </article>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
