"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import type {
  GalleryAlbumSummary,
  GalleryCategory,
  GalleryPhoto,
} from "@/lib/gallery";
import { PhotoLightbox } from "./PhotoLightbox";
import { cn } from "@/lib/cn";

type FilterKey = "all" | GalleryCategory;

const TABS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All albums" },
  { key: "speaking", label: "Speaking" },
  { key: "workshops", label: "Hackathons & Genesis" },
  { key: "community", label: "Community" },
  { key: "personal", label: "Personal" },
];

export function GalleryClient({
  photos,
  albums,
  livePhotoCount,
}: {
  photos: GalleryPhoto[];
  albums: GalleryAlbumSummary[];
  livePhotoCount: number;
}) {
  const [activeTab, setActiveTab] = useState<FilterKey>("all");
  const [openAlbumId, setOpenAlbumId] = useState<string | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const archiveTopRef = useRef<HTMLDivElement>(null);

  const scrollToArchiveStart = () => {
    requestAnimationFrame(() => {
      archiveTopRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const albumCounts = useMemo(() => {
    const map: Record<FilterKey, number> = {
      all: albums.length,
      speaking: 0,
      workshops: 0,
      community: 0,
      personal: 0,
    };
    for (const a of albums) map[a.category]++;
    return map;
  }, [albums]);

  const visibleAlbums = useMemo(() => {
    if (activeTab === "all") return albums;
    return albums.filter((a) => a.category === activeTab);
  }, [albums, activeTab]);

  const openAlbum = useMemo(
    () => albums.find((a) => a.id === openAlbumId) ?? null,
    [albums, openAlbumId],
  );

  const albumPhotos = useMemo(() => {
    if (!openAlbumId) return [];
    return photos.filter((p) => p.albumId === openAlbumId);
  }, [photos, openAlbumId]);

  const selectTab = (key: FilterKey, idx: number) => {
    setActiveTab(key);
    setOpenAlbumId(null);
    setLightboxIdx(null);
    tabRefs.current[idx]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % TABS.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = TABS.length - 1;
    else return;

    e.preventDefault();
    selectTab(TABS[nextIdx].key, nextIdx);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <div ref={archiveTopRef} className="space-y-8 scroll-mt-28">
      {/* Category tabs bar */}
      <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.9)] backdrop-blur-md px-4 md:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter albums by category"
          className="tab-scroller items-center gap-1"
        >
          {TABS.map((tab, idx) => {
            const selected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`gallery-tab-${tab.key}`}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(tab.key, idx)}
                onKeyDown={(e) => onTabKeyDown(e, idx)}
                className={cn(
                  "tab-btn px-3.5 py-2.5 text-xs font-mono-tight uppercase tracking-[0.14em] transition-colors min-h-[44px] inline-flex items-center gap-2",
                  selected
                    ? "text-[var(--fg)]"
                    : "text-[var(--muted)] hover:text-[var(--fg)]",
                )}
              >
                <span>{tab.label}</span>
                <span className="text-[11px] text-[var(--muted)]">
                  {albumCounts[tab.key]}
                </span>
              </button>
            );
          })}
        </div>

        <span className="font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
          {albums.length} Albums · {livePhotoCount} Photos
        </span>
      </div>

      {/* Either Album Grid OR Selected Album's Frames */}
      <div role="tabpanel" aria-labelledby={`gallery-tab-${activeTab}`}>
        {!openAlbum ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleAlbums.map((album) => (
              <button
                key={album.id}
                type="button"
                onClick={() => {
                  setOpenAlbumId(album.id);
                  setLightboxIdx(null);
                  scrollToArchiveStart();
                }}
                data-cursor="link"
                className="group text-left rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.92)] overflow-hidden hover:border-[var(--accent)] transition-colors duration-300 flex flex-col"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[var(--bg)] border-b border-[var(--line)]">
                  {album.coverSrc && (
                    <ResilientPhoto
                      src={album.coverSrc}
                      alt={`Tomiwa Philip — ${album.title}`}
                      className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                    />
                  )}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[rgba(10,10,11,0.84)] backdrop-blur-md border border-[var(--line-strong)] font-mono-tight text-[11px] uppercase tracking-[0.14em] text-[var(--fg)]">
                    {album.category}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[rgba(10,10,11,0.84)] backdrop-blur-md border border-[var(--line-strong)] font-mono-tight text-[11px] text-[var(--accent)]">
                    {album.count} photos
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-tight text-[var(--muted)] mb-2">
                      <span>{album.location}</span>
                      <span>{album.date}</span>
                    </div>
                    <h3 className="font-display text-2xl text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors leading-snug mb-2">
                      {album.title}
                    </h3>
                    <p className="text-sm text-[var(--fg-dim)] leading-relaxed prose-copy line-clamp-2">
                      {album.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-block font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                    Open album ({album.count} frames) →
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Album header bar */}
            <div className="rounded-[var(--radius-lg)] border border-[var(--line-strong)] bg-[rgba(18,18,20,0.92)] p-5 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="max-w-3xl">
                <button
                  type="button"
                  onClick={() => {
                    setOpenAlbumId(null);
                    setLightboxIdx(null);
                    scrollToArchiveStart();
                  }}
                  className="inline-flex items-center gap-2 font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--accent)] hover:underline underline-offset-4 mb-3"
                >
                  ← All albums
                </button>
                <p className="font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--muted)] mb-1">
                  {openAlbum.date} · {openAlbum.location} · {albumPhotos.length} photos
                </p>
                <h3 className="font-display text-3xl md:text-4xl text-[var(--fg)] mb-2">
                  {openAlbum.title}
                </h3>
                <p className="text-sm md:text-base text-[var(--fg-dim)] leading-relaxed prose-copy">
                  {openAlbum.description}
                </p>
              </div>
              <a
                href={openAlbum.shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center shrink-0 px-5 py-2.5 rounded-full border border-[var(--line-strong)] font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                Open on Google Photos ↗
              </a>
            </div>

            {/* Frames strictly inside this album */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {albumPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  data-cursor="link"
                  aria-label={`Inspect ${photo.title}`}
                  className="group text-left rounded-[var(--radius)] border border-[var(--line)] bg-[rgba(18,18,20,0.92)] overflow-hidden hover:border-[var(--accent)] transition-colors duration-300 flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg)]">
                    {photo.src && (
                      <ResilientPhoto
                        src={photo.thumbSrc ?? photo.src}
                        fallbackSrc={photo.src}
                        alt={photo.title}
                        className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                      />
                    )}
                  </div>
                  <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                    <span className="font-mono-tight text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                      Frame {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono-tight text-[11px] text-[var(--accent)] opacity-80 group-hover:opacity-100">
                      View →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <PhotoLightbox
        photos={albumPhotos}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(next) => setLightboxIdx(next)}
      />
    </div>
  );
}

/**
 * Streams images directly from Google Photos CDN over the browser's HTTP/3
 * connection with no-referrer, a subtle loading shimmer, and automatic retry
 * on transient Google CDN throttling so thumbnails never stay broken.
 */
function ResilientPhoto({
  src,
  fallbackSrc,
  alt,
  className,
}: {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
}) {
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const activeSrc =
    attempt === 0
      ? src
      : attempt === 1
        ? fallbackSrc ?? src.replace(/=w\d+$/, "=w900")
        : src.replace(/=w\d+$/, "=w600");

  return (
    <>
      {!loaded && (
        <div
          aria-hidden
          className="absolute inset-0 bg-[var(--bg-elev)] animate-pulse"
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={`${activeSrc}-${attempt}`}
        src={activeSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (attempt < 2) {
            setTimeout(() => setAttempt((a) => a + 1), 600 * (attempt + 1));
          }
        }}
        className={cn(
          "h-full w-full object-cover object-[50%_18%] transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0",
          className,
        )}
      />
    </>
  );
}
