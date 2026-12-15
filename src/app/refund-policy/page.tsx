import Link from "next/link";
import { CheckCircle2, HelpCircle, ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD]">
      <Navbar />
      <main className="flex-1 max-w-[1050px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        <div className="hero-emerald-gradient rounded-[22px] px-5 sm:px-8 py-9 sm:py-11 text-center text-white shadow-md">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-[11.5px] font-semibold mb-3">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#A2F1E6]" aria-hidden="true" />
            <span>100% Free Forever Platform</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Refund &amp; Free Service Policy
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-white/95 max-w-2xl mx-auto leading-relaxed">
            Cyber Cafe Tools does not charge fees, subscriptions, or credits for any online tool on
            this website.
          </p>
        </div>

        <article className="bg-white border border-[#E2E8F0] rounded-[16px] p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-[#334155] leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-extrabold text-[#0F172A]">1. Zero Payments Collected</h2>
            <p>
              All 140+ PDF, Image, Document, Calculator, Typing, QR, and Cafe Management utilities
              on this website are completely free to use. We do not sell subscriptions, paid plans,
              or credits, and we never collect payment card or UPI details on this platform.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-extrabold text-[#0F172A]">2. External Government Portal Fees</h2>
            <p>
              If you click an external link to an official government portal (such as UIDAI, NSDL
              PAN, Passport Seva, or Parivahan) and make a statutory fee payment on that external
              website, any refund or chargeback request must be directed to that respective
              government portal or payment gateway.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-extrabold text-[#0F172A] flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#059669]" />
              3. Need Assistance?
            </h2>
            <p>
              If you have any questions or encountered an issue with a tool, please contact us via
              our{" "}
              <Link href="/contact" className="text-[#059669] font-semibold hover:underline">
                Customer Support Desk
              </Link>
              .
            </p>
          </section>

          <div className="pt-2 border-t border-[#F1F5F9] flex items-center justify-between text-xs text-[#64748B]">
            <span>Last Updated: December 2026</span>
            <Link href="/" className="inline-flex items-center gap-1 font-bold text-[#059669] hover:underline">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </Link>
          </div>
        </article>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
