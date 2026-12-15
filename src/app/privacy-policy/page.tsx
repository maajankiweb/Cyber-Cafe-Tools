import Link from "next/link";
import { ShieldCheck, Lock, EyeOff, Globe, Cookie, ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD]">
      <Navbar />
      <main className="flex-1 max-w-[1050px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        <div className="hero-emerald-gradient rounded-[22px] px-5 sm:px-8 py-9 sm:py-11 text-center text-white shadow-md">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-[11.5px] font-semibold mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#A2F1E6]" aria-hidden="true" />
            <span>Zero File Retention Guarantee</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-white/95 max-w-2xl mx-auto leading-relaxed">
            Your customer documents, Aadhaar/PAN scans, photos, and PDFs never leave your device.
            All processing runs 100% locally inside your web browser.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-[#E2E8F0] rounded-[14px] p-5 space-y-2">
            <Lock className="w-5 h-5 text-[#059669]" />
            <h2 className="text-sm font-bold text-[#0F172A]">100% Client-Side RAM</h2>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Image resizing, PDF merging, unlocking, and QR generation execute locally in browser
              memory using JavaScript &amp; HTML5 Canvas.
            </p>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-[14px] p-5 space-y-2">
            <EyeOff className="w-5 h-5 text-[#059669]" />
            <h2 className="text-sm font-bold text-[#0F172A]">Zero Server Storage</h2>
            <p className="text-xs text-[#64748B] leading-relaxed">
              We do not upload, store, log, or sell any files, signatures, passwords, or personal
              details entered into any utility tool.
            </p>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-[14px] p-5 space-y-2">
            <Globe className="w-5 h-5 text-[#059669]" />
            <h2 className="text-sm font-bold text-[#0F172A]">External Govt Portals</h2>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Government portal shortcuts open genuine external `.gov.in` / `.nic.in` sites in a new
              tab, governed by their own official privacy policies.
            </p>
          </div>
        </div>

        <article className="bg-white border border-[#E2E8F0] rounded-[16px] p-6 sm:p-8 space-y-5 text-xs sm:text-sm text-[#334155] leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-extrabold text-[#0F172A]">1. Information We Do Not Collect</h2>
            <p>
              Cyber Cafe Tools does not require user registration, accounts, or file uploads. Any
              documents you open in our PDF, Image, Document, or Cyber Cafe Management tools remain
              strictly on your device. Tools such as the Online Notepad and Income/Expense Tracker
              save data only in your own browser&apos;s <code>localStorage</code>, which you can clear at
              any time.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-extrabold text-[#0F172A] flex items-center gap-2">
              <Cookie className="w-4 h-4 text-[#059669]" />
              2. Cookies &amp; Advertising (Google AdSense)
            </h2>
            <p>
              We may use minimal technical cookies (such as remembering your cookie notice
              preference) and third-party advertising services like Google AdSense to keep all
              tools 100% free for everyone. Third-party vendors, including Google, may use cookies
              to serve ads based on prior visits to this or other websites. You can opt out of
              personalized advertising via{" "}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#059669] font-semibold hover:underline"
              >
                Google Ads Settings
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-extrabold text-[#0F172A]">3. Contact for Privacy Questions</h2>
            <p>
              If you have any questions regarding this Privacy Policy, please reach out via our{" "}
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
