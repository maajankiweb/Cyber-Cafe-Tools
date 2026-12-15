import { QrCode } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { PaymentQrWorkspace } from "@/components/workspaces/PaymentQrWorkspace";

export default function PaymentQrPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD]">
      <Navbar />
      <main className="flex-1 max-w-[1150px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        <div className="hero-emerald-gradient rounded-[22px] px-5 sm:px-8 py-9 text-center text-white shadow-md no-print">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-[11.5px] font-semibold mb-3">
            <QrCode className="w-3.5 h-3.5 text-[#A2F1E6]" aria-hidden="true" />
            <span>Instant Counter QR Tent Card</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            UPI Payment QR Generator
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-white/95 max-w-xl mx-auto leading-relaxed">
            Generate a scannable NPCI-standard UPI QR standee for PhonePe, Google Pay, and Paytm
            ready to print for your cyber café or Xerox counter.
          </p>
        </div>
        <PaymentQrWorkspace />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
