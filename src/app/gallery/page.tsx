import type { Metadata } from "next";
import Script from "next/script";
import { site } from "@/lib/site";
import {
  getGalleryPhotos,
  talkTopics,
} from "@/lib/gallery";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Speaking Engagements & Photo Gallery",
  description:
    "Speaking engagements, technical workshops, developer mentorship (400+ engineers), invited AI & Web3 talk topics, and public photography archive of Tomiwa Philip.",
  alternates: { canonical: `${site.url}/gallery` },
  openGraph: {
    type: "website",
    url: `${site.url}/gallery`,
    title: `Speaking Engagements & Photo Gallery · ${site.name}`,
    description:
      "Keynotes, workshops, Abuja Web3 & AI builder community leadership, and public photo gallery.",
    images: ["/opengraph-image"],
  },
};

export default async function GalleryPage() {
  const { photos, albums, livePhotoCount } = await getGalleryPhotos();

  const galleryJsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `Tomiwa Philip — Speaking Engagements & Public Photo Archive`,
    url: `${site.url}/gallery`,
    description: metadata.description,
    author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.fullName, url: site.url },
    associatedMedia: photos
      .filter((p) => Boolean(p.src))
      .map((p) => ({
        "@type": "ImageObject",
        name: p.title,
        caption: `${p.title} — ${p.caption}`,
        description: p.caption,
        contentUrl: p.src,
        thumbnailUrl: p.thumbSrc ?? p.src,
        creator: { "@type": "Person", name: site.fullName, url: site.url },
        copyrightHolder: { "@type": "Person", name: site.fullName },
        contentLocation: p.location,
      })),
  };

  return (
    <>
      <Nav />
      <main id="main" className="relative px-[var(--gutter)] pt-32 md:pt-40 pb-24">
        <div className="max-w-[var(--max)] mx-auto">
          <header className="mb-14 grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow text-[var(--accent)] mb-4">
                Speaking · Community · Visual Archive
              </p>
              <h1 className="h-display text-4xl sm:text-6xl md:text-7xl leading-[0.94] mb-5">
                On stage, in workshops{" "}
                <span className="font-serif-italic text-[var(--accent)]">
                  &amp; in frame
                </span>
                .
              </h1>
              <p className="text-[var(--fg-dim)] text-base md:text-xl leading-relaxed max-w-2xl prose-copy">
                Talks on production AI systems, agent infrastructure, and stablecoin
                rails alongside developer workshops, community builds in Abuja, and
                personal frames off the keyboard.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <MagneticButton href={`mailto:${site.email}?subject=Speaking%20Invitation`} variant="accent">
                Invite Tomiwa to speak
              </MagneticButton>
            </div>
          </header>

          {/* Visual Archive */}
          <section aria-labelledby="visual-archive-heading" className="mb-20">
            <div className="mb-6">
              <p className="eyebrow mb-2">Photo Archive</p>
              <h2 id="visual-archive-heading" className="h-display text-3xl md:text-4xl">
                Speaking &amp; personal frames.
              </h2>
            </div>

            <GalleryClient
              photos={photos}
              albums={albums}
              livePhotoCount={livePhotoCount}
            />
          </section>

          {/* Book a Session (Invited Talk Topics) */}
          <section aria-labelledby="book-session-heading">
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-[var(--accent)] mb-2">Book a Session</p>
                <h2 id="book-session-heading" className="h-display text-3xl md:text-5xl">
                  Invited talk topics.
                </h2>
              </div>
              <MagneticButton
                href={`mailto:${site.email}?subject=Speaking%20or%20Workshop%20Inquiry`}
                variant="accent"
              >
                Send speaking inquiry →
              </MagneticButton>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {talkTopics.map((topic) => (
                <article
                  key={topic.title}
                  className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.9)] p-6 md:p-8 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
                      Audience: {topic.audience}
                    </p>
                    <h3 className="font-display text-2xl text-[var(--fg)] leading-snug mb-3">
                      {topic.title}
                    </h3>
                    <p className="text-sm md:text-base text-[var(--fg-dim)] leading-relaxed prose-copy">
                      {topic.takeaway}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <Script
        id="ld-gallery"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd) }}
      />
    </>
  );
}
