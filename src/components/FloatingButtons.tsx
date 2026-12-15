"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";

export function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector(".hero-emerald-gradient");
      const threshold = hero ? hero.getBoundingClientRect().height + 40 : 360;
      setShowScrollTop(window.scrollY > Math.max(280, threshold));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-[72px] md:bottom-5 right-4 md:right-5 z-40 flex flex-col gap-2.5 no-print">
      <a
        href="https://wa.me/919471273041"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Support (+91 94712 73041)"
        title="WhatsApp Support (+91 94712 73041)"
        className="w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_8px_24px_0_rgba(37,211,102,0.45)] flex items-center justify-center transition-transform duration-[180ms] hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
      </a>
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Scroll to top"
          className="w-11 h-11 rounded-full bg-[#047857] hover:bg-[#065F46] text-white shadow-lg flex items-center justify-center transition-all hover:scale-105"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
