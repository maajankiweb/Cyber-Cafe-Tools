"use client";

import Link from "next/link";
import { Star, Clock, X } from "lucide-react";
import { getToolBySlug } from "@/data/tools";
import { usePreferences } from "@/lib/preferences";
import { ToolIcon } from "./ToolIcon";

export function PinnedRecentBar() {
  const { favorites, recent, toggleFavorite, t } = usePreferences();

  const items = Array.from(new Set([...favorites, ...recent]))
    .map((slug) => ({ slug, tool: getToolBySlug(slug), isFav: favorites.includes(slug) }))
    .filter((x): x is { slug: string; tool: NonNullable<typeof x.tool>; isFav: boolean } =>
      Boolean(x.tool)
    )
    .slice(0, 8);

  if (items.length === 0) return null;

  return (
    <section className="max-w-[1250px] mx-auto px-4 sm:px-6 pb-2">
      <div className="bg-white rounded-[14px] border border-[#E2E8F0] px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2.5">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#047857] shrink-0">
          <Star className="w-3.5 h-3.5 fill-[#047857]" />
          <span>{t.favoritesTitle}</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 sm:pb-0">
          {items.map(({ slug, tool, isFav }) => (
            <div
              key={slug}
              className="group inline-flex items-center gap-1.5 shrink-0 rounded-full border border-[#E2E8F0] bg-[#FAFBFD] hover:border-[#10B981] hover:bg-[#ECFDF5] pl-1.5 pr-2 py-1 transition-colors"
            >
              <Link href={`/tools/${slug}`} className="inline-flex items-center gap-1.5">
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: tool.iconBg, color: tool.iconColor }}
                >
                  <ToolIcon name={tool.iconName} className="w-3 h-3" />
                </span>
                <span className="text-[11px] font-semibold text-[#0F172A] max-w-[140px] truncate">
                  {tool.title}
                </span>
              </Link>
              {isFav ? (
                <button
                  type="button"
                  onClick={() => toggleFavorite(slug)}
                  aria-label={`Unpin ${tool.title}`}
                  className="text-[#94A3B8] hover:text-[#DC2626]"
                >
                  <X className="w-3 h-3" />
                </button>
              ) : (
                <Clock className="w-3 h-3 text-[#94A3B8]" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
