"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  AlertTriangle,
  BookOpen,
  Briefcase,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FileCheck,
  FileText,
  FolderKanban,
  Globe,
  GraduationCap,
  HeartHandshake,
  History,
  IdCard,
  Landmark,
  LayoutGrid,
  MapPin,
  MessageCircle,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  ShoppingBasket,
  Star,
  Trash2,
  X,
  Zap,
} from "lucide-react";
import {
  GOV_CATEGORIES,
  GOV_REQUIRED_DOCS,
  GOV_WEBSITES,
  PORTAL_DOMAIN_KIND_LABEL,
  getGovScope,
  getPortalDomainKind,
  getPortalHostname,
  matchesGovSearch,
  type GovCategory,
  type GovCategoryId,
  type GovScope,
  type GovWebsite,
  type RequiredDocChecklist,
} from "@/data/govWebsites";

const FAVORITES_STORAGE_KEY = "gov_all_site_favorites";
const RECENT_STORAGE_KEY = "gov_all_site_recently_visited";
const CUSTOM_PORTALS_STORAGE_KEY = "gov_all_site_custom_portals";
const MAX_RECENT = 50;

type DirectoryTab = "all" | "favorites" | "recently-visited";

interface CustomPortal extends GovWebsite {
  isCustom: true;
}

interface RecentVisitEntry {
  url: string;
  id: string;
  name: string;
  category: string;
  categoryId: GovCategoryId;
  description: string;
  visitedAt: number;
}

const GOV_CATEGORY_IDS = new Set<string>(GOV_CATEGORIES.map((c) => c.id));

function isHttpUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function isValidRecentEntry(value: unknown): value is RecentVisitEntry {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    isHttpUrl(item.url) &&
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.category === "string" &&
    typeof item.categoryId === "string" &&
    GOV_CATEGORY_IDS.has(item.categoryId) &&
    typeof item.visitedAt === "number" &&
    Number.isFinite(item.visitedAt)
  );
}

function isValidCustomPortal(value: unknown): value is CustomPortal {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    item.name.trim().length > 0 &&
    isHttpUrl(item.url) &&
    typeof item.category === "string" &&
    typeof item.categoryId === "string" &&
    GOV_CATEGORY_IDS.has(item.categoryId) &&
    typeof item.description === "string"
  );
}

function normalizeHttpUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed)) return null;
  // Reject javascript:, data:, file:, vbscript: and every other scheme.
  const schemeMatch = trimmed.match(/^([a-z][a-z0-9+.-]*):/i);
  if (schemeMatch && !/^https?$/i.test(schemeMatch[1])) return null;
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProto);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    // Reject embedded credentials (https://gov.in@evil.example phishing shape).
    if (parsed.username || parsed.password) return null;
    if (!parsed.hostname.includes(".") && parsed.hostname !== "localhost") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function formatVisitDateTime(timestamp: number): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(timestamp));
  } catch {
    return new Date(timestamp).toLocaleString();
  }
}

function getWhatsAppShareUrl(name: string, url: string): string {
  const message = `*${name}*\n${url}\nShared via Cyber Cafe Tools`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

function safeReadLocalStorage<T>(key: string, validate: (parsed: unknown) => T): T | null {
  try {
    if (typeof window === "undefined" || !window.localStorage) return null;
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return validate(parsed);
  } catch {
    return null;
  }
}

function safeWriteLocalStorage(key: string, value: unknown): void {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Graceful fallback when localStorage is unavailable or full
  }
}

function DomainKindBadge({ url, isCustom }: { url: string; isCustom?: boolean }) {
  const kind = getPortalDomainKind(url);
  const host = getPortalHostname(url);
  const label = isCustom ? "Custom link — added by you" : PORTAL_DOMAIN_KIND_LABEL[kind];
  const styles = isCustom
    ? "bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]"
    : kind === "gov"
    ? "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]"
    : kind === "official-body"
    ? "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]"
    : "bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]";
  return (
    <span
      className={`mt-2 inline-flex max-w-full items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-bold ${styles}`}
      title={host ? `${label} · ${host}` : label}
    >
      <span className="truncate">
        {label}
        {host ? ` · ${host}` : ""}
      </span>
    </span>
  );
}

function CategoryIcon({
  name,
  className = "w-4 h-4",
}: {
  name: GovCategory["iconName"];
  className?: string;
}) {
  switch (name) {
    case "briefcase":
      return <Briefcase className={className} aria-hidden="true" />;
    case "graduation-cap":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "id-card":
      return <IdCard className={className} aria-hidden="true" />;
    case "file-check":
      return <FileCheck className={className} aria-hidden="true" />;
    case "map-pin":
      return <MapPin className={className} aria-hidden="true" />;
    case "shopping-basket":
      return <ShoppingBasket className={className} aria-hidden="true" />;
    case "book-open":
      return <BookOpen className={className} aria-hidden="true" />;
    case "heart-handshake":
      return <HeartHandshake className={className} aria-hidden="true" />;
    case "car":
      return <Car className={className} aria-hidden="true" />;
    case "landmark":
      return <Landmark className={className} aria-hidden="true" />;
    case "zap":
      return <Zap className={className} aria-hidden="true" />;
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "shield-alert":
      return <ShieldAlert className={className} aria-hidden="true" />;
    case "folder-kanban":
      return <FolderKanban className={className} aria-hidden="true" />;
  }
}

