import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import {
  getAllWriting,
  getAllWritingAsync,
  getWritingBySlugAsync,
  type WritingEntryBlock,
} from "@/lib/writing";
import { site } from "@/lib/site";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ShareWritingBar } from "@/components/writing/ShareWritingBar";
import { WritingEngagement } from "@/components/writing/WritingEngagement";

export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return getAllWriting().map((w) => ({ slug: w.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const w = await getWritingBySlugAsync(slug);
  if (!w) return {};
  return {
    title: w.title,
    description: w.blurb,
    keywords: w.keywords,
    alternates: { canonical: `${site.url}/writing/${w.slug}` },
    openGraph: {
      type: "article",
      url: `${site.url}/writing/${w.slug}`,
      title: `${w.title} · ${site.name}`,
      description: w.blurb,
      images: ["/opengraph-image"],
      publishedTime: w.date.length === 7 ? `${w.date}-01` : w.date,
      tags: w.keywords,
    },
    twitter: {
      card: "summary_large_image",
      title: `${w.title} · ${site.name}`,
      description: w.blurb,
      images: ["/opengraph-image"],
    },
  };
}

function accentFor(kind: string, tag: string) {
  if (kind === "fiction" || kind === "poetry") return "var(--accent-warm)";
  if (tag === "ai") return "var(--accent)";
  if (tag === "web3") return "var(--accent-2-text)";
  return "var(--fg)";
}

function renderBlock(
  block: WritingEntryBlock,
  i: number,
  kind: "essay" | "fiction" | "poetry",
) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          key={i}
          className="h-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.08] mt-14 mb-5 text-[var(--fg)]"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3
          key={i}
          className="font-display text-[clamp(1.2rem,2vw,1.5rem)] leading-[1.2] mt-10 mb-4 text-[var(--fg)]"
        >
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p
          key={i}
          className={
            kind === "fiction"
              ? i === 0
                ? "text-lg md:text-[19px] leading-[1.85] text-[var(--fg-dim)] prose-copy first-letter:font-display first-letter:text-5xl first-letter:text-[var(--accent-warm)] first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85]"
                : "text-lg md:text-[19px] leading-[1.85] text-[var(--fg-dim)] prose-copy"
              : "text-[17px] md:text-[18px] leading-[1.78] text-[var(--fg-dim)] prose-copy"
          }
        >
          {block.text}
        </p>
      );
    case "ul":
      return (
        <ul
          key={i}
          className="list-disc pl-6 space-y-3 text-[17px] md:text-[18px] leading-[1.7] text-[var(--fg-dim)] marker:text-[var(--muted)]"
        >
          {block.items.map((it, j) => (
            <li key={j}>{it}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol
          key={i}
          className="list-decimal pl-6 space-y-3 text-[17px] md:text-[18px] leading-[1.7] text-[var(--fg-dim)] marker:text-[var(--muted)]"
        >
          {block.items.map((it, j) => (
            <li key={j}>{it}</li>
          ))}
        </ol>
      );
    case "quote":
      return (
        <blockquote
          key={i}
          className="font-serif-italic text-[clamp(1.2rem,1.9vw,1.5rem)] leading-[1.45] text-[var(--fg)] my-8 pl-6 border-l-2 border-[var(--accent)]"
        >
          {block.text}
          {block.cite ? (
            <footer className="mt-2 font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--muted)] not-italic">
              — {block.cite}
            </footer>
          ) : null}
        </blockquote>
      );
    case "code":
      return (
        <pre
          key={i}
          className="my-6 p-5 rounded-[var(--radius)] border border-[var(--line)] bg-[var(--bg-elev)] overflow-x-auto text-[13px] leading-[1.6] font-mono-tight text-[var(--fg)]"
        >
          <code>{block.code}</code>
        </pre>
      );
    case "hr":
      return (
        <div
          key={i}
          aria-hidden
          className="my-10 text-center font-mono-tight tracking-[0.6em] text-sm text-[var(--muted)]"
        >
          * * *
        </div>
      );
    case "movement":
      return (
        <h2
          key={i}
          className="font-mono-tight text-sm uppercase tracking-[0.28em] text-[var(--accent-warm)] mt-12 first:mt-0 mb-6 pb-2 border-b border-[var(--line)]"
        >
          {block.text}
        </h2>
      );
    case "stanza":
      return (
        <div
          key={i}
          className="my-8 space-y-1.5 font-display text-xl md:text-2xl leading-[1.6] text-[var(--fg)] tracking-[-0.01em]"
        >
          {block.lines.map((line, lineIdx) => (
            <p key={lineIdx} className="whitespace-pre-wrap">
              {line}
            </p>
          ))}
        </div>
      );
  }
}

export default async function WritingPage({ params }: PageProps) {
  const { slug } = await params;
  const all = await getAllWritingAsync();
  const w = all.find((x) => x.slug === slug);
  if (!w) notFound();

  const idx = all.findIndex((x) => x.slug === w.slug);
  const next = all[(idx + 1) % all.length];
  const color = accentFor(w.kind, w.tag);
  const isPoetry = w.kind === "poetry";
  const isFiction = w.kind === "fiction";

  const wordCount = w.body.reduce((n, b) => {
    if (b.type === "p" || b.type === "h2" || b.type === "h3" || b.type === "quote")
      return n + b.text.split(/\s+/).length;
    if (b.type === "ul" || b.type === "ol")
      return n + b.items.reduce((s, it) => s + it.split(/\s+/).length, 0);
    if (b.type === "stanza")
      return n + b.lines.reduce((s, l) => s + l.split(/\s+/).length, 0);
    return n;
  }, 0);

  const schemaType =
    w.kind === "fiction"
      ? "ShortStory"
      : w.kind === "poetry"
        ? "CreativeWork"
        : "BlogPosting";

  return (
    <>
      <Nav />
      <main id="main" className="relative">
        <article className="relative px-[var(--gutter)] pt-32 md:pt-40 pb-24">
          <div className={isPoetry ? "max-w-[640px] mx-auto" : isFiction ? "max-w-[680px] mx-auto" : "max-w-[760px] mx-auto"}>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
              <Link
                href="/writing"
                className="inline-flex items-center gap-2 font-mono-tight text-xs uppercase tracking-[0.18em] text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                data-cursor="link"
              >
                <span aria-hidden>←</span> all writing
              </Link>
              <ShareWritingBar title={w.title} blurb={w.blurb} slug={w.slug} compact />
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span
                className="font-mono-tight text-xs uppercase tracking-[0.16em] px-2.5 py-1 rounded-full border"
                style={{
                  color,
                  borderColor: `color-mix(in oklab, ${color} 40%, transparent)`,
                }}
              >
                {w.form ?? w.kind}
              </span>
              <span className="font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                {w.date}
              </span>
              <span className="font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                · {w.read}
              </span>
            </div>

            <h1 className="h-display text-[clamp(2.2rem,6vw,4.2rem)] leading-[1.0] mb-6">
              {w.title}
            </h1>

            {w.blurb && (
              <p
                className="font-serif-italic text-[clamp(1.15rem,2vw,1.5rem)] leading-[1.4] text-[var(--fg-dim)] mb-12 pl-6 border-l-2"
                style={{ borderColor: color }}
              >
                {w.blurb}
              </p>
            )}

            <div
              className={
                isPoetry
                  ? "rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.88)] backdrop-blur-md px-7 py-10 md:px-12 md:py-14"
                  : "space-y-6"
              }
            >
              {w.body.map((block, i) => renderBlock(block, i, w.kind))}
            </div>

            <div className="mt-12 pt-8 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="eyebrow">Share this piece</p>
              <ShareWritingBar title={w.title} blurb={w.blurb} slug={w.slug} />
            </div>

            <WritingEngagement slug={w.slug} kind={w.kind} />

            {w.keywords && w.keywords.length > 0 && (
              <div className="mt-14 pt-8 border-t border-[var(--line)]">
                <p className="eyebrow mb-4">tags</p>
                <ul className="flex flex-wrap gap-2">
                  {w.keywords.map((k) => (
                    <li
                      key={k}
                      className="font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--muted)] px-2.5 py-1 rounded-full border border-[var(--line)]"
                    >
                      {k}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <section className="mt-20 border-t border-[var(--line)] pt-10 flex flex-wrap items-center justify-between gap-6">
              <div>
                <p className="eyebrow mb-2">next read</p>
                <Link
                  href={`/writing/${next.slug}`}
                  data-cursor="link"
                  className="font-display text-xl md:text-2xl leading-tight hover:text-[var(--accent)] transition-colors max-w-md inline-block"
                >
                  {next.title} <span aria-hidden>→</span>
                </Link>
              </div>
              <MagneticButton href="/writing" variant="ghost">
                Back to reading room
              </MagneticButton>
            </section>
          </div>
        </article>
      </main>
      <Footer />
      <Script
        id={`ld-post-${w.slug}`}
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": schemaType,
            headline: w.title,
            description: w.blurb,
            datePublished: w.date.length === 7 ? `${w.date}-01` : w.date,
            dateModified: w.date.length === 7 ? `${w.date}-01` : w.date,
            author: { "@type": "Person", name: site.fullName, url: site.url },
            publisher: { "@type": "Person", name: site.fullName, url: site.url },
            mainEntityOfPage: `${site.url}/writing/${w.slug}`,
            image: `${site.url}/opengraph-image`,
            keywords: w.keywords?.join(", ") ?? w.tag,
            genre: w.kind,
            wordCount,
            inLanguage: "en",
          }),
        }}
      />
    </>
  );
}
