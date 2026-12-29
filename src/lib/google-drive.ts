/**
 * Public Google Drive folder crawler for Google Docs (poetry, fiction, essays).
 *
 * Works two ways:
 * 1. With optional GOOGLE_DRIVE_API_KEY (recommended for large folders — uses
 *    the official Google Drive v3 files.list API for exact titles & dates).
 * 2. Zero-key fallback — parses public Drive folder HTML for Google Doc IDs
 *    and exports each doc directly via docs.google.com/document/d/{id}/export?format=txt.
 */

export interface DriveDocItem {
  id: string;
  title: string;
  slug: string;
  date: string;
  content: string;
}

function extractFolderId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const folderMatch = trimmed.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (folderMatch) return folderMatch[1];
  const idMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idMatch) return idMatch[1];
  if (/^[a-zA-Z0-9_-]{15,}$/.test(trimmed)) return trimmed;
  return null;
}

function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function listPublicFolderDocs(
  folderId: string,
): Promise<{ id: string; title: string; date: string }[]> {
  const apiKey = process.env.GOOGLE_DRIVE_API_KEY?.trim();

  // Preferred path: official Drive v3 API (free API key, no OAuth needed for public folders)
  if (apiKey) {
    try {
      const q = encodeURIComponent(
        `'${folderId}' in parents and mimeType='application/vnd.google-apps.document' and trashed=false`,
      );
      const fields = encodeURIComponent("files(id,name,modifiedTime)");
      const url = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=${fields}&orderBy=modifiedTime%20desc&pageSize=100&key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, { next: { revalidate: 3600 } });
      if (res.ok) {
        const data = (await res.json()) as {
          files?: { id: string; name: string; modifiedTime?: string }[];
        };
        return (data.files ?? []).map((f) => ({
          id: f.id,
          title: f.name.replace(/\.(md|txt|docx?)$/i, "").trim(),
          date: (f.modifiedTime ?? new Date().toISOString()).slice(0, 10),
        }));
      }
    } catch {
      // Fall through to HTML scraper
    }
  }

  // Zero-key fallback: parse public Drive embedded folder view
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    const res = await fetch(
      `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}#list`,
      {
        signal: controller.signal,
        headers: { "User-Agent": "curl/8.7.1" },
        next: { revalidate: 3600 },
      },
    );
    clearTimeout(timer);
    if (!res.ok) return [];
    const html = await res.text();

    const docs: { id: string; title: string; date: string }[] = [];
    const seen = new Set<string>();
    const entryRegex =
      /https:\/\/docs\.google\.com\/document\/d\/([a-zA-Z0-9_-]+)[^"]*"[^>]*>[\s\S]*?<div class="flip-entry-title">([^<]+)<\/div>/g;

    let match: RegExpExecArray | null;
    while ((match = entryRegex.exec(html)) !== null) {
      const id = match[1];
      const title = match[2].replace(/\.(md|txt|docx?)$/i, "").trim();
      if (seen.has(id)) continue;
      seen.add(id);
      docs.push({
        id,
        title,
        date: new Date().toISOString().slice(0, 10),
      });
    }
    return docs;
  } catch {
    return [];
  }
}

async function exportPublicGoogleDoc(docId: string): Promise<string | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    const res = await fetch(
      `https://docs.google.com/document/d/${encodeURIComponent(docId)}/export?format=txt`,
      {
        redirect: "follow",
        signal: controller.signal,
        headers: { "User-Agent": "curl/8.7.1" },
        next: { revalidate: 3600 },
      },
    );
    clearTimeout(timer);
    if (!res.ok) return null;
    const text = await res.text();
    // Strip UTF-8 BOM if present
    return text.replace(/^\uFEFF/, "").trim();
  } catch {
    return null;
  }
}

export async function fetchGoogleDriveDocsFolder(
  folderUrlOrId: string | undefined,
): Promise<DriveDocItem[]> {
  if (!folderUrlOrId) return [];
  const folderId = extractFolderId(folderUrlOrId);
  if (!folderId) return [];

  const list = await listPublicFolderDocs(folderId);
  if (list.length === 0) return [];

  const items = await Promise.all(
    list.map(async (meta) => {
      const content = await exportPublicGoogleDoc(meta.id);
      if (!content) return null;
      return {
        id: meta.id,
        title: meta.title,
        slug: slugify(meta.title) || meta.id.slice(0, 12),
        date: meta.date,
        content,
      };
    }),
  );

  return items.filter((item): item is DriveDocItem => item !== null);
}
