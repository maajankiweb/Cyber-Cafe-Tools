import Link from "next/link";
import { Printer, ShieldCheck, Globe, Mail, Share2, MessageCircle, Youtube, Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#061C19] text-white mt-auto no-print border-t border-[#133A35]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1: Brand */}
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 bg-white text-[#0F172A] px-3.5 py-2 rounded-[12px] shadow-xs"
          >
            <span className="w-7 h-7 rounded-md bg-[#047857] text-white flex items-center justify-center">
              <Printer className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-bold text-sm tracking-tight">
              Cyber <span className="text-[#047857]">Cafe Tools</span>
            </span>
          </Link>

          <p className="text-xs leading-relaxed text-[#8DA4A1]">
            Cyber Cafe Tools is the dedicated high-speed utility platform built for cyber cafe
            operators, photocopy centers, and students across India. Create passport photo sheets,
            crop ID cards, merge documents, and convert files in seconds directly in your browser
            with zero file uploads.
          </p>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#10B981]/25 bg-[#10B981]/10 text-[#34D399] text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            <span>Cyber Cafe Tools. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-2 pt-1">
            {[
              { label: "Website", Icon: Globe },
              { label: "Email", Icon: Mail },
              { label: "Share", Icon: Share2 },
              { label: "WhatsApp", Icon: MessageCircle },
              { label: "YouTube", Icon: Youtube },
              { label: "Telegram", Icon: Send },
            ].map(({ label, Icon }) => (
              <a
                key={label}
                href="#top"
                aria-label={label}
                className="w-8 h-8 rounded-lg bg-[#11423B] hover:bg-[#047857] text-[#8DA4A1] hover:text-white flex items-center justify-center transition-colors"
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Flagship Tools */}
        <div>
          <h3 className="text-sm font-bold text-white mb-4">Flagship Tools</h3>
          <ul className="space-y-2.5 text-xs text-[#8DA4A1]">
            <li>
              <Link href="/tools/passport-photo-maker" className="hover:text-white transition-colors">
                Passport Photo Maker (A4)
              </Link>
            </li>
            <li>
              <Link href="/tools/passport-photo-maker-hd" className="hover:text-white transition-colors">
                Passport Photo HD Pro
              </Link>
            </li>
            <li>
              <Link href="/tools/smart-id-card-scanner" className="hover:text-white transition-colors">
                Smart AI Document Crop
              </Link>
            </li>
            <li>
              <Link href="/tools/jpg-to-pdf" className="hover:text-white transition-colors">
                JPG to PDF Converter
              </Link>
            </li>
            <li>
              <Link href="/tools/4x6-photo-print" className="hover:text-white transition-colors">
                4×6 Photo Print Layout
              </Link>
            </li>
            <li>
              <Link href="/tools/smart-id-maker" className="hover:text-white transition-colors">
                Smart ID Card Front &amp; Back
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: For Cyber Cafés */}
        <div>
          <h3 className="text-sm font-bold text-white mb-4">For Cyber Cafés</h3>
          <ul className="space-y-2.5 text-xs text-[#8DA4A1]">
            <li>
              <Link href="/tools/id-card-print" className="hover:text-white transition-colors">
                PVC ID Card Print Layout
              </Link>
            </li>
            <li>
              <Link href="/tools/image-compressor" className="hover:text-white transition-colors">
                Image Compressor to KB
              </Link>
            </li>
            <li>
              <Link href="/tools/cv-resume-maker" className="hover:text-white transition-colors">
                CV &amp; Resume Maker
              </Link>
            </li>
            <li>
              <Link href="/tools/merge-pdf" className="hover:text-white transition-colors">
                Merge PDF Files
              </Link>
            </li>
            <li>
              <Link href="/payment-qr" className="hover:text-white transition-colors">
                Counter UPI QR Standee
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Help & Legal */}
        <div>
          <h3 className="text-sm font-bold text-white mb-4">Help &amp; Legal</h3>
          <ul className="space-y-2.5 text-xs text-[#8DA4A1]">
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy (Zero Retention)
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/refund-policy" className="hover:text-white transition-colors">
                Refund Policy
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Customer Support Desk
              </Link>
            </li>
            <li>
              <Link href="/tools" className="hover:text-white transition-colors">
                All Tools Catalog
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#051916] border-t border-[#134E4A]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8DA4A1]">
          <p>
            Copyright © {new Date().getFullYear()}{" "}
            <strong className="text-white">Cyber Cafe Tools</strong>. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#34D399] transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/25">•</span>
            <Link href="/terms" className="hover:text-[#34D399] transition-colors">
              Terms of Service
            </Link>
            <span className="text-white/25">•</span>
            <Link href="/refund-policy" className="hover:text-[#34D399] transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
