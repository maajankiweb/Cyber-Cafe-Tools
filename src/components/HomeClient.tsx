"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Zap,
  Printer,
  Lock,
  ChevronDown,
  ArrowRight,
  X,
  Camera,
  CreditCard,
  FileCheck2,
  ArrowUpRight,
  CheckCircle2,
  HelpCircle,
  FileCheck,
  MapPin,
  ShoppingBasket,
  HeartHandshake,
  Briefcase,
  ExternalLink,
} from "lucide-react";
import { ALL_TOOLS, HOME_TOOL_SECTIONS } from "@/data/tools";
import { PORTAL_SHORTCUTS, PORTAL_TABS, type PortalShortcut } from "@/data/portals";
import { FAQ_ITEMS } from "@/data/faqs";
import { ToolIcon } from "./ToolIcon";
import { PortalIcon } from "./PortalIcon";
import { PinnedRecentBar } from "./PinnedRecentBar";
import { ExamDeadlinesBoard } from "./ExamDeadlinesBoard";
import { AdSlot } from "./AdSlot";
import { usePreferences } from "@/lib/preferences";
import {
  PORTAL_DOMAIN_KIND_LABEL,
  getPortalDomainKind,
  getPortalHostname,
} from "@/data/govWebsites";

const TAB_ICONS: Record<string, string> = {
  all: "🌐",
  identity: "🪪",
  transport: "🚗",
  welfare: "🌾",
  jobs: "🏛️",
  bihar: "📍",
  utilities: "⚡",
};

const BIHAR_QUICK_WEBSITES = [
  {
    id: "bihar-rtps",
    name: "Bihar RTPS / ServicePlus",
    description: "Caste, Income, Residential & EWS certificates online",
    url: "https://serviceonline.bihar.gov.in/",
    iconBg: "#ECFDF5",
    iconColor: "#059669",
    icon: "rtps" as const,
    badge: "POPULAR",
  },
  {
    id: "bihar-bhumi",
    name: "Bihar Bhumi (Land Record)",
    description: "Jamabandi, Apna Khata, Dakhil Kharij & Bhu-Lagan",
    url: "https://biharbhumi.bihar.gov.in/",
    iconBg: "#FFFBEB",
    iconColor: "#B45309",
    icon: "bhumi" as const,
    badge: "HOT",
  },
  {
    id: "bihar-epds",
    name: "Bihar Ration Card / EPDS",
    description: "Official Smart PDS 2.0 RCMS ration card & e-KYC portal",
    url: "https://br.smartpds.nic.in/",
    iconBg: "#FFF1F2",
    iconColor: "#BE123C",
    icon: "epds" as const,
    badge: "BIHAR",
  },
  {
    id: "bihar-sspmis",
    name: "Bihar Social Security Pension (SSPMIS)",
    description: "Old age, widow & disability pension status & e-KYC",
    url: "https://www.sspmis.bihar.gov.in/",
    iconBg: "#ECFEFF",
    iconColor: "#0E7490",
    icon: "sspmis" as const,
    badge: "BIHAR",
  },
  {
    id: "bihar-bocw",
    name: "Bihar Labour Card / BOCW",
    description: "Construction worker registration & scheme benefits",
    url: "https://bocw.bihar.gov.in/",
    iconBg: "#EEF2FF",
    iconColor: "#4338CA",
    icon: "bocw" as const,
    badge: "BIHAR",
  },
];

