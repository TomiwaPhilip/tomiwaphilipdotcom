import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { writing as coreEssays, type WritingBlock } from "./content";
import { fetchGoogleDriveDocsFolder } from "./google-drive";

export type WritingKind = "essay" | "fiction" | "poetry";

export type WritingEntryBlock =
  | WritingBlock
  | { type: "hr" }
  | { type: "movement"; text: string }
  | { type: "stanza"; lines: string[] };

export interface WritingEntry {
  slug: string;
  title: string;
  date: string;
  read: string;
  blurb: string;
  kind: WritingKind;
  tag: string;
  form?: string;
  keywords?: string[];
  body: WritingEntryBlock[];
  source: "ts" | "markdown" | "google-drive";
}

const CONTENT_DIR = path.join(process.cwd(), "content", "writing");

const KIND_FOLDERS: { folder: string; kind: WritingKind; defaultForm: string }[] = [
  { folder: "essays", kind: "essay", defaultForm: "Essay" },
  { folder: "fiction", kind: "fiction", defaultForm: "Short Fiction" },
  { folder: "poetry", kind: "poetry", defaultForm: "Poem" },
];

function stripMarkdownHeading(line: string): string {
  return line
    .replace(/^#{1,6}\s+/, "")
    .replace(/^\*{1,2}(.+?)\*{1,2}$/, "$1")
    .trim();
}

function isMovementLine(line: string): boolean {
  const clean = stripMarkdownHeading(line);
  return /^([IVXLCDM]+|\d+)\.?$/.test(clean) || /^#{1,3}\s+/.test(line.trim());
}

function parsePoetryStanzas(raw: string, title?: string): WritingEntryBlock[] {
  const normalized = raw.replace(/\r\n/g, "\n").trim();
  if (!normalized) return [];
  const chunks = normalized.split(/\n{2,}/);
  const blocks: WritingEntryBlock[] = [];
  const normalizedTitle = title?.trim().toLowerCase();

  for (let idx = 0; idx < chunks.length; idx++) {
    const trimmed = chunks[idx].trim();
    if (!trimmed) continue;

    // Skip duplicate top title line inside exported Google Docs / Markdown
    if (
      idx === 0 &&
      normalizedTitle &&
      stripMarkdownHeading(trimmed).toLowerCase() === normalizedTitle
    ) {
      continue;
    }

    if (/^---+$/.test(trimmed)) {
      blocks.push({ type: "hr" });
      continue;
    }

    const lines = trimmed
      .split("\n")
      .map((l) => l.trimEnd())
      .filter((l) => l.length > 0);

    if (lines.length === 1 && isMovementLine(lines[0])) {
      blocks.push({ type: "movement", text: stripMarkdownHeading(lines[0]) });
      continue;
    }

    blocks.push({ type: "stanza", lines });
  }
  return blocks;
}

function parseProseMarkdown(raw: string): WritingEntryBlock[] {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const blocks: WritingEntryBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trimEnd();
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim() || undefined;
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      blocks.push({ type: "code", lang, code: codeLines.join("\n") });
      continue;
    }

    if (/^---+$/.test(trimmed) || /^\*\s*\*\s*\*$/.test(trimmed)) {
      blocks.push({ type: "hr" });
      i++;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      blocks.push({ type: "h2", text: trimmed.slice(3).trim() });
      i++;
      continue;
    }

    if (trimmed.startsWith("### ")) {
      blocks.push({ type: "h3", text: trimmed.slice(4).trim() });
      i++;
      continue;
    }

    if (trimmed.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2).trim());
        i++;
      }
      blocks.push({ type: "quote", text: quoteLines.join(" ") });
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    // Paragraph: collect contiguous non-special lines
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("> ") &&
      !lines[i].trim().startsWith("```") &&
      !/^---+$/.test(lines[i].trim()) &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: "p", text: paraLines.join(" ") });
    }
  }

  return blocks;
}

function loadMarkdownEntries(): WritingEntry[] {
  const entries: WritingEntry[] = [];

  for (const { folder, kind, defaultForm } of KIND_FOLDERS) {
    const dir = path.join(CONTENT_DIR, folder);
    if (!fs.existsSync(dir)) continue;

    const files = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));

    for (const file of files) {
      const fullPath = path.join(dir, file);
      const raw = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(raw);
      const slug =
        typeof data.slug === "string" && data.slug.trim()
          ? data.slug.trim()
          : file.replace(/\.(md|mdx)$/, "");

      const stats = readingTime(content);
      const computedRead =
        kind === "poetry"
          ? `${Math.max(1, Math.round(stats.minutes))} min`
          : `${Math.max(1, Math.ceil(stats.minutes))} min`;

      const blocks =
        kind === "poetry"
          ? parsePoetryStanzas(content, String(data.title ?? slug))
          : parseProseMarkdown(content);

      entries.push({
        slug,
        title: String(data.title ?? slug),
        date: String(data.date ?? "2026-12"),
        read: String(data.read ?? computedRead),
        blurb: String(data.blurb ?? ""),
        kind,
        tag: String(data.tag ?? kind),
        form: String(data.form ?? defaultForm),
        keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : undefined,
        body: blocks,
        source: "markdown",
      });
    }
  }

  return entries;
}

