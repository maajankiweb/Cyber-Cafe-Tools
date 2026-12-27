"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ChevronDown,
  Search,
  Menu,
  X,
  Printer,
  ArrowRight,
  Lock,
  Zap,
  Store,
  Languages,
  ExternalLink,
} from "lucide-react";
import { ALL_TOOLS } from "@/data/tools";
import { GOV_WEBSITES } from "@/data/govWebsites";
import { usePreferences } from "@/lib/preferences";
import { ShopProfileModal } from "./ShopProfileModal";
import { ToolIcon } from "./ToolIcon";

const MEGA_MENU_SLUGS = [
  "passport-photo-maker",
  "passport-photo-maker-hd",
  "jpg-to-pdf",
  "smart-id-card-scanner",
  "id-card-print",
  "4x6-photo-print",
  "4x6-photos-on-a4",
  "a4-photo-print",
  "image-compressor",
  "cv-resume-maker",
  "merge-pdf",
  "delete-pdf-pages",
  "joint-photo-maker",
  "job-application-maker",
  "smart-id-maker",
];

export function Navbar() {
  const pathname = usePathname();
  const { t, toggleLang } = usePreferences();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [shopModalOpen, setShopModalOpen] = useState(false);
  const [modalQuery, setModalQuery] = useState("");

  const isHomeActive = pathname === "/";
  const isToolsActive = pathname.startsWith("/tools");
  const isGovAllSiteActive = pathname === "/gov-all-site";
  const isPaymentQrActive = pathname === "/payment-qr";
  const isAboutActive = pathname === "/about";

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchModalOpen(false);
        setDropdownOpen(false);
        setMobileOpen(false);
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const modalTokens = modalQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filteredTools = ALL_TOOLS.filter((tItem) => {
    if (modalTokens.length === 0) return true;
    const haystack = `${tItem.title} ${tItem.description} ${tItem.slug}`.toLowerCase();
    return modalTokens.every((token) => haystack.includes(token));
  }).slice(0, 7);

  const filteredPortals = modalTokens.length > 0
    ? GOV_WEBSITES.filter((g) => {
        const haystack = `${g.name} ${g.description} ${g.category}`.toLowerCase();
        return modalTokens.every((token) => haystack.includes(token));
      }).slice(0, 4)
    : [];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-[#E2E8F0] no-print">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Left: Brand */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <span className="w-9 h-9 rounded-[10px] bg-[#047857] text-white flex items-center justify-center shadow-xs">
              <Printer className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="font-bold text-[17px] tracking-tight text-[#0F172A]">
              Cyber <span className="text-[#047857]">Cafe Tools</span>
            </span>
          </Link>

          {/* Center: Desktop Nav */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#64748B]"
          >
            <Link
              href="/"
              className={`whitespace-nowrap transition-colors ${
                isHomeActive
                  ? "text-[#047857] font-semibold"
                  : "text-[#0F172A] hover:text-[#047857]"
              }`}
            >
              Home
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-[8px] whitespace-nowrap transition-colors ${
                  dropdownOpen || isToolsActive
                    ? "bg-[#ECFDF5] text-[#059669] font-semibold"
                    : "hover:bg-[#ECFDF5] hover:text-[#059669]"
                }`}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
              >
                <span>All Tools</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {dropdownOpen && (
                <div className="absolute left-1/2 -translate-x-[42%] top-full pt-2 w-[1140px] max-w-[calc(100vw-2rem)] z-50">
                  <div className="bg-white border-[1.5px] border-[#E2E8F0] rounded-[20px] shadow-[0_20px_45px_-10px_rgba(0,0,0,0.12),0_8px_24px_-4px_rgba(0,0,0,0.08)] p-5">
                    <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-[#F1F5F9]">
                      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-[11px] font-bold uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                        <span>Cyber Café &amp; Xerox Counter Suite</span>
                      </div>
                      <Link
                        href="/tools"
                        onClick={() => setDropdownOpen(false)}
                        className="text-xs font-bold text-[#059669] hover:text-[#10B981] hover:underline"
                      >
                        View Full Catalog ({ALL_TOOLS.length} Tools) →
                      </Link>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mb-3.5">
                      {MEGA_MENU_SLUGS.map((slug) => ALL_TOOLS.find((x) => x.slug === slug))
                        .filter((t): t is NonNullable<typeof t> => Boolean(t))
                        .map((t) => (
                        <Link
                          key={t.slug}
                          href={`/tools/${t.slug}`}
                          onClick={() => setDropdownOpen(false)}
                          className="group flex items-start gap-2.5 p-2 rounded-[12px] border border-transparent hover:bg-[#F4F9F7] hover:border-[#D1E7E2] transition-all"
                        >
                          <span className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-[#ECFDF5] to-[#A7F3D0] text-[#059669] flex items-center justify-center shrink-0">
                            <ToolIcon name={t.iconName} className="w-4 h-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="text-xs font-bold text-[#0F172A] group-hover:text-[#059669] truncate">
                                {t.title}
                              </span>
                              <span className="text-[10px] font-bold text-[#059669] bg-[#ECFDF5] px-1.5 py-0.5 rounded shrink-0">
                                ⚡ 1cr
                              </span>
                            </div>
                            <p className="text-[11px] text-[#64748B] line-clamp-2 leading-snug mt-0.5">
                              {t.description}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>

                    <div className="flex items-center justify-between bg-[#F8FAFC] border border-[#E2E8F0] rounded-[12px] px-4 py-2.5">
                      <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold text-[#475569]">
                        <span className="inline-flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                          100% Client-Side Private
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
                          2-Second Fast Output
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Printer className="w-3.5 h-3.5 text-[#64748B]" aria-hidden="true" />
                          Calibrated for Epson, Canon &amp; HP
                        </span>
                      </div>
                      <Link
                        href="/tools"
                        onClick={() => setDropdownOpen(false)}
                        className="px-3.5 py-1.5 rounded-[8px] bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition-colors shrink-0"
                      >
                        Browse All {ALL_TOOLS.length} Tools →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/gov-all-site"
              className={`whitespace-nowrap px-3 py-1.5 rounded-[8px] transition-colors ${
                isGovAllSiteActive
                  ? "bg-[#ECFDF5] text-[#059669] font-semibold"
                  : "hover:bg-[#ECFDF5] hover:text-[#059669]"
              }`}
            >
              {t.navGovSites}
            </Link>
            <Link
              href="/tools/customer-file-drop"
              className={`whitespace-nowrap transition-colors ${
                pathname === "/tools/customer-file-drop"
                  ? "text-[#047857] font-semibold"
                  : "hover:text-[#047857]"
              }`}
            >
              {t.navFileDrop}
            </Link>
            <Link
              href="/payment-qr"
              className={`whitespace-nowrap transition-colors ${
                isPaymentQrActive
                  ? "text-[#047857] font-semibold"
                  : "hover:text-[#047857]"
              }`}
            >
              {t.navPaymentQr}
            </Link>
            <Link
              href="/about"
              className={`whitespace-nowrap transition-colors ${
                isAboutActive
                  ? "text-[#047857] font-semibold"
                  : "hover:text-[#047857]"
              }`}
            >
              {t.navAbout}
            </Link>
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              title="Toggle English / Hindi"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 h-9 rounded-full border border-[#E1E9E6] text-[11px] font-bold text-[#3E4947] hover:text-[#047857] hover:border-[#059669] hover:bg-[#ECFDF5] transition-colors"
            >
              <Languages className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.langToggle}</span>
            </button>

            <button
              type="button"
              onClick={() => setShopModalOpen(true)}
              title="Shop Profile & Data Backup"
              aria-label="Open Shop Profile and Data Backup"
              className="w-9 h-9 rounded-full border border-[#E1E9E6] text-[#3E4947] hover:text-[#047857] hover:border-[#059669] hover:bg-[#ECFDF5] flex items-center justify-center transition-colors"
            >
              <Store className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              id="search-modal-open-btn"
              type="button"
              onClick={() => setSearchModalOpen(true)}
              aria-label="Open tool search modal"
              title="Search tools (Ctrl+K)"
              className="w-9 h-9 rounded-full border border-[#E1E9E6] text-[#3E4947] hover:text-[#10B981] hover:border-[#059669] hover:bg-[#ECFDF5] flex items-center justify-center transition-colors"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden w-9 h-9 rounded-lg border border-[#E2E8F0] flex items-center justify-center text-[#0F172A]"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div id="mobile-nav-drawer" className="md:hidden border-t border-[#E2E8F0] bg-white px-4 py-3 space-y-1.5 text-sm font-medium">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`block py-1.5 px-2.5 rounded-lg ${
                isHomeActive ? "bg-[#ECFDF5] text-[#059669] font-semibold" : "text-[#0F172A]"
              }`}
            >
              Home
            </Link>
            <Link
              href="/tools"
              onClick={() => setMobileOpen(false)}
              className={`block py-1.5 px-2.5 rounded-lg ${
                isToolsActive ? "bg-[#ECFDF5] text-[#059669] font-semibold" : "text-[#64748B]"
              }`}
            >
              All Tools
            </Link>
            <Link
              href="/gov-all-site"
              onClick={() => setMobileOpen(false)}
              className={`block py-1.5 px-2.5 rounded-lg ${
                isGovAllSiteActive ? "bg-[#ECFDF5] text-[#059669] font-semibold" : "text-[#64748B]"
              }`}
            >
              Gov All Site
            </Link>
            <Link
              href="/payment-qr"
              onClick={() => setMobileOpen(false)}
              className={`block py-1.5 px-2.5 rounded-lg ${
                isPaymentQrActive ? "bg-[#ECFDF5] text-[#059669] font-semibold" : "text-[#64748B]"
              }`}
            >
              Payment QR
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className={`block py-1.5 px-2.5 rounded-lg ${
                isAboutActive ? "bg-[#ECFDF5] text-[#059669] font-semibold" : "text-[#64748B]"
              }`}
            >
              About Us
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className={`block py-1.5 px-2.5 rounded-lg ${
                pathname === "/contact"
                  ? "bg-[#ECFDF5] text-[#059669] font-semibold"
                  : "text-[#64748B]"
              }`}
            >
              Contact / Support
            </Link>
          </div>
        )}
      </header>

      {/* Header Search Modal Popup */}
      {searchModalOpen && (
        <div
          id="header-search-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Search Cyber Cafe Tools"
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setSearchModalOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-white rounded-[14px] border border-[#E2E8F0] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E2E8F0]">
              <Search className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={modalQuery}
                onChange={(e) => setModalQuery(e.target.value)}
                placeholder="Search any tool (e.g. Passport, Aadhaar, PVC, Merge PDF)..."
                aria-label="Search tools in modal"
                className="flex-1 text-sm text-[#0F172A] placeholder:text-[#64748B] outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchModalOpen(false)}
                aria-label="Close search modal"
                className="p-1 rounded-md text-[#64748B] hover:text-[#0F172A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto divide-y divide-[#F1F5F9]">
              {filteredTools.length === 0 && filteredPortals.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#64748B] space-y-2">
                  <p>No tools or portals found matching &ldquo;{modalQuery}&rdquo;.</p>
                  <Link
                    href="/tools"
                    onClick={() => setSearchModalOpen(false)}
                    className="inline-block font-bold text-[#059669] hover:underline"
                  >
                    Browse all {ALL_TOOLS.length} tools →
                  </Link>
                </div>
              ) : (
                <>
                  {filteredTools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}`}
                      onClick={() => setSearchModalOpen(false)}
                      className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#FAFBFD] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0"
                          style={{ backgroundColor: tool.iconBg, color: tool.iconColor }}
                        >
                          <ToolIcon name={tool.iconName} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#0F172A] truncate">
                            {tool.title}
                          </div>
                          <div className="text-[11px] text-[#64748B] truncate">
                            {tool.description}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0" />
                    </Link>
                  ))}
                  {filteredPortals.length > 0 && (
                    <div className="bg-[#FAFBFD] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                      Government Portals
                    </div>
                  )}
                  {filteredPortals.map((g) => (
                    <a
                      key={g.id}
                      href={g.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setSearchModalOpen(false)}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[#ECFDF5]/60 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#0F172A] truncate">{g.name}</div>
                        <div className="text-[11px] text-[#64748B] truncate">{g.description}</div>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-[#047857] shrink-0" />
                    </a>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <ShopProfileModal open={shopModalOpen} onClose={() => setShopModalOpen(false)} />
    </>
  );
}
