"use client";

import { useEffect } from "react";

interface AdSlotProps {
  slotId?: string;
  label?: string;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({
  slotId = "default-banner",
  label = "Sponsored / Ad Space",
  className = "",
}: AdSlotProps) {
  const adClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

  useEffect(() => {
    if (!adClient) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // ignore ad script errors
    }
  }, [adClient, slotId]);

  if (adClient) {
    return (
      <div className={`w-full overflow-hidden rounded-[14px] border border-[#E2E8F0] bg-white p-2 no-print ${className}`}>
        <div className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8] text-center mb-1">
          Advertisement
        </div>
        <ins
          className="adsbygoogle block"
          style={{ display: "block" }}
          data-ad-client={adClient}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`w-full rounded-[14px] border border-dashed border-[#CBD5E1] bg-gradient-to-r from-[#F8FAFC] via-white to-[#F8FAFC] px-4 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left no-print ${className}`}
    >
      <div>
        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#047857] bg-[#ECFDF5] px-2 py-0.5 rounded-full">
          {label}
        </span>
        <p className="text-[12px] text-[#475569] mt-1">
          Promote your printer ink, PVC cards, lamination supplies, or local cyber café services here.
        </p>
      </div>
      <a
        href="/contact"
        className="shrink-0 px-3 py-1.5 rounded-[8px] border border-[#E2E8F0] bg-white hover:bg-[#ECFDF5] hover:border-[#059669] text-[11px] font-semibold text-[#0F172A] hover:text-[#047857] transition-colors"
      >
        Book Ad Slot
      </a>
    </div>
  );
}
