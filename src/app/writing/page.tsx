import type { Metadata } from "next";
import Script from "next/script";
import { site } from "@/lib/site";
import { getAllWritingAsync } from "@/lib/writing";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";
import { WritingHubClient } from "@/components/writing/WritingHubClient";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Writing — Essays, Fiction & Poetry",
  description:
    "Published writing by Tomiwa Philip: deep technical essays on production AI, RAG evals, and stablecoin settlement alongside original short fiction and poetry.",
  alternates: {
    canonical: `${site.url}/writing`,
    types: { "application/rss+xml": `${site.url}/feed.xml` },
  },
  openGraph: {
    type: "website",
    url: `${site.url}/writing`,
    title: `Writing — Essays, Fiction & Poetry · ${site.name}`,
    description:
      "Technical essays on production AI & Web3 alongside original short fiction and poetry.",
    images: ["/opengraph-image"],
  },
};

export default async function WritingIndexPage() {
  const posts = await getAllWritingAsync();
  const counts = {
    all: posts.length,
    essay: posts.filter((w) => w.kind === "essay").length,
    fiction: posts.filter((w) => w.kind === "fiction").length,
    poetry: posts.filter((w) => w.kind === "poetry").length,
  };

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${site.fullName} — Essays, Fiction & Poetry`,
    url: `${site.url}/writing`,
    description: metadata.description,
    author: { "@type": "Person", name: site.fullName, url: site.url },
    blogPost: posts.map((p) => ({
      "@type": p.kind === "fiction" ? "ShortStory" : p.kind === "poetry" ? "CreativeWork" : "BlogPosting",
      headline: p.title,
      description: p.blurb,
      datePublished: `${p.date.length === 7 ? `${p.date}-01` : p.date}`,
      url: `${site.url}/writing/${p.slug}`,
    })),
  };

  return (
    <>
      <Nav />
      <main id="main" className="relative px-[var(--gutter)] pt-32 md:pt-40 pb-24">
        <div className="max-w-[var(--max)] mx-auto">
          <header className="mb-12 grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow text-[var(--accent)] mb-4">
                Reading Room · {counts.essay} Essays · {counts.fiction} Fiction · {counts.poetry} Poetry
              </p>
              <h1 className="h-display text-4xl sm:text-6xl md:text-7xl leading-[0.94] mb-5">
                Essays,{" "}
                <span className="font-serif-italic text-[var(--accent-warm)]">
                  fiction &amp; poetry
                </span>
                .
              </h1>
              <p className="text-[var(--fg-dim)] text-base md:text-xl leading-relaxed max-w-2xl prose-copy">
                Technical field reports on AI systems, reinforcement learning, and
                settlement rails — sitting beside short stories and verse written
                between builds.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2.5">
              <a
                href={site.socials.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--line-strong)] bg-[var(--bg-2)] font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                Medium ↗
              </a>
              <a
                href="/feed.xml"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--line-strong)] font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--fg-dim)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                RSS Feed ↗
              </a>
            </div>
          </header>

          <WritingHubClient posts={posts} />
        </div>
      </main>
      <Footer />
      <Script
        id="ld-writing-blog"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
    </>
  );
}
