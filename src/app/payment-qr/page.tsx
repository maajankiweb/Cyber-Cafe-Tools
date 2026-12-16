import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { ToolPageShell } from "@/components/ToolPageShell";
import { PaymentQrWorkspace } from "@/components/workspaces/PaymentQrWorkspace";
import { ALL_TOOLS, TOOL_CATEGORIES, getToolBySlug } from "@/data/tools";

export const metadata: Metadata = {
  title: "UPI QR Code Generator",
  description:
    "Generate stylish UPI payment QR codes with customizable amounts, templates, and 300 DPI A4 standee printing.",
};

export default function PaymentQrPage() {
  const tool = getToolBySlug("upi-qr-code-generator");
  if (!tool) notFound();

  const category = TOOL_CATEGORIES.find((c) => c.id === tool.categoryId);
  const relatedTools = (category?.tools || ALL_TOOLS)
    .filter((t) => t.slug !== tool.slug)
    .slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface-subtle)]">
      <Navbar />
      <main className="flex-1 max-w-[1250px] w-full mx-auto px-4 sm:px-6 py-8 space-y-10">
        <ToolPageShell
          tool={tool}
          categoryTitle={category?.title ?? "Utilities"}
          relatedTools={relatedTools}
        >
          <PaymentQrWorkspace />
        </ToolPageShell>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
