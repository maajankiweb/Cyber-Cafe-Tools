import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { GovAllSiteDirectory } from "@/components/GovAllSiteDirectory";
import { AdSlot } from "@/components/AdSlot";
import { GOV_CATEGORIES, GOV_WEBSITES } from "@/data/govWebsites";
import { ALL_TOOLS } from "@/data/tools";
import { SITE_URL } from "@/lib/site";


export const metadata: Metadata = {
  title: "Gov All Site — Indian & Bihar Government Websites Directory",
  description:
    `Access ${GOV_WEBSITES.length} Indian & Bihar government and official-body portal listings in one place: Bihar RTPS, Bihar Bhumi Jamabandi, Smart PDS Ration Card, Aadhaar, PAN, SSC, BPSC, Scholarships & CSC portals.`,
  keywords: [
    "gov all site",
    "all government websites directory",
    "bihar government websites list",
    "bihar rtps serviceplus",
    "bihar bhumi jamabandi",
    "bihar ration card smart pds",
    "epds bihar",
    "aadhaar pan voter id portal",
    "csc digital seva portal",
    "cyber cafe government links",
    "sspmis bihar pension",
    "bihar post matric scholarship",
    "bihar me jati aay niwas kaise banwaye",
    "bihar jamabandi apna khata khesra",
    "bihar ration card list check",
    "bihar bijli bill check nbpdcl sbpdcl",
    "bihar pension status sspmis",
  ],
  alternates: {
    canonical: "/gov-all-site",
  },
  openGraph: {
    url: `${SITE_URL}/gov-all-site`,
    type: "website",
    title: "Gov All Site — Indian & Bihar Government Websites Directory",
    description:
      "All important Indian & Bihar Government websites at one place for Cyber Cafes, CSC Centers & citizens.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gov All Site — Indian & Bihar Government Websites Directory",
    description:
      `${GOV_WEBSITES.length} Indian & Bihar government and official-body portal listings organized across ${GOV_CATEGORIES.length} categories with instant search & favorites.`,
  },
};

const GOV_FAQS = [
  {
    question: "Bihar me Jati, Aay, Niwas (Caste, Income, Residence) certificate kaise banwaye?",
    answer:
      "Bihar me Jati (Caste), Aay (Income), Niwas (Residential), EWS aur Non-Creamy Layer (NCL) certificate online apply aur download karne ke liye Bihar RTPS / ServicePlus portal (serviceonline.bihar.gov.in) ka upyog karein.",
  },
  {
    question: "Bihar Jamabandi, Apna Khata aur Khesra (Land Record) online kaise dekhe?",
    answer:
      "Bihar Bhumi portal (biharbhumi.bihar.gov.in) par jakar aap Jamabandi Panji-2, Apna Khata, Dakhil Kharij (Mutation) status aur online Bhu-Lagan rasid dekh aur print kar sakte hain. Plot map ke liye Bhu Naksha Bihar (bhunaksha.bihar.gov.in) kholein.",
  },
  {
    question: "Bihar Ration Card list (RCMS), status aur e-KYC kaise check kare?",
    answer:
      "Bihar Ration Card ki nayi list, RCMS report, aur Aadhaar seeding/e-KYC status check karne ke liye Smart PDS 2.0 portal (br.smartpds.nic.in) ya AePDS Bihar (epos.bihar.gov.in) ka upyog karein. Kisi bhi non-government domain par details daalne se pehle address dhyan se verify karein.",
  },
  {
    question: "Bihar Vriddhjan Pension (SSPMIS), Bijli Bill aur Labour Card kaise check kare?",
    answer:
      "Vriddhjan/Widow/Viklang pension status ke liye SSPMIS Bihar (sspmis.bihar.gov.in), North/South Bihar bijli bill payment ke liye NBPDCL (nbpdcl.co.in) ya SBPDCL (sbpdcl.co.in), aur Shramik card ke liye Bihar BOCW (bocw.bihar.gov.in) portal open karein.",
  },
  {
    question: "How do I apply for Bihar Caste, Income, or Residential Certificate online?",
    answer:
      "Visit Bihar RTPS / ServicePlus (serviceonline.bihar.gov.in) listed under the Bihar RTPS & Certificates category to apply, track status, and download digitally signed certificates.",
  },
  {
    question: "Are Favorites and Recently Visited websites saved automatically?",
    answer:
      "Yes. Your bookmarked Favorites and up to 50 Recently Visited portals are saved locally in your browser's localStorage so they stay available after refreshing.",
  },
];

export default function GovAllSitePage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Government All Websites Directory",
    description:
      "Master directory of official Indian & Bihar Government websites for Cyber Cafes, CSC Centers, and Online Form Centers.",
    url: `${SITE_URL}/gov-all-site`,
    isPartOf: {
      "@type": "WebSite",
      name: "Cyber Cafe Tools",
      url: SITE_URL,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: GOV_CATEGORIES.length,
      itemListElement: GOV_CATEGORIES.map((cat, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: cat.name,
        description: cat.description,
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Gov All Site",
        item: `${SITE_URL}/gov-all-site`,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GOV_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar />
      <main className="flex-1 max-w-[1250px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-10">
        <GovAllSiteDirectory />

        <AdSlot slotId="gov-directory-banner" label="Sponsored / Shop Partner" />

        {/* Semantic SEO Summary & FAQ Section */}
        <section
          aria-labelledby="gov-directory-seo-heading"
          className="bg-white border border-[#E2E8F0] rounded-[18px] p-6 sm:p-8 shadow-xs space-y-6"
        >
          <div className="space-y-2">
            <h2
              id="gov-directory-seo-heading"
              className="text-lg sm:text-xl font-extrabold text-[#0F172A]"
            >
              About India &amp; Bihar Government Websites Directory ({GOV_WEBSITES.length} Portals)
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              This master directory brings together {GOV_WEBSITES.length} Indian and Bihar
              government and official-body portal listings across {GOV_CATEGORIES.length}{" "}
              categories (cards are labelled Govt website, Official body, or Non-gov — verify
              domain) — including{" "}
              <strong>Bihar RTPS / ServicePlus</strong>, <strong>Bihar Bhumi Jamabandi</strong>,{" "}
              <strong>Smart PDS Ration Card</strong>, <strong>UIDAI Aadhaar</strong>,{" "}
              <strong>PAN Card</strong>, <strong>SSC / UPSC / BPSC</strong>,{" "}
              <strong>NTA Exams</strong>, <strong>Post Matric Scholarship</strong>,{" "}
              <strong>SSPMIS Pension</strong>, <strong>Parivahan</strong>, <strong>EPFO</strong>
              , and <strong>CSC Digital Seva</strong>. Need to prepare documents before applying?
              Use our{" "}
              <Link href="/tools" className="text-[#047857] font-semibold hover:underline">
                {ALL_TOOLS.length} Cyber Cafe Photo &amp; PDF Tools
              </Link>{" "}
              or{" "}
              <Link href="/payment-qr" className="text-[#047857] font-semibold hover:underline">
                Counter UPI Payment QR Generator
              </Link>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#F1F5F9]">
            {GOV_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="bg-[#FAFBFD] border border-[#E2E8F0] rounded-[14px] p-4 space-y-1.5"
              >
                <h3 className="text-xs sm:text-sm font-bold text-[#0F172A]">{faq.question}</h3>
                <p className="text-xs text-[#64748B] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
