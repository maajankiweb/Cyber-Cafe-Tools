import Link from "next/link";
import { Printer } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[var(--color-surface-muted)] text-[var(--color-text-primary)] mt-auto no-print border-t border-[var(--color-border-default)]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1: Brand */}
        <div className="space-y-3.5">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[var(--color-accent)] text-[var(--color-on-accent)] flex items-center justify-center shadow-xs">
              <Printer className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-bold text-base tracking-tight text-[var(--color-text-primary)]">
              Cyber <span className="text-[var(--color-accent)]">Cafe Tools</span>
            </span>
          </Link>

          <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
            The dedicated high-speed utility platform built for cyber café operators, photocopy
            centers, CSC VLEs, and students across India. Create passport photo sheets, crop ID
            cards, merge documents, and convert files in seconds directly in your browser with zero
            file uploads.
          </p>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-border-accent)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent-bright)]" />
            <span>100% Client-Side &amp; Zero Upload</span>
          </div>
        </div>

        {/* Column 2: Flagship Tools */}
        <div>
          <h3 className="text-sm font-bold text-[var(--color-text-primary)] mb-4">Flagship Tools</h3>
          <ul className="space-y-2.5 text-xs text-[var(--color-text-secondary)]">
            <li>
              <Link href="/tools/passport-photo-maker" className="hover:text-[var(--color-accent)] transition-colors">
                Passport Photo Maker (A4)
              </Link>
            </li>
            <li>
              <Link href="/tools/passport-photo-maker-hd" className="hover:text-[var(--color-accent)] transition-colors">
                Passport Photo HD Pro
              </Link>
            </li>
            <li>
              <Link href="/tools/smart-id-card-scanner" className="hover:text-[var(--color-accent)] transition-colors">
                Smart AI Document Crop
              </Link>
            </li>
            <li>
              <Link href="/tools/jpg-to-pdf" className="hover:text-[var(--color-accent)] transition-colors">
                JPG to PDF Converter
              </Link>
            </li>
            <li>
              <Link href="/tools/4x6-photo-print" className="hover:text-[var(--color-accent)] transition-colors">
                4×6 Photo Print Layout
              </Link>
            </li>
            <li>
              <Link href="/tools/smart-id-maker" className="hover:text-[var(--color-accent)] transition-colors">
                Smart ID Card Front &amp; Back
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: For Cyber Cafés */}
        <div>
          <h3 className="text-sm font-bold text-[var(--color-text-primary)] mb-4">For Cyber Cafés</h3>
          <ul className="space-y-2.5 text-xs text-[var(--color-text-secondary)]">
            <li>
              <Link href="/tools/id-card-print" className="hover:text-[var(--color-accent)] transition-colors">
                PVC ID Card Print Layout
              </Link>
            </li>
            <li>
              <Link href="/tools/image-compressor" className="hover:text-[var(--color-accent)] transition-colors">
                Image Compressor to KB
              </Link>
            </li>
            <li>
              <Link href="/tools/cv-resume-maker" className="hover:text-[var(--color-accent)] transition-colors">
                CV &amp; Resume Maker
              </Link>
            </li>
            <li>
              <Link href="/tools/merge-pdf" className="hover:text-[var(--color-accent)] transition-colors">
                Merge PDF Files
              </Link>
            </li>
            <li>
              <Link href="/tools/notary-photo-maker" className="hover:text-[var(--color-accent)] transition-colors">
                Notary Photo Maker
              </Link>
            </li>
            <li>
              <Link href="/gov-all-site" className="hover:text-[var(--color-accent)] transition-colors">
                Gov All Site Directory
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Help & Legal */}
        <div>
          <h3 className="text-sm font-bold text-[var(--color-text-primary)] mb-4">Help &amp; Legal</h3>
          <ul className="space-y-2.5 text-xs text-[var(--color-text-secondary)]">
            <li>
              <Link href="/about" className="hover:text-[var(--color-accent)] transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-[var(--color-accent)] transition-colors">
                Privacy Policy (15-Min Purge)
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-[var(--color-accent)] transition-colors">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/refund-policy" className="hover:text-[var(--color-accent)] transition-colors">
                Refund &amp; Cancellation
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[var(--color-accent)] transition-colors">
                Customer Support Desk
              </Link>
            </li>
            <li>
              <Link href="/tools" className="hover:text-[var(--color-accent)] transition-colors">
                All Tools Catalog
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[var(--color-surface-subtle)] border-t border-[var(--color-border-default)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--color-text-muted)]">
          <p>
            Copyright © {new Date().getFullYear()}{" "}
            <strong className="text-[var(--color-text-primary)]">Cyber Cafe Tools</strong>. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[var(--color-accent)] transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-[var(--color-accent)] transition-colors">
              Terms of Service
            </Link>
            <span>•</span>
            <Link href="/refund-policy" className="hover:text-[var(--color-accent)] transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
