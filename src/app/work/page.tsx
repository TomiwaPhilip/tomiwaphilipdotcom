import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { site } from "@/lib/site";
import { careerCatalogue } from "@/lib/catalogue";
import { missions } from "@/lib/content";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";
import { WorkCatalogueClient } from "@/components/work/WorkCatalogueClient";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const metadata: Metadata = {
  title: "Complete Career Work Catalogue (2017–2026)",
  description: `Full documented engineering catalogue of Tomiwa Philip: ${careerCatalogue.length} verified projects and ${missions.length} flagship case studies across AI/ML, Rust systems, Reinforcement Learning, Web3 settlement, and full-stack product architecture.`,
  alternates: { canonical: `${site.url}/work` },
  openGraph: {
    type: "website",
    url: `${site.url}/work`,
    title: `Complete Career Work Catalogue · ${site.name}`,
    description: `${careerCatalogue.length} documented projects across AI systems, Rust, Reinforcement Learning, Web3 settlement, and product engineering.`,
    images: ["/opengraph-image"],
  },
};

export default function WorkArchivePage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Complete Career Work Catalogue — ${site.fullName}`,
    url: `${site.url}/work`,
    description: metadata.description,
    author: { "@type": "Person", name: site.fullName, url: site.url },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: careerCatalogue.length,
      itemListElement: careerCatalogue.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.title,
        description: item.summary,
        url: item.caseStudySlug
          ? `${site.url}/work/${item.caseStudySlug}`
          : item.repoUrl ?? item.liveUrl ?? `${site.url}/work`,
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Work Catalogue", item: `${site.url}/work` },
    ],
  };

  return (
    <>
      <Nav />
      <main id="main" className="relative px-[var(--gutter)] pt-32 md:pt-40 pb-24">
        <div className="max-w-[var(--max)] mx-auto">
          <div className="mb-12 grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow text-[var(--accent)] mb-4">
                Complete Career Archive · 2017 — 2026
              </p>
              <h1 className="h-display text-4xl sm:text-6xl md:text-7xl leading-[0.94] mb-5">
                Everything I&apos;ve{" "}
                <span className="font-serif-italic text-[var(--accent)]">
                  built &amp; shipped
                </span>
                .
              </h1>
              <p className="text-[var(--fg-dim)] text-base md:text-xl leading-relaxed max-w-2xl prose-copy">
                A complete, searchable catalogue of {careerCatalogue.length} verified
                systems, ventures, organization platforms, and open-source engines —
                from PyTorch Transformers and Rust databases to multi-chain fintech
                infrastructure and national public-health platforms.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <MagneticButton href="/ai" variant="accent">
                AI benchmarks →
              </MagneticButton>
              <Link
                href="/#contact"
                className="inline-flex items-center px-5 py-2.5 rounded-full border border-[var(--line-strong)] text-xs font-mono-tight uppercase tracking-[0.14em] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                Work together
              </Link>
            </div>
          </div>

          <WorkCatalogueClient />
        </div>
      </main>
      <Footer />
      <Script
        id="ld-work-collection"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <Script
        id="ld-work-breadcrumb"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
