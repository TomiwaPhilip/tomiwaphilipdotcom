#!/usr/bin/env node
/**
 * Import photos from a public Google Photos shared album URL into src/lib/gallery-data.json.
 *
 * Usage:
 *   npm run import:photos -- "https://photos.app.goo.gl/YOUR_ALBUM_ID" --category=speaking --event="Tech Conf Abuja"
 *
 * Categories: speaking | workshops | community | personal
 */

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const shareUrl = args.find((a) => a.startsWith("http"));
const categoryArg = args.find((a) => a.startsWith("--category="))?.split("=")[1] ?? "speaking";
const eventArg = args.find((a) => a.startsWith("--event="))?.split("=")[1] ?? "";
const locationArg = args.find((a) => a.startsWith("--location="))?.split("=")[1] ?? "Abuja, Nigeria";
const dateArg = args.find((a) => a.startsWith("--date="))?.split("=")[1] ?? new Date().getFullYear().toString();

const VALID_CATEGORIES = new Set(["speaking", "workshops", "community", "personal"]);
const category = VALID_CATEGORIES.has(categoryArg) ? categoryArg : "speaking";

if (!shareUrl) {
  console.error(
    'Usage: npm run import:photos -- "https://photos.app.goo.gl/..." [--category=speaking|workshops|community|personal] [--event="Event Name"] [--location="Abuja, Nigeria"]',
  );
  process.exit(1);
}

const PHOTO_URL_REGEX =
  /\["(https:\/\/lh3\.googleusercontent\.com\/pw\/[a-zA-Z0-9_\-]+)",(\d+),(\d+)/g;

async function main() {
  console.log(`Fetching public Google Photos album: ${shareUrl}`);
  const res = await fetch(shareUrl, {
    redirect: "follow",
    headers: {
      "User-Agent": "curl/8.7.1",
    },
  });

  if (!res.ok) {
    console.error(`Failed to fetch album (HTTP ${res.status}). Ensure link sharing is enabled.`);
    process.exit(1);
  }

  const html = await res.text();
  const dataPath = path.join(process.cwd(), "src", "lib", "gallery-data.json");
  const existing = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  const photos = Array.isArray(existing.photos) ? existing.photos : [];
  const existingSrcs = new Set(photos.map((p) => p.src));

  let added = 0;
  let match;
  while ((match = PHOTO_URL_REGEX.exec(html)) !== null) {
    const base = match[1];
    const width = Number(match[2]) || 1600;
    const height = Number(match[3]) || 1067;
    const src = `${base}=w1800`;
    if (existingSrcs.has(src)) continue;
    existingSrcs.add(src);

    added++;
    photos.push({
      id: `gp-${category}-${base.split("/").pop()?.slice(0, 14) ?? Date.now()}`,
      src,
      thumbSrc: `${base}=w900`,
      title: eventArg ? `${eventArg} — #${added}` : `${category[0].toUpperCase()}${category.slice(1)} Photo #${added}`,
      caption: eventArg
        ? `Captured at ${eventArg}.`
        : "Public archive photo imported from Google Photos.",
      category,
      date: dateArg,
      location: locationArg,
      event: eventArg || (category === "personal" ? "Personal Archive" : "Speaking & Community"),
      aspect: height > width ? "portrait" : "landscape",
      source: "google-photos",
    });
  }

  fs.writeFileSync(dataPath, JSON.stringify({ photos }, null, 2) + "\n", "utf8");
  console.log(`Done. Added ${added} new photo(s) to src/lib/gallery-data.json (total: ${photos.length}).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
