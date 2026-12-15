"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, X, Zap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { ALL_TOOLS, HOME_TOOL_SECTIONS } from "@/data/tools";
import { ToolIcon } from "@/components/ToolIcon";

export default function AllToolsPage() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HOME_TOOL_SECTIONS.filter((sec) => activeCat === "all" || sec.id === activeCat)
      .map((sec) => ({
        ...sec,
        tools: sec.tools.filter(
          (t) =>
            !q ||
            t.title.toLowerCase().includes(q) ||
            t.description.toLowerCase().includes(q) ||
            t.slug.toLowerCase().includes(q)
        ),
      }))
      .filter((sec) => sec.tools.length > 0);
  }, [query, activeCat]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD]">
      <Navbar />
      <main className="flex-1 max-w-[1250px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* Emerald Hero Banner */}
        <div className="hero-emerald-gradient rounded-[22px] px-5 sm:px-8 py-9 sm:py-11 text-center text-white shadow-md">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-[11.5px] font-semibold mb-3">
            <Zap className="w-3.5 h-3.5 text-[#A2F1E6]" aria-hidden="true" />
            <span>{ALL_TOOLS.length}+ Counter-Ready Browser Utilities</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            All Cyber Cafe Tools Catalog
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-white/95 max-w-2xl mx-auto leading-relaxed">
            Pick any tool below to create passport photo sheets, crop PVC &amp; Aadhaar IDs,
            compress exam photos to exact KB limits, or merge PDFs — 100% locally in your browser.
          </p>

          <div className="mt-5 max-w-xl mx-auto bg-white rounded-[14px] p-1.5 pl-3.5 shadow-lg flex items-center gap-2">
            <Search className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter tools by name or task..."
              aria-label="Filter tools catalog"
              className="flex-1 min-w-0 text-xs sm:text-sm text-[#0F172A] placeholder:text-[#94A3B8] outline-none py-1.5"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear filter"
                className="p-1 text-[#64748B] hover:text-[#0F172A]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCat("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
              activeCat === "all"
                ? "bg-[#10B981] text-white border-[#10B981]"
                : "bg-white text-[#475569] border-[#E2E8F0] hover:border-[#10B981] hover:text-[#059669]"
            }`}
          >
            All Categories
          </button>
          {HOME_TOOL_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveCat(sec.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                activeCat === sec.id
                  ? "bg-[#10B981] text-white border-[#10B981]"
                  : "bg-white text-[#475569] border-[#E2E8F0] hover:border-[#10B981] hover:text-[#059669]"
              }`}
            >
              {sec.title}
            </button>
          ))}
        </div>

        {/* Tool Grids */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-[14px] p-10 text-center">
            <p className="text-sm font-bold text-[#0F172A]">No tools found for &ldquo;{query}&rdquo;</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCat("all");
              }}
              className="mt-3 px-4 py-2 rounded-[10px] bg-[#10B981] text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filtered.map((category) => (
            <section key={category.id} className="space-y-3.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-[5px] h-[22px] bg-[#10B981] rounded-full" aria-hidden="true" />
                  <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">{category.title}</h2>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                    {category.badgeText}
                  </span>
                </div>
                <span className="hidden sm:inline text-xs text-[#64748B]">{category.rightText}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {category.tools.map((tool) => (
                  <Link
                    key={`${category.id}-${tool.title}`}
                    href={`/tools/${tool.slug}`}
                    className="group bg-white border border-[#E2E8F0] hover:border-[#10B981] hover:bg-[#F0FDF4] rounded-[14px] p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:shadow-md transition-all flex items-start gap-3.5"
                  >
                    <div
                      className="w-11 h-11 rounded-[12px] flex items-center justify-center shrink-0"
                      style={{ backgroundColor: tool.iconBg, color: tool.iconColor }}
                    >
                      <ToolIcon name={tool.iconName} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-[13.5px] font-bold text-[#0F172A] group-hover:text-[#059669] truncate">
                          {tool.title}
                        </h3>
                        <span className="text-[10px] font-bold text-[#059669] bg-[#ECFDF5] px-1.5 py-0.5 rounded shrink-0">
                          ⚡ 1cr
                        </span>
                      </div>
                      <p className="mt-1 text-[12px] text-[#64748B] leading-relaxed">
                        {tool.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))
        )}
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