export function GovAllSiteDirectory() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<DirectoryTab>("all");
  const [scopeFilter, setScopeFilter] = useState<GovScope>("all");
  const [selectedCategory, setSelectedCategory] = useState<GovCategoryId | "all">("all");
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [recentVisits, setRecentVisits] = useState<RecentVisitEntry[]>([]);
  const [customPortals, setCustomPortals] = useState<CustomPortal[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [clearModalOpen, setClearModalOpen] = useState(false);
  const [docsModalData, setDocsModalData] = useState<{
    site: Pick<GovWebsite, "id" | "name" | "url" | "category" | "categoryId" | "description">;
    checklist: RequiredDocChecklist;
  } | null>(null);
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [customName, setCustomName] = useState("");
  const [customUrl, setCustomUrl] = useState("");
  const [customCategoryId, setCustomCategoryId] = useState<GovCategoryId>("all-gov-directory");
  const [customDesc, setCustomDesc] = useState("");
  const [customError, setCustomError] = useState<string | null>(null);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showFeedback = (message: string) => {
    setFeedbackMessage(message);
    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = setTimeout(() => {
      setFeedbackMessage(null);
    }, 2200);
  };

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Initialize Favorites, Recently Visited, Custom Portals, and optional ?q= query param safely
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const initialQ = params.get("q");
      if (initialQ) {
        setQuery(initialQ);
      }
    } catch {
      // Ignore URL parsing errors
    }

    const savedCustom = safeReadLocalStorage<CustomPortal[]>(
      CUSTOM_PORTALS_STORAGE_KEY,
      (parsed) => {
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(isValidCustomPortal).map((item) => ({ ...item, isCustom: true }));
      }
    );
    const validCustom = savedCustom ?? [];
    if (savedCustom) {
      setCustomPortals(validCustom);
    }

    const validIds = new Set([
      ...GOV_WEBSITES.map((s) => s.id),
      ...validCustom.map((s) => s.id),
    ]);

    const savedFavs = safeReadLocalStorage<string[]>(FAVORITES_STORAGE_KEY, (parsed) => {
      if (!Array.isArray(parsed)) return [];
      return Array.from(
        new Set(parsed.filter((id): id is string => typeof id === "string" && validIds.has(id)))
      );
    });
    if (savedFavs) {
      setFavoriteIds(savedFavs);
    }

    const savedRecent = safeReadLocalStorage<RecentVisitEntry[]>(RECENT_STORAGE_KEY, (parsed) => {
      if (!Array.isArray(parsed)) return [];
      const seenUrls = new Set<string>();
      const cleaned: RecentVisitEntry[] = [];
      for (const item of parsed) {
        if (!isValidRecentEntry(item)) continue;
        if (seenUrls.has(item.url)) continue;
        seenUrls.add(item.url);
        cleaned.push({
          ...item,
          description: typeof item.description === "string" ? item.description : "",
        });
        if (cleaned.length >= MAX_RECENT) break;
      }
      return cleaned;
    });
    if (savedRecent) {
      setRecentVisits(savedRecent);
    }

    setHydrated(true);
  }, []);

  // Sync Favorites, Recently Visited, and Custom Portals to localStorage
  useEffect(() => {
    if (!hydrated) return;
    safeWriteLocalStorage(FAVORITES_STORAGE_KEY, favoriteIds);
  }, [favoriteIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    safeWriteLocalStorage(RECENT_STORAGE_KEY, recentVisits);
  }, [recentVisits, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    safeWriteLocalStorage(CUSTOM_PORTALS_STORAGE_KEY, customPortals);
  }, [customPortals, hydrated]);

  // Close open modals on Escape
  useEffect(() => {
    if (!clearModalOpen && !docsModalData && !customModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setClearModalOpen(false);
        setDocsModalData(null);
        setCustomModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [clearModalOpen, docsModalData, customModalOpen]);

  const toggleFavorite = (site: Pick<GovWebsite, "id" | "name">) => {
    const isCurrentlyFav = favoriteIds.includes(site.id);
    setFavoriteIds((prev) =>
      isCurrentlyFav ? prev.filter((item) => item !== site.id) : [site.id, ...prev]
    );
    showFeedback(
      isCurrentlyFav
        ? `Removed "${site.name}" from Favorites`
        : `Added "${site.name}" to Favorites`
    );
  };

  const recordVisit = (site: {
    id: string;
    name: string;
    url: string;
    category: string;
    categoryId: GovCategoryId;
    description: string;
  }) => {
    const now = Date.now();
    setRecentVisits((prev) => {
      const withoutDuplicateUrl = prev.filter((entry) => entry.url !== site.url);
      const nextEntry: RecentVisitEntry = {
        url: site.url,
        id: site.id,
        name: site.name,
        category: site.category,
        categoryId: site.categoryId,
        description: site.description,
        visitedAt: now,
      };
      return [nextEntry, ...withoutDuplicateUrl].slice(0, MAX_RECENT);
    });
  };

  const removeRecentVisit = (url: string, name: string) => {
    setRecentVisits((prev) => prev.filter((entry) => entry.url !== url));
    showFeedback(`Removed "${name}" from Recently Visited`);
  };

  const confirmClearHistory = () => {
    setRecentVisits([]);
    setClearModalOpen(false);
    showFeedback("Recently Visited history cleared");
  };

  const copyPortalLink = async (id: string, name: string, url: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement("textarea");
        input.value = url;
        input.setAttribute("readonly", "");
        input.style.position = "absolute";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopiedId(id);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedId(null), 1600);
      showFeedback(`Link copied for "${name}"`);
    } catch {
      showFeedback("Could not copy link");
    }
  };

  const handleAddCustomPortal = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = customName.trim();
    if (!trimmedName) {
      setCustomError("Please enter a portal name.");
      return;
    }
    const normalizedUrl = normalizeHttpUrl(customUrl);
    if (!normalizedUrl) {
      setCustomError("Please enter a valid website URL (e.g. https://example.gov.in).");
      return;
    }
    const stripSlash = (u: string) => u.replace(/\/+$/, "").toLowerCase();
    const duplicate = [...customPortals, ...GOV_WEBSITES].find(
      (site) => stripSlash(site.url) === stripSlash(normalizedUrl)
    );
    if (duplicate) {
      setCustomError(
        `This URL is already listed as "${duplicate.name}". Search for it instead of adding a duplicate.`
      );
      return;
    }
    const categoryObj =
      GOV_CATEGORIES.find((c) => c.id === customCategoryId) ?? GOV_CATEGORIES[0];

    const newPortal: CustomPortal = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: trimmedName,
      url: normalizedUrl,
      category: categoryObj.name,
      categoryId: categoryObj.id,
      description:
        customDesc.trim() || `Custom operator portal added under ${categoryObj.shortName}.`,
      isFavorite: false,
      isCustom: true,
    };

    setCustomPortals((prev) => [newPortal, ...prev]);
    setCustomName("");
    setCustomUrl("");
    setCustomDesc("");
    setCustomError(null);
    setCustomModalOpen(false);
    showFeedback(`Added custom portal "${trimmedName}"`);
  };

  const removeCustomPortal = (id: string, name: string) => {
    setCustomPortals((prev) => prev.filter((p) => p.id !== id));
    setFavoriteIds((prev) => prev.filter((fid) => fid !== id));
    showFeedback(`Deleted custom portal "${name}"`);
  };

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);
  const customIdSet = useMemo(() => new Set(customPortals.map((c) => c.id)), [customPortals]);

  const allWebsites = useMemo(() => {
    const merged: Array<GovWebsite & { isCustom?: boolean }> = [
      ...customPortals,
      ...GOV_WEBSITES,
    ];
    return merged.map((site) => ({
      ...site,
      isFavorite: favoriteSet.has(site.id),
    }));
  }, [customPortals, favoriteSet]);

  const scopeCounts = useMemo(() => {
    let bihar = 0;
    let central = 0;
    for (const site of allWebsites) {
      if (getGovScope(site) === "bihar") bihar += 1;
      else central += 1;
    }
    return { all: allWebsites.length, bihar, central };
  }, [allWebsites]);

  const categoryMap = useMemo(
    () => new Map(GOV_CATEGORIES.map((cat) => [cat.id, cat])),
    []
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    const source =
      activeTab === "all"
        ? allWebsites
        : activeTab === "favorites"
        ? allWebsites.filter((s) => s.isFavorite)
        : recentVisits;

    for (const item of source) {
      if (scopeFilter !== "all" && getGovScope(item) !== scopeFilter) continue;
      counts[item.categoryId] = (counts[item.categoryId] || 0) + 1;
    }
    return counts;
  }, [activeTab, allWebsites, recentVisits, scopeFilter]);

  const filteredSections = useMemo(() => {
    if (activeTab === "recently-visited") return [];

    // Cross-category listings (e.g. DigiLocker under Exams and Identity) stay
    // in the full directory, but identical name+URL cards are collapsed in
    // search results so they do not look like duplicates.
    // Service-specific entries sharing one portal URL (Caste / Income /
    // Residential on RTPS) have different names and are kept.
    const collapseIdentical = query.trim().length > 0;
    const seenNameUrl = new Set<string>();

    return GOV_CATEGORIES.filter(
      (cat) => selectedCategory === "all" || cat.id === selectedCategory
    )
      .map((cat) => {
        const items = allWebsites.filter((site) => {
          if (site.categoryId !== cat.id) return false;
          if (activeTab === "favorites" && !site.isFavorite) return false;
          if (scopeFilter !== "all" && getGovScope(site) !== scopeFilter) return false;
          if (!matchesGovSearch(site, query)) return false;
          if (collapseIdentical) {
            const key = `${site.name.toLowerCase()}|${site.url.toLowerCase()}`;
            if (seenNameUrl.has(key)) return false;
            seenNameUrl.add(key);
          }
          return true;
        });
        return { category: cat, items };
      })
      .filter((section) => section.items.length > 0);
  }, [activeTab, query, selectedCategory, scopeFilter, allWebsites]);

  const filteredRecentVisits = useMemo(() => {
    if (activeTab !== "recently-visited") return [];

    return recentVisits.filter((entry) => {
      if (selectedCategory !== "all" && entry.categoryId !== selectedCategory) return false;
      if (scopeFilter !== "all" && getGovScope(entry) !== scopeFilter) return false;
      return matchesGovSearch(entry, query);
    });
  }, [activeTab, query, selectedCategory, scopeFilter, recentVisits]);

  const totalMatchingCount = useMemo(() => {
    if (activeTab === "recently-visited") return filteredRecentVisits.length;
    return filteredSections.reduce((sum, sec) => sum + sec.items.length, 0);
  }, [activeTab, filteredRecentVisits, filteredSections]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setScopeFilter("all");
  };

  const resetToAllWebsites = () => {
    setQuery("");
    setSelectedCategory("all");
    setScopeFilter("all");
    setActiveTab("all");
  };

  return (
    <div className="space-y-7">
      {/* Hero Banner */}
      <section className="hero-emerald-gradient rounded-[22px] px-5 sm:px-8 py-8 sm:py-10 text-center text-white shadow-[0_10px_25px_-5px_rgba(0,0,0,0.12)]">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[11.5px] font-semibold mb-3">
          <Globe className="w-3.5 h-3.5 text-[#A2F1E6]" aria-hidden="true" />
          <span>{GOV_WEBSITES.length} Indian &amp; Bihar Portal Listings</span>
        </span>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          Government All Websites Directory
        </h1>
        <p className="mt-2.5 text-xs sm:text-sm text-white/95 max-w-2xl mx-auto leading-relaxed">
          Important Indian &amp; Bihar government websites and official-body portals at one
          place. Check the domain label on each card before entering any details.
        </p>

        {/* Prominent Search Bar */}
        <div className="mt-5 max-w-2xl mx-auto bg-white rounded-[16px] p-1.5 pl-3.5 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.12)] border-[1.5px] border-[#10B981]/40 flex items-center gap-2">
          <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#10B981] shrink-0" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search website or service (e.g. RTPS, jati, niwas, rashan, khata, bijli, pension)..."
            aria-label="Search government websites by name or service"
            className="flex-1 min-w-0 text-[13px] sm:text-sm text-[#1E293B] placeholder:text-[#94A3B8] bg-transparent outline-none py-1.5 px-1"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[10px] text-xs font-semibold text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Clear</span>
            </button>
          )}
        </div>

        {/* Summary Stats */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11.5px] font-semibold">
          <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20">
            Total Websites: {allWebsites.length}
          </span>
          <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20">
            Showing: {totalMatchingCount}
          </span>
          <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20">
            Categories: {GOV_CATEGORIES.length}
          </span>
          <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20">
            Favorites: {hydrated ? favoriteIds.length : 0}
          </span>
          <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20">
            Recently Visited: {hydrated ? recentVisits.length : 0}
          </span>
        </div>
      </section>

      {/* Domain trust legend */}
      <p className="text-[11.5px] text-[#475569] leading-relaxed" role="note">
        <strong className="text-[#047857]">Govt website</strong> = gov.in / nic.in / ac.in
        domain. <strong className="text-[#B45309]">Official body</strong> = official
        organisation (e.g. IBPS, SBI, RBI, IRCTC, Bihar Board) on a non-government domain.{" "}
        <strong className="text-[#B91C1C]">Non-gov — verify domain</strong> = not a
        government domain; confirm the address before use.{" "}
        <strong>Custom link</strong> = added by you in this browser, not verified by us.
      </p>

      {/* Primary View Tabs + Scope Toggle + Add Custom Portal */}
      <section
        aria-label="Directory views and scope controls"
        className="bg-white border border-[#E2E8F0] rounded-[16px] p-3 shadow-xs space-y-3"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Website directory tabs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "all"}
              onClick={() => setActiveTab("all")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-[11px] text-xs sm:text-sm font-bold transition-all ${
                activeTab === "all"
                  ? "bg-[#047857] text-white shadow-xs"
                  : "text-[#475569] hover:bg-[#ECFDF5] hover:text-[#047857]"
              }`}
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              <span>All Websites ({allWebsites.length})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "favorites"}
              onClick={() => setActiveTab("favorites")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-[11px] text-xs sm:text-sm font-bold transition-all ${
                activeTab === "favorites"
                  ? "bg-[#D97706] text-white shadow-xs"
                  : "text-[#475569] hover:bg-[#FEF3C7]/60 hover:text-[#B45309]"
              }`}
            >
              <Star
                className={`w-4 h-4 ${
                  activeTab === "favorites" ? "fill-white" : "text-[#F59E0B]"
                }`}
                aria-hidden="true"
              />
              <span>Favorites ({hydrated ? favoriteIds.length : 0})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "recently-visited"}
              onClick={() => setActiveTab("recently-visited")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-[11px] text-xs sm:text-sm font-bold transition-all ${
                activeTab === "recently-visited"
                  ? "bg-[#0F172A] text-white shadow-xs"
                  : "text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              }`}
            >
              <History className="w-4 h-4" aria-hidden="true" />
              <span>Recently Visited ({hydrated ? recentVisits.length : 0})</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Bihar vs Central Scope Toggle */}
            <div
              className="inline-flex items-center p-1 rounded-[11px] bg-[#F1F5F9] border border-[#E2E8F0]"
              role="group"
              aria-label="Filter by government scope"
            >
              <button
                type="button"
                onClick={() => setScopeFilter("all")}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-bold transition-colors ${
                  scopeFilter === "all"
                    ? "bg-white text-[#0F172A] shadow-xs"
                    : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                All ({scopeCounts.all})
              </button>
              <button
                type="button"
                onClick={() => setScopeFilter("bihar")}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-bold transition-colors ${
                  scopeFilter === "bihar"
                    ? "bg-[#047857] text-white shadow-xs"
                    : "text-[#64748B] hover:text-[#047857]"
                }`}
              >
                Bihar Special ({scopeCounts.bihar})
              </button>
              <button
                type="button"
                onClick={() => setScopeFilter("central")}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-bold transition-colors ${
                  scopeFilter === "central"
                    ? "bg-[#1D4ED8] text-white shadow-xs"
                    : "text-[#64748B] hover:text-[#1D4ED8]"
                }`}
              >
                Central Gov ({scopeCounts.central})
              </button>
            </div>

            {/* Add Custom Portal Button */}
            <button
              type="button"
              onClick={() => {
                setCustomError(null);
                setCustomModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#047857] hover:bg-[#059669] text-white text-xs font-bold transition-colors shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Custom Portal</span>
            </button>

            {activeTab === "recently-visited" && recentVisits.length > 0 && (
              <button
                type="button"
                onClick={() => setClearModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-[#FECACA] bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#B91C1C] text-xs font-bold transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear History</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section aria-label="Filter by category" className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-[#0F172A]">Filter by Category</h2>
          {(query || selectedCategory !== "all" || scopeFilter !== "all") && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
              selectedCategory === "all"
                ? "bg-[#047857] text-white border-[#047857] shadow-xs"
                : "bg-white text-[#475569] border-[#E2E8F0] hover:border-[#10B981] hover:text-[#047857]"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Categories</span>
          </button>

          {GOV_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] || 0;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  isActive
                    ? "bg-[#047857] text-white border-[#047857] shadow-xs"
                    : "bg-white text-[#475569] border-[#E2E8F0] hover:border-[#10B981] hover:text-[#047857]"
                }`}
              >
                <CategoryIcon name={cat.iconName} className="w-3.5 h-3.5 shrink-0" />
                <span>{cat.shortName}</span>
                <span
                  className={`text-[10.5px] px-1.5 py-0.2 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-[#F1F5F9] text-[#64748B]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Tab Content */}
      {activeTab === "recently-visited" ? (
        recentVisits.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-[18px] p-10 text-center space-y-3 shadow-xs">
            <div className="w-12 h-12 rounded-full bg-[#F1F5F9] text-[#475569] flex items-center justify-center mx-auto">
              <History className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">
              No Recently Visited Websites
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B] max-w-md mx-auto">
              Click &ldquo;Visit Website&rdquo; on any government portal to automatically track
              your recent visits here (up to {MAX_RECENT} websites).
            </p>
            <button
              type="button"
              onClick={resetToAllWebsites}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#047857] hover:bg-[#059669] text-white text-xs font-bold transition-colors"
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Browse All Websites</span>
            </button>
          </div>
        ) : filteredRecentVisits.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-[18px] p-10 text-center space-y-3 shadow-xs">
            <div className="w-12 h-12 rounded-full bg-[#ECFDF5] text-[#047857] flex items-center justify-center mx-auto">
              <Search className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">
              No matching websites in Recently Visited
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B] max-w-md mx-auto">
              No recent visits matched &ldquo;{query || "your selected filter"}&rdquo;.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#047857] hover:bg-[#059669] text-white text-xs font-bold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Search &amp; Filter</span>
            </button>
          </div>
        ) : (
          <section aria-label="Recently visited websites list" className="space-y-3.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="w-[5px] h-[22px] bg-[#10B981] rounded-full shrink-0"
                  aria-hidden="true"
                />
                <h2 className="text-[18px] sm:text-[20px] font-bold text-[#0F172A]">
                  Recently Visited Websites
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                  {filteredRecentVisits.length}{" "}
                  {filteredRecentVisits.length === 1 ? "Visit" : "Visits"}
                </span>
              </div>
            </div>

            {/* 5 Cards Per Row Grid (Matching Home Page) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
              {filteredRecentVisits.map((entry) => {
                const cat = categoryMap.get(entry.categoryId);
                const isFav = favoriteSet.has(entry.id);
                const stillListed = allWebsites.some((site) => site.id === entry.id);
                const docsChecklist = GOV_REQUIRED_DOCS[entry.id];
                return (
                  <article
                    key={`recent-${entry.url}`}
                    className="group relative bg-white border border-[#E2E8F0] hover:border-[#10B981] hover:bg-[#F0FDF4] rounded-[14px] p-4 pb-4 text-center shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_18px_-2px_rgba(16,185,129,0.16)] hover:-translate-y-0.5 transition-all duration-[180ms] flex flex-col items-center"
                  >
                    {/* Remove button top-left */}
                    <button
                      type="button"
                      onClick={() => removeRecentVisit(entry.url, entry.name)}
                      aria-label={`Remove ${entry.name} from recently visited`}
                      title="Remove from history"
                      className="absolute top-2.5 left-2.5 p-1 rounded-[7px] text-[#94A3B8] hover:text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    {/* Favorite toggle top-right (only while still listed) */}
                    {stillListed && (
                    <button
                      type="button"
                      onClick={() => toggleFavorite({ id: entry.id, name: entry.name })}
                      aria-label={
                        isFav
                          ? `Remove ${entry.name} from favorites`
                          : `Add ${entry.name} to favorites`
                      }
                      aria-pressed={isFav}
                      title={isFav ? "Remove from Favorites" : "Save to Favorites"}
                      className={`absolute top-2.5 right-2.5 p-1 rounded-[7px] transition-all duration-150 active:scale-95 ${
                        isFav
                          ? "text-[#D97706] bg-[#FEF3C7]"
                          : "text-[#94A3B8] hover:text-[#D97706] hover:bg-[#FEF3C7]/60"
                      }`}
                    >
                      <Star
                        className={`w-3.5 h-3.5 transition-transform ${
                          isFav ? "fill-[#D97706] scale-110" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    )}

                    {/* Centered Icon */}
                    <span
                      className="w-11 h-11 rounded-[12px] flex items-center justify-center mt-2 mb-2.5 shrink-0"
                      style={{
                        backgroundColor: cat?.accentBg ?? "#ECFDF5",
                        color: cat?.accentText ?? "#047857",
                      }}
                    >
                      {cat ? (
                        <CategoryIcon name={cat.iconName} className="w-5 h-5" />
                      ) : (
                        <Globe className="w-5 h-5" aria-hidden="true" />
                      )}
                    </span>

                    <h3 className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#047857] transition-colors leading-snug line-clamp-2">
                      {entry.name}
                    </h3>

                    <p className="mt-1 text-[10.5px] font-semibold text-[#64748B] line-clamp-1">
                      {cat?.shortName ?? entry.category}
                    </p>

                    <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-medium text-[#475569] bg-[#F8FAFC] px-2 py-0.5 rounded-full border border-[#E2E8F0]/80">
                      <Clock className="w-3 h-3 text-[#047857] shrink-0" aria-hidden="true" />
                      <span>{formatVisitDateTime(entry.visitedAt)}</span>
                    </div>

                    <DomainKindBadge
                      url={entry.url}
                      isCustom={customIdSet.has(entry.id)}
                    />

                    {docsChecklist && (
                      <button
                        type="button"
                        onClick={() =>
                          setDocsModalData({ site: entry, checklist: docsChecklist })
                        }
                        className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] border border-[#BFDBFE] text-[10.5px] font-bold transition-colors"
                      >
                        <FileText className="w-3 h-3" aria-hidden="true" />
                        <span>Docs Needed</span>
                      </button>
                    )}

                    {/* Action Row: Visit + Copy + WhatsApp */}
                    <div className="mt-auto pt-3 w-full flex items-center gap-1.5">
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => recordVisit(entry)}
                        className="flex-1 min-w-0 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-[9px] bg-[#047857] hover:bg-[#059669] text-white text-[11px] font-bold transition-colors"
                      >
                        <span className="truncate">Visit Website</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => copyPortalLink(entry.id, entry.name, entry.url)}
                        aria-label={`Copy link for ${entry.name}`}
                        title="Copy Link"
                        className="p-1.5 rounded-[9px] border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#475569] hover:text-[#047857] transition-colors shrink-0"
                      >
                        {copiedId === entry.id ? (
                          <Check className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>

                      <a
                        href={getWhatsAppShareUrl(entry.name, entry.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Share ${entry.name} on WhatsApp`}
                        title="Share on WhatsApp"
                        className="p-1.5 rounded-[9px] border border-[#BBF7D0] bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#059669] transition-colors shrink-0"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )
      ) : activeTab === "favorites" && favoriteIds.length === 0 ? (
        <div className="bg-white border border-[#E2E8F0] rounded-[18px] p-10 text-center space-y-3 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#FEF3C7] text-[#D97706] flex items-center justify-center mx-auto">
            <Star className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="text-base font-bold text-[#0F172A]">
            No Favorite Websites Added Yet
          </h3>
          <p className="text-xs sm:text-sm text-[#64748B] max-w-md mx-auto">
            Click the Star icon on any government website card to bookmark it for instant one-click
            access.
          </p>
          <button
            type="button"
            onClick={resetToAllWebsites}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#047857] hover:bg-[#059669] text-white text-xs font-bold transition-colors"
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Browse All Websites</span>
          </button>
        </div>
      ) : filteredSections.length === 0 ? (
        <div className="bg-white border border-[#E2E8F0] rounded-[18px] p-10 text-center space-y-3 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#ECFDF5] text-[#047857] flex items-center justify-center mx-auto">
            <Search className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="text-base font-bold text-[#0F172A]">
            No matching government websites found
          </h3>
          <p className="text-xs sm:text-sm text-[#64748B] max-w-md mx-auto">
            No results matched &ldquo;{query || "your selected filters"}&rdquo;. Try another
            keyword or reset filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#047857] hover:bg-[#059669] text-white text-xs font-bold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Search &amp; Filter</span>
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredSections.map(({ category, items }) => (
            <section
              key={category.id}
              aria-labelledby={`cat-heading-${category.id}`}
              className="space-y-3.5"
            >
              {/* Home-style Section Header */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-[5px] h-[22px] bg-[#10B981] rounded-full shrink-0"
                    aria-hidden="true"
                  />
                  <h2
                    id={`cat-heading-${category.id}`}
                    className="text-[17px] sm:text-[20px] font-bold text-[#0F172A] truncate"
                  >
                    {category.name}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] shrink-0">
                    {items.length} {items.length === 1 ? "Site" : "Sites"}
                  </span>
                </div>
                <span className="hidden md:inline text-[12px] font-medium text-[#64748B] truncate max-w-xs">
                  {category.description}
                </span>
              </div>

              {/* 5 Cards Per Row Grid (Matching Home Page) — Zero Visible URLs */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                {items.map((site) => {
                  const isCustom = customIdSet.has(site.id);
                  const docsChecklist = GOV_REQUIRED_DOCS[site.id];

                  return (
                    <article
                      key={site.id}
                      className="group relative bg-white border border-[#E2E8F0] hover:border-[#10B981] hover:bg-[#F0FDF4] rounded-[14px] p-4 pb-4 text-center shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_18px_-2px_rgba(16,185,129,0.16)] hover:-translate-y-0.5 transition-all duration-[180ms] flex flex-col items-center min-h-[196px]"
                    >
                      {/* Top-left: Custom badge + delete OR Scope pill */}
                      {isCustom ? (
                        <button
                          type="button"
                          onClick={() => removeCustomPortal(site.id, site.name)}
                          aria-label={`Delete custom portal ${site.name}`}
                          title="Delete Custom Portal"
                          className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[6px] bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] text-[9.5px] font-bold hover:bg-[#FEE2E2] transition-colors"
                        >
                          <span>Custom</span>
                          <Trash2 className="w-2.5 h-2.5" aria-hidden="true" />
                        </button>
                      ) : null}

                      {/* Favorite Star Button */}
                      <button
                        type="button"
                        onClick={() => toggleFavorite(site)}
                        aria-label={
                          site.isFavorite
                            ? `Remove ${site.name} from favorites`
                            : `Add ${site.name} to favorites`
                        }
                        aria-pressed={site.isFavorite}
                        title={site.isFavorite ? "Remove from Favorites" : "Save to Favorites"}
                        className={`absolute top-2.5 right-2.5 p-1 rounded-[7px] transition-all duration-150 active:scale-95 ${
                          site.isFavorite
                            ? "text-[#D97706] bg-[#FEF3C7]"
                            : "text-[#94A3B8] hover:text-[#D97706] hover:bg-[#FEF3C7]/60"
                        }`}
                      >
                        <Star
                          className={`w-3.5 h-3.5 transition-transform ${
                            site.isFavorite ? "fill-[#D97706] scale-110" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {/* Centered Category Icon */}
                      <span
                        className="w-11 h-11 rounded-[12px] flex items-center justify-center mt-1 mb-2.5 shrink-0"
                        style={{
                          backgroundColor: category.accentBg,
                          color: category.accentText,
                        }}
                      >
                        <CategoryIcon name={category.iconName} className="w-5 h-5" />
                      </span>

                      {/* Website Name */}
                      <h3 className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#047857] transition-colors leading-snug line-clamp-2">
                        {site.name}
                      </h3>

                      <p className="mt-1 text-[11px] text-[#64748B] leading-snug line-clamp-2">
                        {site.description}
                      </p>

                      <DomainKindBadge url={site.url} isCustom={isCustom} />

                      {/* Docs Needed Badge */}
                      {docsChecklist && (
                        <button
                          type="button"
                          onClick={() =>
                            setDocsModalData({ site, checklist: docsChecklist })
                          }
                          className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] border border-[#BFDBFE] text-[10.5px] font-bold transition-colors"
                        >
                          <FileText className="w-3 h-3" aria-hidden="true" />
                          <span>Docs Needed</span>
                        </button>
                      )}

                      {/* Action Row: Visit + Copy + WhatsApp */}
                      <div className="mt-auto pt-3 w-full flex items-center gap-1.5">
                        <a
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => recordVisit(site)}
                          className="flex-1 min-w-0 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-[9px] bg-[#047857] hover:bg-[#059669] text-white text-[11px] font-bold transition-colors"
                        >
                          <span className="truncate">Visit Website</span>
                          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          onClick={() => copyPortalLink(site.id, site.name, site.url)}
                          aria-label={`Copy link for ${site.name}`}
                          title="Copy Link"
                          className="p-1.5 rounded-[9px] border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#475569] hover:text-[#047857] transition-colors shrink-0"
                        >
                          {copiedId === site.id ? (
                            <Check className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </button>

                        <a
                          href={getWhatsAppShareUrl(site.name, site.url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Share ${site.name} on WhatsApp`}
                          title="Share on WhatsApp"
                          className="p-1.5 rounded-[9px] border border-[#BBF7D0] bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#059669] transition-colors shrink-0"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Required Documents Checklist Modal */}
      {docsModalData && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="docs-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setDocsModalData(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-[18px] border border-[#E2E8F0] shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-[12px] bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                    Customer Document Checklist
                  </span>
                  <h3 id="docs-modal-title" className="text-base font-bold text-[#0F172A]">
                    {docsModalData.checklist.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDocsModalData(null)}
                aria-label="Close checklist modal"
                className="p-1 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ul className="space-y-2 bg-[#FAFBFD] border border-[#E2E8F0] rounded-[14px] p-4">
              {docsModalData.checklist.docs.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1E293B]">
                  <CheckCircle2
                    className="w-4 h-4 text-[#059669] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>

            <p className="text-[11px] text-[#64748B] leading-relaxed">
              Indicative checklist only — document, size and fee requirements change.
              Confirm the current requirements on the official portal before applying.
            </p>

            {docsModalData.checklist.note && (
              <p className="text-xs text-[#B45309] bg-[#FFFBEB] border border-[#FDE68A] rounded-[10px] px-3 py-2">
                <strong>Operator Note:</strong> {docsModalData.checklist.note}
              </p>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setDocsModalData(null)}
                className="px-4 py-2 rounded-[10px] border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-bold text-[#475569] transition-colors"
              >
                Close
              </button>
              <a
                href={docsModalData.site.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  recordVisit(docsModalData.site);
                  setDocsModalData(null);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#047857] hover:bg-[#059669] text-white text-xs font-bold transition-colors"
              >
                <span>Open Portal</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Add Custom Portal Modal */}
      {customModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="custom-portal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setCustomModalOpen(false)}
        >
          <form
            onSubmit={handleAddCustomPortal}
            className="w-full max-w-md bg-white rounded-[18px] border border-[#E2E8F0] shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 id="custom-portal-title" className="text-base font-bold text-[#0F172A]">
                  Add Custom Portal
                </h3>
                <p className="text-xs text-[#64748B]">
                  Save your local university, district, or counter portal in this browser.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCustomModalOpen(false)}
                aria-label="Close add custom portal modal"
                className="p-1 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {customError && (
              <div className="text-xs font-semibold text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-[10px] px-3 py-2">
                {customError}
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label
                  htmlFor="custom-portal-name"
                  className="block text-xs font-bold text-[#0F172A] mb-1"
                >
                  Portal Name *
                </label>
                <input
                  id="custom-portal-name"
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g. Patliputra University Portal"
                  autoFocus
                  className="w-full px-3 py-2 rounded-[10px] border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] outline-none focus:border-[#047857]"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="custom-portal-url"
                  className="block text-xs font-bold text-[#0F172A] mb-1"
                >
                  Website URL *
                </label>
                <input
                  id="custom-portal-url"
                  type="text"
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  placeholder="e.g. https://ppup.ac.in/"
                  inputMode="url"
                  autoComplete="off"
                  className="w-full px-3 py-2 rounded-[10px] border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] outline-none focus:border-[#047857]"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="custom-portal-category"
                  className="block text-xs font-bold text-[#0F172A] mb-1"
                >
                  Category
                </label>
                <select
                  id="custom-portal-category"
                  value={customCategoryId}
                  onChange={(e) => setCustomCategoryId(e.target.value as GovCategoryId)}
                  className="w-full px-3 py-2 rounded-[10px] border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] bg-white outline-none focus:border-[#047857]"
                >
                  {GOV_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="custom-portal-desc"
                  className="block text-xs font-bold text-[#0F172A] mb-1"
                >
                  Short Description (optional)
                </label>
                <input
                  id="custom-portal-desc"
                  type="text"
                  value={customDesc}
                  onChange={(e) => setCustomDesc(e.target.value)}
                  placeholder="e.g. UG/PG admission, exam form & admit card"
                  className="w-full px-3 py-2 rounded-[10px] border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] outline-none focus:border-[#047857]"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setCustomModalOpen(false)}
                className="px-4 py-2 rounded-[10px] border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-bold text-[#475569] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#047857] hover:bg-[#059669] text-white text-xs font-bold transition-colors"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Save Portal</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Clear History Confirmation Modal */}
      {clearModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="clear-history-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setClearModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-[18px] border border-[#E2E8F0] shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-full bg-[#FEF2F2] text-[#B91C1C] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <h3 id="clear-history-title" className="text-base font-bold text-[#0F172A]">
                  Clear Recently Visited History?
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  This will remove all {recentVisits.length} recently visited website entries from
                  your browser history. Your Favorites will not be affected.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setClearModalOpen(false)}
                className="px-4 py-2 rounded-[10px] border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-bold text-[#475569] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmClearHistory}
                className="px-4 py-2 rounded-[10px] bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold transition-colors"
              >
                Yes, Clear History
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Smooth Visual Feedback Toast */}
      {feedbackMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#0F172A] text-white text-xs font-semibold shadow-lg border border-white/10"
        >
          {feedbackMessage}
        </div>
      )}
    </div>
  );
}
