import Link from "next/link";
import { FileCheck2, Scale, AlertTriangle, ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD]">
      <Navbar />
      <main className="flex-1 max-w-[1050px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        <div className="hero-emerald-gradient rounded-[22px] px-5 sm:px-8 py-9 sm:py-11 text-center text-white shadow-md">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-[11.5px] font-semibold mb-3">
            <Scale className="w-3.5 h-3.5 text-[#A2F1E6]" aria-hidden="true" />
            <span>Legal &amp; Usage Guidelines</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Terms of Service
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-white/95 max-w-2xl mx-auto leading-relaxed">
            Simple, transparent terms for using Cyber Cafe Tools across personal devices, cyber
            cafés, print shops, and Jan Seva Kendras.
          </p>
        </div>

        <article className="bg-white border border-[#E2E8F0] rounded-[16px] p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-[#334155] leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-extrabold text-[#0F172A] flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-[#059669]" />
              1. Free Public Access &amp; Authorized Use
            </h2>
            <p>
              All 140+ utility tools on Cyber Cafe Tools are provided free of charge for lawful
              personal, educational, and commercial cyber café counter use. When using PDF unlock,
              crop, or editing tools, you confirm that you own or have authorization from the
              document owner to process those files.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-extrabold text-[#0F172A] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#D97706]" />
              2. Government Portal Disclaimer
            </h2>
            <p>
              Cyber Cafe Tools is an independent utility portal and is <strong>not affiliated with
              any government agency</strong> (such as UIDAI, NSDL, ECI, Parivahan, or Bihar RTPS).
              Portal shortcut cards are provided strictly for convenience and link directly to
              official external websites.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-extrabold text-[#0F172A]">3. Accuracy &amp; Verification</h2>
            <p>
              While our photo presets, calculators, and PDF tools are calibrated to standard
              specifications (such as 35×45mm passport photos, CR80 PVC cards, and standard GST/EMI
              formulas), users should always verify final outputs before submitting official exam
              forms or financial filings.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-extrabold text-[#0F172A]">4. Limitation of Liability</h2>
            <p>
              Tools are provided &ldquo;as is&rdquo; without warranties of any kind. Because all
              processing occurs locally in your browser, you are responsible for maintaining backups
              of your original documents.
            </p>
          </section>

          <div className="pt-2 border-t border-[#F1F5F9] flex items-center justify-between text-xs text-[#64748B]">
            <span>Last Updated: December 2026</span>
            <Link href="/tools" className="inline-flex items-center gap-1 font-bold text-[#059669] hover:underline">
              <ArrowLeft className="w-3.5 h-3.5" /> Browse All Tools
            </Link>
          </div>
        </article>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
