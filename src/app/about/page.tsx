import Link from "next/link";
import { ShieldCheck, Printer, Zap, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD]">
      <Navbar />
      <main className="flex-1 max-w-[1150px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        <div className="hero-emerald-gradient rounded-[22px] px-5 sm:px-8 py-9 sm:py-12 text-center text-white shadow-md">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-[11.5px] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#A2F1E6]" aria-hidden="true" />
            <span>About Cyber Cafe Tools</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Built for Indian Cyber Cafés, CSC Centers &amp; Xerox Desks
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-white/95 max-w-2xl mx-auto leading-relaxed">
            Cyber Cafe Tools replaces slow, multi-gigabyte desktop software with fast, 1-click
            browser utilities for passport photo sheets, PVC ID card alignment, exam form KB
            compression, PDF merging, and counter UPI QR standees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white border border-[#E2E8F0] hover:border-[#10B981] rounded-[14px] p-6 shadow-xs transition-all">
            <span className="w-10 h-10 rounded-[10px] bg-[#ECFDF5] text-[#059669] flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h2 className="text-sm font-bold text-[#0F172A]">Zero File Retention</h2>
            <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">
              Every photo, Aadhaar/PAN scan, and PDF is processed in ephemeral browser memory and
              never uploaded to remote servers.
            </p>
          </div>
          <div className="bg-white border border-[#E2E8F0] hover:border-[#10B981] rounded-[14px] p-6 shadow-xs transition-all">
            <span className="w-10 h-10 rounded-[10px] bg-[#ECFDF5] text-[#059669] flex items-center justify-center mb-3">
              <Printer className="w-5 h-5" />
            </span>
            <h2 className="text-sm font-bold text-[#0F172A]">Calibrated Print Presets</h2>
            <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">
              Exact 4×6 inch, A4, and CR80 (85.6 × 54 mm) dimensions calibrated for Epson, Canon, and
              HP inkjet printers.
            </p>
          </div>
          <div className="bg-white border border-[#E2E8F0] hover:border-[#10B981] rounded-[14px] p-6 shadow-xs transition-all">
            <span className="w-10 h-10 rounded-[10px] bg-[#ECFDF5] text-[#059669] flex items-center justify-center mb-3">
              <Zap className="w-5 h-5" />
            </span>
            <h2 className="text-sm font-bold text-[#0F172A]">2-Second Counter Workflow</h2>
            <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">
              No logins or heavy installs required — open any tool and print immediately.
            </p>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/tools"
            className="inline-flex items-center px-6 py-3 rounded-[12px] bg-gradient-to-br from-[#10B981] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white text-xs font-bold shadow-sm"
          >
            Browse All Cyber Cafe Tools →
          </Link>
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