export function getAllWriting(): WritingEntry[] {
  const fromTs: WritingEntry[] = coreEssays.map((e) => ({
    slug: e.slug,
    title: e.title,
    date: e.date,
    read: e.read,
    blurb: e.blurb,
    kind: "essay",
    tag: e.tag,
    form: e.tag === "ai" ? "AI Systems Essay" : e.tag === "web3" ? "Infrastructure Essay" : "Engineering Field Report",
    keywords: e.keywords,
    body: e.body ?? [],
    source: "ts",
  }));

  const fromMd = loadMarkdownEntries();
  const seen = new Set(fromMd.map((m) => m.slug));
  const combined = [
    ...fromMd,
    ...fromTs.filter((t) => !seen.has(t.slug)),
  ];

  // Sort newest first by YYYY-MM or YYYY-MM-DD
  return combined.sort((a, b) => b.date.localeCompare(a.date));
}

export function getWritingBySlug(slug: string): WritingEntry | undefined {
  return getAllWriting().find((item) => item.slug === slug);
}

export function getWritingCounts() {
  const all = getAllWriting();
  return {
    all: all.length,
    essay: all.filter((w) => w.kind === "essay").length,
    fiction: all.filter((w) => w.kind === "fiction").length,
    poetry: all.filter((w) => w.kind === "poetry").length,
  };
}

function summarizeDriveDoc(raw: string, title: string, kind: WritingKind): string {
  const lines = raw
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => stripMarkdownHeading(l))
    .filter(
      (l) =>
        l.length > 0 &&
        l.toLowerCase() !== title.toLowerCase() &&
        !/^([IVXLCDM]+|\d+)\.?$/.test(l),
    );
  const snippet = lines.slice(0, kind === "poetry" ? 2 : 1).join(" / ");
  return snippet.length > 180 ? `${snippet.slice(0, 177)}...` : snippet;
}

/**
 * Full async loader merging local Markdown + TypeScript essays + live Google
 * Drive public folders (GOOGLE_DRIVE_POETRY_FOLDER_URL, FICTION, ESSAYS).
 */
export async function getAllWritingAsync(): Promise<WritingEntry[]> {
  const local = getAllWriting();
  const [drivePoetry, driveFiction, driveEssays] = await Promise.all([
    fetchGoogleDriveDocsFolder(process.env.GOOGLE_DRIVE_POETRY_FOLDER_URL),
    fetchGoogleDriveDocsFolder(process.env.GOOGLE_DRIVE_FICTION_FOLDER_URL),
    fetchGoogleDriveDocsFolder(process.env.GOOGLE_DRIVE_ESSAYS_FOLDER_URL),
  ]);

  const toEntries = (
    items: Awaited<ReturnType<typeof fetchGoogleDriveDocsFolder>>,
    kind: WritingKind,
    defaultForm: string,
  ): WritingEntry[] =>
    items.map((doc) => {
      const stats = readingTime(doc.content);
      const mins = Math.max(1, Math.ceil(stats.minutes));
      return {
        slug: doc.slug,
        title: doc.title,
        date: doc.date,
        read: `${mins} min`,
        blurb: summarizeDriveDoc(doc.content, doc.title, kind),
        kind,
        tag: kind,
        form: defaultForm,
        keywords: [kind, doc.title, "Tomiwa Philip"],
        body:
          kind === "poetry"
            ? parsePoetryStanzas(doc.content, doc.title)
            : parseProseMarkdown(doc.content),
        source: "google-drive",
      };
    });

  const remote = [
    ...toEntries(drivePoetry, "poetry", "Poem"),
    ...toEntries(driveFiction, "fiction", "Short Fiction"),
    ...toEntries(driveEssays, "essay", "Essay"),
  ];

  const seen = new Set(remote.map((r) => r.slug));
  const combined = [...remote, ...local.filter((l) => !seen.has(l.slug))];
  return combined.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getWritingBySlugAsync(
  slug: string,
): Promise<WritingEntry | undefined> {
  const all = await getAllWritingAsync();
  return all.find((item) => item.slug === slug);
}