export function HomeClient() {
  const { t } = usePreferences();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<(typeof PORTAL_TABS)[number]["id"]>("all");
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [selectedPortal, setSelectedPortal] = useState<PortalShortcut | null>(null);
  const [showCookieNotice, setShowCookieNotice] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem("cct_cookie_accepted")) {
        setShowCookieNotice(true);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPortal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const acceptCookies = () => {
    setShowCookieNotice(false);
    try {
      localStorage.setItem("cct_cookie_accepted", "1");
    } catch {
      // ignore
    }
  };

  const normalizedQuery = query.trim().toLowerCase();

  const heroMatches = useMemo(() => {
    if (!normalizedQuery) return [];
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    return ALL_TOOLS.filter((t) => {
      const haystack = `${t.title} ${t.description} ${t.slug}`.toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    }).slice(0, 6);
  }, [normalizedQuery]);

  const filteredSections = useMemo(() => {
    if (!normalizedQuery) return HOME_TOOL_SECTIONS.slice(0, 4);
    return HOME_TOOL_SECTIONS.map((sec) => ({
      ...sec,
      tools: sec.tools.filter((t) => {
        const haystack = `${t.title} ${t.description} ${t.slug}`.toLowerCase();
        return normalizedQuery
          .split(/\s+/)
          .filter(Boolean)
          .every((token) => haystack.includes(token));
      }),
    })).filter((sec) => sec.tools.length > 0);
  }, [normalizedQuery]);

  const filteredPortals = useMemo(() => {
    if (activeTab === "all") return PORTAL_SHORTCUTS;
    return PORTAL_SHORTCUTS.filter((p) => p.category === activeTab);
  }, [activeTab]);

  const tabCount = (tabId: (typeof PORTAL_TABS)[number]["id"]) => {
    if (tabId === "all") return PORTAL_SHORTCUTS.length;
    return PORTAL_SHORTCUTS.filter((p) => p.category === tabId).length;
  };

  return (
    <main id="top" className="flex-1">
      {/* Hero Section */}
      <section className="max-w-[1250px] mx-auto px-4 sm:px-6 pt-3 pb-4">
        <div className="hero-emerald-gradient rounded-[22px] px-5 sm:px-8 py-10 sm:py-12 text-center text-white shadow-[0_10px_25px_-5px_rgba(0,0,0,0.12)]">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[11.5px] font-semibold mb-3.5">
            <Zap className="w-3.5 h-3.5 text-[#A2F1E6]" aria-hidden="true" />
            <span>{t.heroBadge}</span>
          </div>

          <h1 className="text-[28px] sm:text-[40px] lg:text-[44px] font-extrabold tracking-tight leading-[1.15]">
            {t.heroTitle}
          </h1>

          <p className="mt-3 max-w-[680px] mx-auto text-[14px] sm:text-[15.5px] text-white/95 leading-relaxed">
            {t.heroSubtitle}
          </p>

          {/* Search Bar + Live Autocomplete */}
          <div className="mt-6 max-w-[640px] mx-auto relative">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (heroMatches[0]) {
                  router.push(`/tools/${heroMatches[0].slug}`);
                } else if (normalizedQuery) {
                  router.push("/tools");
                }
              }}
              className="bg-white rounded-[16px] p-1.5 pl-3 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.12)] border-[1.5px] border-[#10B981]/40 flex items-center gap-1.5 sm:gap-2"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#10B981] shrink-0" aria-hidden="true" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${ALL_TOOLS.length} tools (passport, PDF, card)...`}
                aria-label="Search cyber cafe tools"
                className="flex-1 min-w-0 text-[13px] sm:text-[14px] text-[#1E293B] placeholder:text-[#94A3B8] bg-transparent outline-none py-1.5 px-1"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="p-1.5 text-[#64748B] hover:text-[#0F172A]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="px-4 py-2 rounded-[10px] bg-gradient-to-br from-[#10B981] to-[#059669] hover:from-[#059669] hover:to-[#047857] border border-[#047857] text-white text-[13.5px] font-semibold flex items-center gap-1.5 shrink-0 shadow-xs transition-all"
              >
                <span>Search</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>

            {normalizedQuery && heroMatches.length > 0 && (
              <div
                id="hero-search-autocomplete"
                className="absolute left-0 right-0 top-full mt-2 bg-white border border-[#E2E8F0] rounded-[14px] shadow-xl overflow-hidden text-left z-30"
              >
                <div className="px-4 py-2 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  <span>Matching Tools ({heroMatches.length})</span>
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-[#059669] hover:underline normal-case font-semibold"
                  >
                    Clear
                  </button>
                </div>
                <div className="divide-y divide-[#F1F5F9]">
                  {heroMatches.map((t) => (
                    <Link
                      key={t.slug}
                      href={`/tools/${t.slug}`}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[#FAFBFD] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0"
                          style={{ backgroundColor: t.iconBg, color: t.iconColor }}
                        >
                          <ToolIcon name={t.iconName} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#0F172A] truncate">{t.title}</div>
                          <div className="text-[11px] text-[#64748B] truncate">{t.description}</div>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[12px] font-medium text-white/95">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#6EE7B7]" />
              {ALL_TOOLS.length} Counter-Ready Tools
            </span>
            <span className="text-white/40">•</span>
            <span>100% In-Browser &amp; Zero File Storage</span>
            <span className="text-white/40">•</span>
            <span>Epson, Canon &amp; HP Calibrated</span>
          </div>
        </div>

        {/* 3-Column Trust Strip */}
        <div className="mt-5 bg-white border border-[#E2E8F0] rounded-[16px] px-3 py-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] grid grid-cols-1 md:grid-cols-3 gap-2">
          <div className="flex items-center gap-3.5 px-4 py-2.5">
            <span className="w-10 h-10 rounded-[12px] bg-[#ECFDF5] text-[#059669] flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <div className="text-[14px] font-bold text-[#0F172A]">
                Instant 2-Second Processing
              </div>
              <div className="text-[12px] text-[#64748B]">
                Auto crop &amp; auto arrange without wait
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 px-4 py-2.5">
            <span className="w-10 h-10 rounded-[12px] bg-[#ECFDF5] text-[#059669] flex items-center justify-center shrink-0">
              <Printer className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <div className="text-[14px] font-bold text-[#0F172A]">Ready for Any Printer</div>
              <div className="text-[12px] text-[#64748B]">
                Preset margins for Epson, Canon &amp; HP
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 px-4 py-2.5">
            <span className="w-10 h-10 rounded-[12px] bg-[#ECFDF5] text-[#059669] flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <div className="text-[14px] font-bold text-[#0F172A]">100% Private Processing</div>
              <div className="text-[12px] text-[#64748B]">
                Files processed locally in browser RAM
              </div>
            </div>
          </div>
        </div>
      </section>

      <PinnedRecentBar />
      <ExamDeadlinesBoard />
      <div className="max-w-[1250px] mx-auto px-4 sm:px-6 pb-2">
        <AdSlot slotId="home-mid-banner" label="Sponsored / Shop Partner" />
      </div>

      {/* 4 Tool Category Grids */}
      <section className="max-w-[1250px] mx-auto px-4 sm:px-6 py-4 space-y-8">
        {filteredSections.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-[14px] p-10 text-center">
            <p className="text-sm font-semibold text-[#0F172A]">
              No tools matched &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 px-4 py-2 rounded-[10px] bg-[#10B981] text-white text-xs font-semibold"
            >
              Show all tools
            </button>
          </div>
        ) : (
          filteredSections.map((section) => {
            const visibleTools = normalizedQuery ? section.tools : section.tools.slice(0, section.cols);
            const colsClass =
              section.cols === 5
                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6";

            return (
              <div key={section.id}>
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-[5px] h-[22px] bg-[#10B981] rounded-full shrink-0"
                      aria-hidden="true"
                    />
                    <h2 className="text-[18px] sm:text-[20px] font-bold text-[#0F172A]">
                      {section.title}
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                      {section.badgeText}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="hidden md:inline text-[12px] font-medium text-[#64748B]">
                      {section.rightText}
                    </span>
                  </div>
                </div>

                    <div className={`grid ${colsClass} gap-3.5`}>
                  {visibleTools.map((tool) => (
                    <Link
                      key={`${section.id}-${tool.title}`}
                      href={`/tools/${tool.slug}`}
                      className="group relative bg-white border border-[#E2E8F0] hover:border-[#10B981] hover:bg-[#F0FDF4] rounded-[14px] p-4 pb-5 text-center shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_18px_-2px_rgba(16,185,129,0.16)] hover:-translate-y-0.5 transition-all duration-[180ms] flex flex-col items-center min-h-[168px]"
                    >
                      {tool.badge && (
                        <span
                          className={`absolute top-2.5 right-2.5 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider text-white ${
                            tool.badge === "HOT" || tool.badge === "POPULAR"
                              ? "bg-[#F59E0B]"
                              : tool.badge === "NEW"
                              ? "bg-[#059669]"
                              : "bg-[#10B981]"
                          }`}
                        >
                          {tool.badge}
                        </span>
                      )}

                      <div
                        className="w-11 h-11 rounded-[12px] flex items-center justify-center mt-1 mb-3 transition-transform group-hover:scale-105"
                        style={{ backgroundColor: tool.iconBg, color: tool.iconColor }}
                      >
                        <ToolIcon name={tool.iconName} className="w-5 h-5" />
                      </div>

                      <div className="mt-auto w-full">
                        <h3 className="text-[13px] font-bold text-[#1E293B] group-hover:text-[#059669] leading-snug">
                          {tool.title}
                        </h3>
                        <p className="mt-1 text-[11px] leading-snug text-[#64748B]">
                          {tool.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

              {section.id === "essential" && !normalizedQuery && (
                <div className="mt-8">
                  <div className="flex items-center justify-between gap-3 mb-3.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-[5px] h-[22px] bg-[#10B981] rounded-full shrink-0"
                        aria-hidden="true"
                      />
                      <h2 className="text-[18px] sm:text-[20px] font-bold text-[#0F172A]">
                        Bihar Website
                      </h2>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                        5 Official Portals
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="hidden md:inline text-[12px] font-medium text-[#64748B]">
                        Bihar Citizen &amp; CSC Portals
                      </span>
                      <Link
                        href="/gov-all-site"
                        className="inline-flex items-center gap-1 text-[12px] font-bold text-[#059669] hover:underline shrink-0"
                      >
                        View all Gov Sites <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                    {BIHAR_QUICK_WEBSITES.map((site) => (
                      <a
                        key={site.id}
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative bg-white border border-[#E2E8F0] hover:border-[#10B981] hover:bg-[#F0FDF4] rounded-[14px] p-4 pb-5 text-center shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_18px_-2px_rgba(16,185,129,0.16)] hover:-translate-y-0.5 transition-all duration-[180ms] flex flex-col items-center min-h-[168px]"
                      >
                        <span
                          className={`absolute top-2.5 right-2.5 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider text-white ${
                            site.badge === "HOT" || site.badge === "POPULAR"
                              ? "bg-[#F59E0B]"
                              : "bg-[#059669]"
                          }`}
                        >
                          {site.badge}
                        </span>

                        <div
                          className="w-11 h-11 rounded-[12px] flex items-center justify-center mt-1 mb-3 transition-transform group-hover:scale-105"
                          style={{ backgroundColor: site.iconBg, color: site.iconColor }}
                        >
                          {site.icon === "rtps" && <FileCheck className="w-5 h-5" aria-hidden="true" />}
                          {site.icon === "bhumi" && <MapPin className="w-5 h-5" aria-hidden="true" />}
                          {site.icon === "epds" && <ShoppingBasket className="w-5 h-5" aria-hidden="true" />}
                          {site.icon === "sspmis" && <HeartHandshake className="w-5 h-5" aria-hidden="true" />}
                          {site.icon === "bocw" && <Briefcase className="w-5 h-5" aria-hidden="true" />}
                        </div>

                        <div className="mt-auto w-full">
                          <h3 className="text-[13px] font-bold text-[#1E293B] group-hover:text-[#059669] leading-snug inline-flex items-center justify-center gap-1">
                            <span>{site.name}</span>
                            <ExternalLink className="w-3 h-3 shrink-0 opacity-60 group-hover:opacity-100" aria-hidden="true" />
                          </h3>
                          <p className="mt-1 text-[11px] leading-snug text-[#64748B]">
                            {site.description}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
            );
          })
        )}
      </section>

      {/* Daily Citizen & Portal Helper Shortcuts */}
      <section id="portals" className="max-w-[1250px] mx-auto px-4 sm:px-6 py-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[12px] font-bold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            {PORTAL_SHORTCUTS.length} Portal Shortcuts
          </span>
          <h2 className="mt-2.5 text-2xl sm:text-[32px] font-extrabold text-[#0F172A] tracking-tight">
            Daily Citizen &amp; Portal Helper Shortcuts
          </h2>
          <p className="mt-2 text-[13px] text-[#64748B] leading-relaxed">
            Direct one-click access to {PORTAL_SHORTCUTS.length} essential Indian government,
            official-body, recruitment &amp; Bihar special portal shortcuts. Each link is
            labelled by domain (Govt website / Official body / Non-gov — verify domain); this
            site never collects or stores sensitive government documents.
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          id="portal-category-tabs"
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
        >
          {PORTAL_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={isActive}
                className={`px-4 py-1.5 rounded-full text-[12.5px] font-bold transition-all border ${
                  isActive
                    ? "bg-[#10B981] text-white border-[#10B981] shadow-[0_2px_8px_rgba(16,185,129,0.25)]"
                    : "bg-white text-[#475569] border-[#E2E8F0] hover:bg-[#ECFDF5] hover:border-[#A7F3D0] hover:text-[#059669]"
                }`}
              >
                {TAB_ICONS[tab.id]} {tab.label} ({tabCount(tab.id)})
              </button>
            );
          })}
        </div>

        {/* 4-Column Portal Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filteredPortals.map((portal) => (
            <button
              key={portal.id}
              type="button"
              onClick={() => setSelectedPortal(portal)}
              className="text-left bg-white border border-[#E2E8F0] hover:border-[#10B981] hover:bg-[#F0FDF4] rounded-[14px] px-4 py-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_18px_-2px_rgba(16,185,129,0.16)] hover:-translate-y-0.5 transition-all flex items-center justify-between gap-2.5 cursor-pointer min-h-[74px]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="w-10 h-10 rounded-[12px] text-white flex items-center justify-center shrink-0 shadow-xs"
                  style={{ backgroundColor: portal.iconBg }}
                  aria-hidden="true"
                >
                  <PortalIcon id={portal.id} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[13.5px] font-bold text-[#0F172A] truncate">
                    {portal.title}
                  </h3>
                  <div className="text-[11px] font-semibold text-[#059669] truncate">
                    {portal.subtitle}
                  </div>
                  <p className="text-[11px] text-[#64748B] truncate mt-0.5">
                    {portal.short_desc}
                  </p>
                </div>
              </div>

              <span className="shrink-0 text-[11px] font-semibold text-[#059669] whitespace-nowrap">
                {portal.sublinks.length} Links →
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Why Indian Cyber Cafés & Xerox Desks Trust Cyber Cafe Tools */}
      <section className="max-w-[1250px] mx-auto px-4 sm:px-6 py-4">
        <div className="bg-gradient-to-br from-[#F8FAFC] via-white to-[#ECFDF5]/45 border border-[#E2E8F0] rounded-[20px] p-6 sm:p-10 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.04)]">
          <div className="max-w-4xl mx-auto space-y-7">
            <div className="text-center space-y-2.5">
              <div className="text-[12px] font-bold text-[#0F172A]">
                ⚡ India&apos;s #1 Print &amp; Cyber Café Suite
              </div>
              <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#0F172A] tracking-tight">
                Why Indian Cyber Cafés &amp; Xerox Desks Trust{" "}
                <span className="text-[#059669]">Cyber Cafe Tools</span>
              </h2>
              <p className="text-[13.5px] sm:text-[14.5px] text-[#475569] leading-relaxed">
                <strong>Cyber Cafe Tools</strong> is India&apos;s premier browser-based counter
                software engineered specifically for Cyber Café operators, CSC Jan Seva Kendra VLEs,
                and DTP photo printing shops. Experience instant, mathematical millimeter-accurate
                prints with zero software installation and 100% private in-browser image processing.
              </p>
            </div>

            {/* 2x2 Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white border border-[#E2E8F0] hover:border-[#6EE7B7] rounded-[14px] p-5 shadow-xs hover:shadow-md transition-all">
                <span className="w-11 h-11 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0]/80 text-[#059669] flex items-center justify-center mb-3">
                  <Camera className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="text-[15.5px] font-bold text-[#0F172A] mb-1.5">
                  1-Click Passport &amp; Stamp Photo Presets
                </h3>
                <p className="text-[13px] text-[#475569] leading-relaxed">
                  Say goodbye to slow manual Photoshop cropping. With our{" "}
                  <Link
                    href="/tools/passport-photo-maker"
                    className="text-[#10B981] font-semibold underline"
                  >
                    Passport Photo Maker
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/tools/4x6-photo-print"
                    className="text-[#10B981] font-semibold underline"
                  >
                    4×6 Photo Print
                  </Link>{" "}
                  tools, arrange 6, 8, 12, or 16 passport copies on 4×6 photo paper with millimeter
                  crop marks calibrated for Epson, Canon, and HP inkjet printers.
                </p>
              </div>

              <div className="bg-white border border-[#E2E8F0] hover:border-[#6EE7B7] rounded-[14px] p-5 shadow-xs hover:shadow-md transition-all">
                <span className="w-11 h-11 rounded-[12px] bg-[#F0FDFA] border border-[#99F6E4]/80 text-[#0D9488] flex items-center justify-center mb-3">
                  <CreditCard className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="text-[15.5px] font-bold text-[#0F172A] mb-1.5">
                  PVC &amp; Smart ID Card Scanner Engine
                </h3>
                <p className="text-[13px] text-[#475569] leading-relaxed">
                  Straighten tilted WhatsApp photos of Aadhaar, Voter, or PAN cards into crisp
                  front-and-back PVC sheets using{" "}
                  <Link
                    href="/tools/smart-id-card-scanner"
                    className="text-[#10B981] font-semibold underline"
                  >
                    Smart ID Card Scanner &amp; Print
                  </Link>
                  . Automatic 4-corner perspective correction delivers flat, high-contrast,
                  laminated-ready prints in under 3 seconds.
                </p>
              </div>

              <div className="bg-white border border-[#E2E8F0] hover:border-[#6EE7B7] rounded-[14px] p-5 shadow-xs hover:shadow-md transition-all">
                <span className="w-11 h-11 rounded-[12px] bg-[#EFF6FF] border border-[#BFDBFE]/80 text-[#2563EB] flex items-center justify-center mb-3">
                  <Zap className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="text-[15.5px] font-bold text-[#0F172A] mb-1.5">
                  Counter UPI QR Standee &amp; Tent Cards
                </h3>
                <p className="text-[13px] text-[#475569] leading-relaxed">
                  Generate NPCI-standard tabletop payment badges in seconds. The{" "}
                  <Link href="/payment-qr" className="text-[#10B981] font-semibold underline">
                    UPI QR Code Generator
                  </Link>{" "}
                  creates official Jan Seva Kendra and shop standees with your shop branding, VLE ID,
                  and 2-on-1 A4 cutting sheets ready for counter display.
                </p>
              </div>

              <div className="bg-white border border-[#E2E8F0] hover:border-[#6EE7B7] rounded-[14px] p-5 shadow-xs hover:shadow-md transition-all">
                <span className="w-11 h-11 rounded-[12px] bg-[#EEF2FF] border border-[#C7D2FE]/80 text-[#4F46E5] flex items-center justify-center mb-3">
                  <FileCheck2 className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="text-[15.5px] font-bold text-[#0F172A] mb-1.5">
                  Job Exam Resizer &amp; Biodata Maker
                </h3>
                <p className="text-[13px] text-[#475569] leading-relaxed">
                  Instantly format employment profiles with our{" "}
                  <Link
                    href="/tools/cv-resume-maker"
                    className="text-[#10B981] font-semibold underline"
                  >
                    Personal Biodata Maker
                  </Link>
                  , or compress photos &amp; signatures to exact government portal requirements
                  (SSC, UPSC, Police, IBPS 20 KB–50 KB) without losing quality.
                </p>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-white border border-[#E2E8F0] rounded-[14px] p-6 shadow-xs overflow-x-auto">
              <h3 className="text-sm font-bold text-[#0F172A] text-center mb-4">
                Manual Desktop Software vs. Cyber Cafe Tools Cloud Suite
              </h3>
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#1E293B]">
                    <th className="py-3 px-4 font-bold">Workflow Feature</th>
                    <th className="py-3 px-4 font-bold">Manual Photoshop / Word</th>
                    <th className="py-3 px-4 font-bold bg-[#ECFDF5]/70 text-[#047857]">
                      Cyber Cafe Tools
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  <tr>
                    <td className="py-3 px-4 font-medium text-[#1E293B]">
                      4×6 Passport Photo Layout
                    </td>
                    <td className="py-3 px-4 text-[#64748B]">
                      3–5 minutes manual guides &amp; spacing
                    </td>
                    <td className="py-3 px-4 bg-[#ECFDF5]/35 font-semibold text-[#047857]">
                      1-click automated grid in 2 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-[#1E293B]">
                      WhatsApp Tilted Card Straightening
                    </td>
                    <td className="py-3 px-4 text-[#64748B]">
                      Complex perspective warp &amp; contrast adjust
                    </td>
                    <td className="py-3 px-4 bg-[#ECFDF5]/35 font-semibold text-[#047857]">
                      Auto 4-corner magnetic snap &amp; crop
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-[#1E293B]">
                      Software Installation &amp; Licenses
                    </td>
                    <td className="py-3 px-4 text-[#64748B]">Heavy multi-gigabyte PC software</td>
                    <td className="py-3 px-4 bg-[#ECFDF5]/35 font-semibold text-[#047857]">
                      100% Zero-install browser cloud app
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-[#1E293B]">
                      Customer Data &amp; ID Privacy
                    </td>
                    <td className="py-3 px-4 text-[#64748B]">
                      Unencrypted local temp files on disk
                    </td>
                    <td className="py-3 px-4 bg-[#ECFDF5]/35 font-semibold text-[#047857]">
                      Client-side memory only, zero cloud upload
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="text-center space-y-1">
              <Link
                href="/tools"
                className="inline-block text-sm font-bold text-[#059669] hover:text-[#047857] underline underline-offset-4"
              >
                Explore All {ALL_TOOLS.length} Tools on Cyber Cafe Tools →
              </Link>
              <p className="text-xs text-[#64748B]">
                Fast, secure, and completely calibrated for Indian print shops.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="max-w-[768px] mx-auto px-4 sm:px-6 py-10">
        <div className="text-center mb-7">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            HELP &amp; FREQUENT QUESTIONS
          </span>
          <h2 className="mt-3 text-2xl sm:text-[28px] font-extrabold text-[#0F172A]">
            Frequently Asked Questions
          </h2>
          <p className="mt-1.5 text-[13px] text-[#64748B]">
            Simple answers to common questions for shop owners, students, and everyday customers.
          </p>
        </div>

        <div className="space-y-2.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div
                key={item.id}
                className={`bg-white border rounded-[12px] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all ${
                  isOpen ? "border-[#10B981]" : "border-[#E2E8F0] hover:border-[#6EE7B7]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-3"
                >
                  <span
                    className={`text-[13.5px] font-semibold ${
                      isOpen ? "text-[#065F46]" : "text-[#1E293B]"
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`w-[26px] h-[26px] rounded-full flex items-center justify-center shrink-0 transition-all ${
                      isOpen
                        ? "bg-[#10B981] text-white rotate-180"
                        : "bg-[#F1F5F9] text-[#64748B]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-3 text-[13px] text-[#475569] leading-relaxed border-t border-[#F1F5F9] bg-[#FAFCFB]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#64748B]">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
            Designed exclusively for Indian Cyber Cafes, CSC VLEs &amp; Print Centers
          </span>
          <span>
            Need custom presets?{" "}
            <Link href="/tools" className="text-[#059669] font-bold hover:underline">
              Explore all {ALL_TOOLS.length} tools.
            </Link>
          </span>
        </div>
      </section>

      {/* Portal Sublinks Modal Popup */}
      {selectedPortal && (
        <div
          id="portal-sublinks-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-portal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          onClick={() => setSelectedPortal(null)}
        >
          <div
            className="w-full max-w-[58rem] bg-white rounded-[20px] border border-[#E2E8F0] shadow-2xl overflow-hidden max-h-[88vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-gradient-to-r from-[#F8FAFC] to-[#F0FDFA] border-b border-[#F1F5F9] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="w-11 h-11 rounded-[12px] text-white flex items-center justify-center shrink-0 shadow-xs"
                  style={{ backgroundColor: selectedPortal.iconBg }}
                >
                  <PortalIcon id={selectedPortal.id} />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3
                      id="modal-portal-title"
                      className="text-base font-bold text-[#0F172A] truncate"
                    >
                      {selectedPortal.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]">
                      {selectedPortal.badge}
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] truncate">{selectedPortal.subtitle}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPortal(null)}
                aria-label="Close portal modal"
                className="w-8 h-8 rounded-[10px] border border-[#E2E8F0] bg-white flex items-center justify-center text-[#64748B] hover:text-[#0F172A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto bg-[#FAFBFC]">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-3.5">
                AVAILABLE DIRECT SERVICES &amp; ACTIONS
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {selectedPortal.sublinks.map((sub) => (
                  <a
                    key={sub.title}
                    href={sub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white border border-[#E2E8F0] hover:border-[#10B981] hover:bg-[#F0FDF4] rounded-[14px] p-4 flex flex-col justify-between gap-3 shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_18px_-2px_rgba(16,185,129,0.16)] hover:-translate-y-0.5 transition-all"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 text-[13.5px] font-bold text-[#0F172A] group-hover:text-[#059669]">
                        <span>{sub.title}</span>
                        <ArrowUpRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
                      </div>
                      <p className="text-[12px] text-[#64748B] mt-1.5 leading-relaxed">{sub.desc}</p>
                    </div>
                    <div className="flex items-center justify-between pt-2.5 border-t border-dashed border-[#F1F5F9]">
                      {(() => {
                        const kind = getPortalDomainKind(sub.url);
                        const host = getPortalHostname(sub.url);
                        return (
                          <span
                            title={host}
                            className={`text-[10.5px] font-bold px-2.5 py-1 rounded-[6px] border ${
                              kind === "gov"
                                ? "text-[#047857] bg-[#ECFDF5] border-[#D1FAE5]"
                                : kind === "official-body"
                                ? "text-[#B45309] bg-[#FFFBEB] border-[#FDE68A]"
                                : "text-[#B91C1C] bg-[#FEF2F2] border-[#FECACA]"
                            }`}
                          >
                            {PORTAL_DOMAIN_KIND_LABEL[kind]}
                            {host ? ` · ${host}` : ""}
                          </span>
                        );
                      })()}
                      <span className="text-[11.5px] font-bold px-3 py-1 rounded-[8px] bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] group-hover:bg-[#10B981] group-hover:text-white group-hover:border-[#059669] transition-colors">
                        Open Page ↗
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="px-6 py-3.5 bg-white border-t border-[#F1F5F9] flex items-center justify-between text-xs text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                Check the domain label before entering details on any external site
              </span>
              <button
                type="button"
                onClick={() => setSelectedPortal(null)}
                className="px-4 py-2 rounded-[10px] bg-gradient-to-br from-[#10B981] to-[#059669] hover:from-[#059669] hover:to-[#047857] border border-[#047857] text-white font-bold shadow-xs"
              >
                Done / Close ✓
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy & Data Security Notice Banner */}
      {showCookieNotice && (
        <div className="fixed bottom-16 md:bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-[920px] z-40 no-print">
          <div className="bg-[#0F172A]/95 backdrop-blur-md text-white border border-white/15 rounded-[14px] px-5 py-4 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-xs leading-relaxed text-[#E2E8F0]">
              <strong className="text-white block mb-0.5">
                Privacy &amp; Data Security Notice
              </strong>
              <strong>Zero File Retention:</strong> All documents, PDFs, and photos uploaded for
              processing are held in temporary browser memory and never sent to remote servers.
            </div>
            <button
              type="button"
              onClick={acceptCookies}
              className="shrink-0 px-4 py-2 rounded-[10px] bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition-colors"
            >
              Accept &amp; Continue
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
