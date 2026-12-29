import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { missions } from "@/lib/content";
import { getAllWritingAsync } from "@/lib/writing";
import { getGalleryPhotos } from "@/lib/gallery";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const base = site.url;
  const [{ photos }, writingPosts] = await Promise.all([
    getGalleryPhotos(),
    getAllWritingAsync(),
  ]);

  const galleryImages = photos
    .map((p) => p.src)
    .filter((u): u is string => Boolean(u));

  const homeImages = photos
    .filter((p) =>
      [
        "tokenized-conference",
        "build-with-ai-2026",
        "build-with-ai-2025-agentic",
        "google-io-extended-abuja",
        "nigeria-blockchain-week",
      ].includes(p.albumId),
    )
    .slice(0, 12)
    .map((p) => p.src)
    .filter((u): u is string => Boolean(u));

  const aiImages = photos
    .filter((p) =>
      [
        "build-with-ai-2026",
        "build-with-ai-2025-agentic",
        "build-with-ai-2025-fireside",
        "google-io-extended-abuja",
      ].includes(p.albumId),
    )
    .slice(0, 16)
    .map((p) => p.src)
    .filter((u): u is string => Boolean(u));

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: homeImages,
    },
    {
      url: `${base}/work`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${base}/ai`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
      images: aiImages,
    },
    {
      url: `${base}/writing`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/gallery`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: galleryImages,
    },
    {
      url: `${base}/resume`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${base}/lab`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  for (const m of missions) {
    entries.push({
      url: `${base}/work/${m.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const w of writingPosts) {
    entries.push({
      url: `${base}/writing/${w.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
