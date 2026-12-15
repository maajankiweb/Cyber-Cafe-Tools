import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe,
  Printer,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";

export const metadata: Metadata = {
  title: "About Us — Cyber Cafe Tools & Gov All Site",
  description:
    "Learn how Cyber Cafe Tools helps Indian Cyber Cafés, CSC Centers, and Online Form operators print calibrated ID cards, passport photos, PDFs, and access 140+ government portals.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD]">
      <Navbar />
      <main className="flex-1 max-w-[1150px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-10">
        {/* Hero */}
        <section className="hero-emerald-gradient rounded-[22px] px-5 sm:px-8 py-9 sm:py-12 text-center text-white shadow-md">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-[11.5px] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#A2F1E6]" aria-hidden="true" />
            <span>About Cyber Cafe Tools</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Built for Indian Cyber Cafés, CSC Centers &amp; Online Form Desks
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-white/95 max-w-2xl mx-auto leading-relaxed">
            Cyber Cafe Tools brings together 140+ fast, browser-based print &amp; PDF utilities
            and a master directory of 140+ Indian &amp; Bihar Government portals — helping counter
            operators serve customers in seconds without heavy desktop software.
          </p>
        </section>

        {/* 3 Core Pillars */}
        <section aria-label="Core principles" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white border border-[#E2E8F0] hover:border-[#10B981] rounded-[14px] p-6 shadow-xs transition-all">
            <span className="w-10 h-10 rounded-[10px] bg-[#ECFDF5] text-[#059669] flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 className="text-sm font-bold text-[#0F172A]">100% Client-Side Privacy</h2>
            <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
              Every customer photo, Aadhaar/PAN scan, and PDF is processed in local browser RAM and
              is never uploaded to or stored on any external server.
            </p>
          </div>

          <div className="bg-white border border-[#E2E8F0] hover:border-[#10B981] rounded-[14px] p-6 shadow-xs transition-all">
            <span className="w-10 h-10 rounded-[10px] bg-[#ECFDF5] text-[#059669] flex items-center justify-center mb-3">
              <Printer className="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 className="text-sm font-bold text-[#0F172A]">Calibrated Print Presets</h2>
            <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
              Exact 4×6 inch, A4, and CR80 (85.6 × 54 mm) dimensions at 300 DPI calibrated for
              Epson EcoTank, Canon Pixma, and HP Ink Tank printers.
            </p>
          </div>

          <div className="bg-white border border-[#E2E8F0] hover:border-[#10B981] rounded-[14px] p-6 shadow-xs transition-all">
            <span className="w-10 h-10 rounded-[10px] bg-[#ECFDF5] text-[#059669] flex items-center justify-center mb-3">
              <Zap className="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 className="text-sm font-bold text-[#0F172A]">2-Second Counter Workflow</h2>
            <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
              Zero logins, zero watermarks, and instant Hinglish search across tools and
              government websites so every customer leaves faster.
            </p>
          </div>
        </section>

        {/* What We Offer */}
        <section className="bg-white border border-[#E2E8F0] rounded-[18px] p-6 sm:p-8 shadow-xs space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
              Everything Needed at a Modern Digital Seva Counter
            </h2>
            <p className="text-xs sm:text-sm text-[#475569]">
              From preparing exam form photos to opening Bihar RTPS, Bihar Bhumi, or Smart PDS
              Ration Card portals in one click.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-[#FAFBFD] border border-[#E2E8F0] rounded-[14px] p-5 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-[9px] bg-[#ECFDF5] text-[#047857] flex items-center justify-center">
                  <Printer className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  140+ Photo, ID &amp; PDF Utilities
                </h3>
              </div>
              <ul className="space-y-1.5 text-xs text-[#475569]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Smart ID Card Scanner &amp; CR80 PVC Print Layout</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Passport Photo Maker (4×6 &amp; A4) and Exam KB Compressors</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>PDF Merge, Split, JPG-to-PDF, Watermark &amp; Counter UPI QR Standees</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#FAFBFD] border border-[#E2E8F0] rounded-[14px] p-5 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-[9px] bg-[#ECFDF5] text-[#047857] flex items-center justify-center">
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Gov All Site Master Directory
                </h3>
              </div>
              <ul className="space-y-1.5 text-xs text-[#475569]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>140+ verified Indian &amp; Bihar portals across 14 categories</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Hindi/Hinglish search (jati, niwas, rashan, khata, bijli, pension)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Favorites, Recently Visited, Docs Needed checklists &amp; WhatsApp share</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Who We Serve */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-6 flex items-start gap-4">
            <span className="w-10 h-10 rounded-[10px] bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-[#0F172A]">
                Cyber Cafés, CSC &amp; Vasudha Kendras
              </h2>
              <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                Eliminate repetitive Photoshop templates and scattered browser bookmarks. Keep your
                counter workflow fast, private, and standardized.
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-6 flex items-start gap-4">
            <span className="w-10 h-10 rounded-[10px] bg-[#ECFDF5] text-[#047857] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-[#0F172A]">
                Students, Job Applicants &amp; Citizens
              </h2>
              <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                Quickly resize exam photos, merge PDFs, check required documents, and open genuine
                official government portals safely.
              </p>
            </div>
          </div>
        </section>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/tools"
            className="inline-flex items-center gap-1.5 px-6 py-3 rounded-[12px] bg-[#047857] hover:bg-[#059669] text-white text-xs font-bold shadow-sm transition-colors"
          >
            <span>Browse All Cyber Cafe Tools</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/gov-all-site"
            className="inline-flex items-center gap-1.5 px-6 py-3 rounded-[12px] bg-white border border-[#E2E8F0] hover:border-[#10B981] text-[#0F172A] text-xs font-bold shadow-xs transition-colors"
          >
            <Globe className="w-4 h-4 text-[#047857]" aria-hidden="true" />
            <span>Open Gov All Site Directory</span>
          </Link>
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
