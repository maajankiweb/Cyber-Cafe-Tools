"use client";

import { useEffect } from "react";
import { Star } from "lucide-react";
import { usePreferences } from "@/lib/preferences";

export function ToolVisitTracker({ slug }: { slug: string }) {
  const { recordRecent, isFavorite, toggleFavorite } = usePreferences();
  const pinned = isFavorite(slug);

  useEffect(() => {
    recordRecent(slug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(slug)}
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border transition-colors no-print ${
        pinned
          ? "bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]"
          : "bg-white text-[#475569] border-[#E2E8F0] hover:border-[#047857] hover:text-[#047857]"
      }`}
    >
      <Star className={`w-3.5 h-3.5 ${pinned ? "fill-[#D97706] text-[#D97706]" : ""}`} />
      <span>{pinned ? "Pinned" : "Pin Tool"}</span>
    </button>
  );
}
