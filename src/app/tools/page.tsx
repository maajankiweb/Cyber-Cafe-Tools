"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, X, Zap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { ALL_TOOLS, TOOL_CATEGORIES } from "@/data/tools";
import { ToolIcon } from "@/components/ToolIcon";

export default function AllToolsPage() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string>("all");

  const filteredTools = useMemo(() => {
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const categoryTitle = new Map(TOOL_CATEGORIES.map((c) => [c.id, c.title]));
    return ALL_TOOLS.filter((t) => {
      const catMatch = activeCat === "all" || t.categoryId === activeCat;
      if (!catMatch) return false;
      if (tokens.length === 0) return true;
      const haystack =
        `${t.title} ${t.description} ${t.slug} ${categoryTitle.get(t.categoryId) ?? ""}`.toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    });
  }, [query, activeCat]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface-subtle)]">
      <Navbar />
      <main className="flex-1 max-w-[1250px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-7">
        {/* Emerald Hero */}
        <div className="hero-emerald-gradient rounded-[var(--radius-2xl)] px-5 sm:px-8 py-9 sm:py-11 text-center text-[var(--color-on-accent)] shadow-md">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold mb-3">
            <Zap className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Document & Print Arsenal</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            All Cyber Café & Document Print Tools
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-white/95 max-w-2xl mx-auto leading-relaxed">
            High-speed client-side photo arrangers, PDF converters, and ID badge formatters
            designed for cyber cafe counters and daily operations.
          </p>

          <div className="mt-5 max-w-xl mx-auto bg-[var(--color-surface-muted)] rounded-[var(--radius-xl)] p-1.5 pl-3.5 shadow-lg flex items-center gap-2">
            <Search className="w-4 h-4 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${ALL_TOOLS.length} tools by name, category, or workflow keyword...`}
              aria-label="Search tools catalog"
              className="flex-1 min-w-0 text-xs sm:text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] outline-none py-1.5"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear filter"
                className="p-1 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveCat("all")}
              aria-pressed={activeCat === "all"}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                activeCat === "all"
                  ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                  : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)] hover:border-[var(--color-accent)]"
              }`}
            >
              All Tools ({ALL_TOOLS.length})
            </button>
            {TOOL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                aria-pressed={activeCat === cat.id}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                  activeCat === cat.id
                    ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                    : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)] hover:border-[var(--color-accent)]"
                }`}
              >
                {cat.title} ({cat.tools.length})
              </button>
            ))}
          </div>
          <span className="text-xs font-medium text-[var(--color-text-muted)]">
            Showing {filteredTools.length} of {ALL_TOOLS.length} available tools
          </span>
        </div>

        {/* 6-Column Tool Grid */}
        {filteredTools.length === 0 ? (
          <div className="text-center py-12 bg-[var(--color-surface-muted)] rounded-[var(--radius-xl)] border border-[var(--color-border-default)]">
            <p className="text-sm font-bold text-[var(--color-text-primary)]">
              No tools matched &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCat("all");
              }}
              className="mt-3 px-4 py-1.5 rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-on-accent)] text-xs font-semibold"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {filteredTools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group relative flex flex-col items-center text-center rounded-[var(--radius-xl)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] p-4 shadow-[var(--shadow-1)] hover:border-[var(--color-accent)] hover:shadow-md transition-all"
              >
                {tool.badge && (
                  <span className="absolute top-2.5 right-2.5 rounded-full bg-[var(--color-surface-strong)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-accent)]">
                    {tool.badge}
                  </span>
                )}
                <div
                  style={{ backgroundColor: tool.iconBg, color: tool.iconColor }}
                  className="mb-3 flex h-12 w-12 items-center justify-center rounded-[var(--radius-xl)]"
                >
                  <ToolIcon name={tool.iconName} className="h-6 w-6" />
                </div>
                <h2 className="text-xs font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] line-clamp-1">
                  {tool.title}
                </h2>
                <p className="mt-1 text-[11px] text-[var(--color-text-muted)] line-clamp-2 leading-snug">
                  {tool.description}
                </p>
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
