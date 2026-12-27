import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { HomeClient } from "@/components/HomeClient";
import { SITE_URL } from "@/lib/site";
import { GOV_WEBSITES } from "@/data/govWebsites";


export const metadata: Metadata = {
  title: "Cyber Cafe Tools — Smart Print, Bihar Portals & Indian Cyber Cafe Utilities",
  description:
    `All-in-one Cyber Cafe & CSC toolkit: passport photo maker, Aadhaar PVC crop, PDF tools, Bihar RTPS, Bihar Bhumi, Smart PDS Ration Card, and ${GOV_WEBSITES.length} government & official-body portal listings.`,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: `${SITE_URL}/`,
    title: "Cyber Cafe Tools — Smart Print, Bihar Portals & Indian Cyber Cafe Utilities",
    description:
      "All-in-one Cyber Cafe & CSC toolkit: passport photo maker, Aadhaar PVC crop, PDF tools, and direct Bihar & Central Government portals.",
  },
};

export default function HomePage() {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Cyber Cafe Tools",
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/gov-all-site?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <Navbar />
      <HomeClient />
      <Footer />
      <FloatingButtons />
    </div>
  );
}
