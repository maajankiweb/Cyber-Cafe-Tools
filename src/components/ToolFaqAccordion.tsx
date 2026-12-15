"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface ToolFaqItem {
  q: string;
  a: string;
}

export function ToolFaqAccordion({ items }: { items: ToolFaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto space-y-2.5">
      {items.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={faq.q}
            className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-md)] overflow-hidden"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-[var(--color-surface-subtle)] transition-colors"
            >
              <span className="text-[13px] font-bold text-[var(--color-text-primary)]">
                {faq.q}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[var(--color-text-muted)] shrink-0 transition-transform duration-[var(--motion-fast)] ${
                  isOpen ? "rotate-180 text-[var(--color-accent)]" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-[12px] text-[var(--color-text-secondary)] leading-relaxed border-t border-[var(--color-border-default)] pt-2.5">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
