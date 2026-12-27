import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { ALL_TOOLS, TOOL_CATEGORIES, getToolBySlug } from "@/data/tools";
import { TOOL_PAGE_CUSTOM_CONTENT } from "@/data/toolPageContent";
import { ToolPageShell } from "@/components/ToolPageShell";
import { ToolWorkspace } from "@/components/ToolWorkspace";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return ALL_TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return { title: "Tool Not Found" };
  const custom = TOOL_PAGE_CUSTOM_CONTENT[tool.slug];
  const title = `${custom?.h1 ?? tool.title} — Free Online Tool`;
  const description = (custom?.subtitle ?? tool.description).slice(0, 300);
  const url = `${SITE_URL}/tools/${tool.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Cyber Cafe Tools",
      title: `${title} | Cyber Cafe Tools`,
      description,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Cyber Cafe Tools`,
      description,
    },
  };
}

export default async function ToolWorkspacePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const category = TOOL_CATEGORIES.find((c) => c.id === tool.categoryId);
  const relatedTools = (category?.tools || ALL_TOOLS)
    .filter((t) => t.slug !== tool.slug)
    .slice(0, 6);
  const custom = TOOL_PAGE_CUSTOM_CONTENT[tool.slug];
  const pageUrl = `${SITE_URL}/tools/${tool.slug}`;

  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: custom?.h1 ?? tool.title,
      description: custom?.subtitle ?? tool.description,
      url: pageUrl,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any (web browser)",
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "All Tools", item: `${SITE_URL}/tools` },
        { "@type": "ListItem", position: 3, name: tool.title, item: pageUrl },
      ],
    },
  ];
  if (custom?.faqs?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: custom.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface-subtle)]">
      <Navbar />
      <main className="flex-1 max-w-[1250px] w-full mx-auto px-4 sm:px-6 py-8 space-y-10">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <nav aria-label="Breadcrumb" className="no-print -mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-[12px] font-semibold text-[var(--color-text-secondary)]">
            <li>
              <Link href="/" className="hover:text-[var(--color-accent)]">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/tools" className="hover:text-[var(--color-accent)]">All Tools</Link>
            </li>
            {category && (
              <>
                <li aria-hidden="true">/</li>
                <li>{category.title}</li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[var(--color-text-primary)]">
              {tool.title}
            </li>
          </ol>
        </nav>
        <ToolPageShell
          tool={tool}
          categoryTitle={category?.title}
          relatedTools={relatedTools}
        >
          <ToolWorkspace tool={tool} />
        </ToolPageShell>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
