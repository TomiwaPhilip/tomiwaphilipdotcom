"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  speakingEngagements,
  talkTopics,
  type GalleryAlbumSummary,
} from "@/lib/gallery";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function GalleryPreview({
  albums,
  livePhotoCount,
}: {
  albums: GalleryAlbumSummary[];
  livePhotoCount: number;
}) {
  const featuredAlbums = albums.slice(0, 4);

  return (
    <section
      id="speaking"
      className="relative px-[var(--gutter)] py-24 md:py-36"
    >
      <div className="max-w-[var(--max)] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 grid md:grid-cols-12 gap-6 items-end"
        >
          <div className="md:col-span-7">
            <p className="eyebrow mb-4">[06] · speaking & visual archive</p>
            <h2 className="h-display text-4xl md:text-6xl leading-[0.96]">
              On stage, in workshops,{" "}
              <span className="font-serif-italic text-[var(--accent)]">
                and off the keyboard
              </span>
              .
            </h2>
          </div>
          <div className="md:col-span-5 flex flex-col gap-4 md:items-end">
            <p className="text-[var(--fg-dim)] text-base md:text-lg leading-relaxed prose-copy">
              Keynotes at Google I/O Extended, Build with AI (2024–2026), Nigeria
              Blockchain Week, and Trust Wallet — plus {livePhotoCount} live photos
              across {albums.length} public albums.
            </p>
            <MagneticButton href="/gallery" variant="ghost">
              {livePhotoCount > 0
                ? `Open gallery (${livePhotoCount} photos) →`
                : "Open speaking & photo archive →"}
            </MagneticButton>
          </div>
        </motion.div>

        {/* Live album cover strip */}
        {featuredAlbums.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-10">
            {featuredAlbums.map((album) => (
              <Link
                key={album.id}
                href="/gallery"
                data-cursor="link"
                className="group rounded-[var(--radius)] border border-[var(--line)] bg-[rgba(18,18,20,0.9)] overflow-hidden hover:border-[var(--accent)] transition-colors duration-300"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg)]">
                  {album.coverSrc && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={album.coverSrc}
                      alt={`Tomiwa Philip — ${album.title}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                    />
                  )}
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-[rgba(10,10,11,0.82)] backdrop-blur-md border border-[var(--line-strong)] font-mono-tight text-[11px] text-[var(--fg)]">
                    {album.count}
                  </span>
                </div>
                <div className="p-3.5">
                  <div className="font-display text-base text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors truncate">
                    {album.title}
                  </div>
                  <div className="font-mono-tight text-[11px] text-[var(--muted)] mt-0.5">
                    {album.date}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Recent speaking engagements */}
          <div className="lg:col-span-7 space-y-3">
            {speakingEngagements.slice(0, 3).map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[var(--radius)] border border-[var(--line)] bg-[rgba(18,18,20,0.88)] backdrop-blur-md p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                    {item.format} · {item.event}
                  </span>
                  <span className="font-mono-tight text-xs text-[var(--muted)]">
                    {item.date} · {item.location}
                  </span>
                </div>
                <h3 className="font-display text-xl md:text-2xl text-[var(--fg)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-[var(--fg-dim)] leading-relaxed prose-copy">
                  {item.summary}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Talk topics + gallery CTA card */}
          <div className="lg:col-span-5 rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.9)] backdrop-blur-md p-6 md:p-8 flex flex-col justify-between">
            <div>
              <p className="eyebrow mb-4">Invited talk topics</p>
              <ul className="space-y-4">
                {talkTopics.map((topic) => (
                  <li key={topic.title} className="border-t border-[var(--line)] pt-4 first:border-t-0 first:pt-0">
                    <div className="font-display text-lg text-[var(--fg)] leading-snug">
                      {topic.title}
                    </div>
                    <div className="font-mono-tight text-xs text-[var(--muted)] mt-1">
                      For {topic.audience}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/gallery"
                data-cursor="link"
                className="font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--accent)] hover:underline underline-offset-4"
              >
                Explore speaking & photos →
              </Link>
              <Link
                href="/#contact"
                data-cursor="link"
                className="font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--fg-dim)] hover:text-[var(--fg)]"
              >
                Invite to speak ↗
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
