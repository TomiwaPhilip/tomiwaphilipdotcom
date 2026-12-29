/**
 * Lightweight server-side fetcher for public Google Photos shared albums
 * (e.g. https://photos.app.goo.gl/... or https://photos.google.com/share/...).
 *
 * Extracts high-resolution lh3.googleusercontent.com image URLs without
 * requiring OAuth credentials for public albums.
 */

export interface RemoteGooglePhoto {
  id: string;
  src: string;
  thumbSrc: string;
  width?: number;
  height?: number;
}

export interface RemoteGoogleAlbumResult {
  photos: RemoteGooglePhoto[];
  title?: string;
  date?: string;
}

const PHOTO_URL_REGEX =
  /\["(https:\/\/lh3\.googleusercontent\.com\/pw\/[a-zA-Z0-9_\-]+)",(\d+),(\d+)/g;

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

function parseOgAlbumMeta(html: string): { title?: string; date?: string } {
  const match =
    html.match(/<meta property="og:title" content="([^"]*)"/) ??
    html.match(/<title>([^<]*)<\/title>/);
  if (!match?.[1]) return {};
  const raw = decodeHtmlEntities(match[1])
    .replace(/\s*📸\s*$/u, "")
    .replace(/\s*-\s*Google Photos$/i, "")
    .trim();
  const parts = raw.split(/\s*·\s*/);
  if (parts.length >= 2) {
    return {
      title: parts[0].trim() || undefined,
      date: parts.slice(1).join(" · ").trim() || undefined,
    };
  }
  return { title: raw || undefined };
}

export async function fetchGooglePhotosAlbumWithMeta(
  shareUrl: string | undefined,
): Promise<RemoteGoogleAlbumResult> {
  if (!shareUrl || !shareUrl.trim()) return { photos: [] };

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);

      const res = await fetch(shareUrl.trim(), {
        redirect: "follow",
        signal: controller.signal,
        headers: {
          "User-Agent": "curl/8.7.1",
          Accept: "text/html,application/xhtml+xml",
        },
        next: { revalidate: 3600 },
      });
      clearTimeout(timer);

      if (!res.ok) continue;
      const html = await res.text();
      const meta = parseOgAlbumMeta(html);

      const seen = new Set<string>();
      const photos: RemoteGooglePhoto[] = [];
      let match: RegExpExecArray | null;
      PHOTO_URL_REGEX.lastIndex = 0;

      while ((match = PHOTO_URL_REGEX.exec(html)) !== null) {
        const base = match[1];
        const width = Number(match[2]) || undefined;
        const height = Number(match[3]) || undefined;
        if (seen.has(base)) continue;
        seen.add(base);

        const id = base.split("/").pop()?.slice(0, 18) ?? `gp-${photos.length + 1}`;
        photos.push({
          id,
          src: `${base}=w1600`,
          thumbSrc: `${base}=w720`,
          width,
          height,
        });
      }

      if (photos.length > 0) {
        return { photos, title: meta.title, date: meta.date };
      }
    } catch {
      // Retry once on transient timeout/reset
    }
  }

  return { photos: [] };
}

export async function fetchGooglePhotosAlbum(
  shareUrl: string | undefined,
): Promise<RemoteGooglePhoto[]> {
  const { photos } = await fetchGooglePhotosAlbumWithMeta(shareUrl);
  return photos;
}
