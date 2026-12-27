"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, LayoutGrid, Search, QrCode, Phone } from "lucide-react";

export function MobileBottomBar() {
  const pathname = usePathname();
  const router = useRouter();

  const openSearchModal = () => {
    const btn = document.getElementById("search-modal-open-btn");
    if (btn) {
      btn.click();
    } else {
      // Pages without the Navbar search button: fall back to the tools catalog.
      router.push("/tools");
    }
  };

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 h-14 bg-white border-t border-[#E2E8F0] shadow-[0_-2px_12px_rgba(0,0,0,0.08)] flex items-center justify-around px-2 no-print"
    >
      <Link
        href="/"
        className={`flex-1 flex flex-col items-center justify-center py-1 text-[10.5px] font-semibold ${
          pathname === "/" ? "text-[#10B981] font-bold" : "text-[#64748B]"
        }`}
      >
        <Home className="w-5 h-5 mb-0.5" aria-hidden="true" />
        <span>Home</span>
      </Link>

      <Link
        href="/tools"
        className={`flex-1 flex flex-col items-center justify-center py-1 text-[10.5px] font-semibold ${
          pathname.startsWith("/tools") ? "text-[#10B981] font-bold" : "text-[#64748B]"
        }`}
      >
        <LayoutGrid className="w-5 h-5 mb-0.5" aria-hidden="true" />
        <span>Tools</span>
      </Link>

      <button
        type="button"
        onClick={openSearchModal}
        aria-label="Search tools"
        className="flex-1 flex flex-col items-center justify-center text-[10.5px] font-semibold text-[#64748B]"
      >
        <span className="w-10 h-10 -mt-4 mb-0.5 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] text-white border-2 border-white shadow-[0_4px_12px_rgba(16,185,129,0.35)] flex items-center justify-center">
          <Search className="w-4 h-4" aria-hidden="true" />
        </span>
        <span>Search</span>
      </button>

      <Link
        href="/payment-qr"
        className={`flex-1 flex flex-col items-center justify-center py-1 text-[10.5px] font-semibold ${
          pathname === "/payment-qr" ? "text-[#10B981] font-bold" : "text-[#64748B]"
        }`}
      >
        <QrCode className="w-5 h-5 mb-0.5" aria-hidden="true" />
        <span>Pay QR</span>
      </Link>

      <Link
        href="/contact"
        className={`flex-1 flex flex-col items-center justify-center py-1 text-[10.5px] font-semibold ${
          pathname === "/contact" ? "text-[#10B981] font-bold" : "text-[#64748B]"
        }`}
      >
        <Phone className="w-5 h-5 mb-0.5" aria-hidden="true" />
        <span>Support</span>
      </Link>
    </nav>
  );
}
