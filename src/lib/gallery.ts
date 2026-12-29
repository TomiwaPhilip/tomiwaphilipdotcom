import galleryData from "./gallery-data.json";
import { fetchGooglePhotosAlbumWithMeta } from "./google-photos";

export type GalleryCategory = "speaking" | "workshops" | "community" | "personal";

export interface GalleryAlbumConfig {
  id: string;
  title: string;
  shareUrl: string;
  category: GalleryCategory;
  date: string;
  location: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  albumId: string;
  albumTitle: string;
  albumUrl?: string;
  src?: string;
  thumbSrc?: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  date: string;
  location: string;
  event?: string;
  aspect: "landscape" | "portrait" | "wide";
  source: "google-photos" | "local" | "plate";
}

export interface GalleryAlbumSummary {
  id: string;
  title: string;
  shareUrl: string;
  category: GalleryCategory;
  date: string;
  location: string;
  description: string;
  count: number;
  coverSrc?: string;
}

export interface SpeakingEngagement {
  id: string;
  title: string;
  event: string;
  location: string;
  date: string;
  format: "Keynote" | "Fireside Chat" | "Workshop" | "Panel" | "Cohort Mentorship" | "Hackathon";
  topic: string;
  summary: string;
}

export interface TalkTopic {
  title: string;
  audience: string;
  takeaway: string;
}

/**
 * Public Google Photos shared albums — images stream directly from
 * Google Photos CDN (lh3.googleusercontent.com) with hourly ISR refresh.
 * No image files are hosted in this repository.
 */
export const GOOGLE_PHOTO_ALBUMS: GalleryAlbumConfig[] = [
  {
    id: "build-with-ai-2026",
    title: "Build with AI 2026",
    shareUrl: "https://photos.app.goo.gl/kmmE2FUJvopygFocA",
    category: "speaking",
    date: "May 2026",
    location: "Abuja, Nigeria",
    description:
      "Speaking sessions, workshops, and builder moments from Build with AI 2026 — covering production AI systems, agent engineering, and real-world deployment.",
  },
  {
    id: "tokenized-conference",
    title: "Tokenized Conference",
    shareUrl: "https://photos.app.goo.gl/qFeV8bNft5hvuQZRA",
    category: "community",
    date: "Sep 2026",
    location: "Nigeria",
    description:
      "Attending the Tokenized Conference — connecting with builders on real-world asset rails, stablecoin infrastructure, and programmable trust.",
  },
  {
    id: "build-with-ai-2025-agentic",
    title: "Build with AI 2025 (Agentic Edition)",
    shareUrl: "https://photos.app.goo.gl/TEPdRtFNJzGCBmbh9",
    category: "speaking",
    date: "Jul 26, 2025",
    location: "Abuja, Nigeria",
    description:
      "Speaking on stage at Build with AI 2025 (Agentic Edition) — breaking down multi-agent architectures, eval harnesses, and moving LLM agents to production.",
  },
  {
    id: "build-with-ai-2025-fireside",
    title: "Fireside Chat — Build with AI 2025",
    shareUrl: "https://photos.app.goo.gl/mP7kJYpvbyU3Jgdd6",
    category: "speaking",
    date: "Apr 12–15, 2025",
    location: "Abuja, Nigeria",
    description:
      "Fireside chat at Build with AI 2025 on practical AI engineering careers, building high-agency software teams, and shipping reliable AI products.",
  },
  {
    id: "nigeria-blockchain-week",
    title: "Nigeria Blockchain Week",
    shareUrl: "https://photos.app.goo.gl/rtrnjB2X46tcBTYP9",
    category: "speaking",
    date: "Dec 9, 2025",
    location: "Nigeria",
    description:
      "Speaking engagement at Nigeria Blockchain Week on multi-chain blockchain infrastructure, wallet UX, and crypto-fiat payment rails.",
  },
  {
    id: "trust-wallet-event",
    title: "Trust Wallet Event",
    shareUrl: "https://photos.app.goo.gl/W61xnrw7QkBPv29n9",
    category: "speaking",
    date: "Dec 6–7, 2025",
    location: "Abuja, Nigeria",
    description:
      "Speaking at the Trust Wallet community event on self-custody, chainless wallet experiences, and consumer adoption across Africa.",
  },
  {
    id: "google-io-extended-abuja",
    title: "Google I/O Extended Abuja",
    shareUrl: "https://photos.app.goo.gl/4y4DpTpdUsZRih5m8",
    category: "speaking",
    date: "Jun 22, 2024",
    location: "Abuja, Nigeria",
    description:
      "Speaking at Google I/O Extended Abuja — sharing applied AI/ML engineering practices with the Google Developer Group builder community.",
  },
  {
    id: "genesis-2024",
    title: "Genesis — Lisk, Build with AI '24 & Base Onchain Summer",
    shareUrl: "https://photos.app.goo.gl/LU1eqiJ1oPYdRXNA8",
    category: "workshops",
    date: "2024",
    location: "Abuja, Nigeria",
    description:
      "The Genesis archive: Lisk Hangout Event, speaking and leading engineering teams at Build with AI Hackathon 2024 and the Base Onchain Summer Hackathon, plus personal moments.",
  },
  {
    id: "stellar-monad-blitz",
    title: "Hangouts, Stellar & Monad Blitz Events",
    shareUrl: "https://photos.app.goo.gl/K8fdnoHCWopwE4Wn8",
    category: "community",
    date: "Jul–Sep 2026",
    location: "Abuja, Nigeria",
    description:
      "Developer hangouts, Stellar ecosystem sessions, and Monad Blitz Abuja builder sprints.",
  },
  {
    id: "eth-abuja-zet-money",
    title: "Ethereum Abuja × Zet.money",
    shareUrl: "https://photos.app.goo.gl/JWvg9K28P25QxxhUA",
    category: "community",
    date: "Nov 30–Dec 1, 2025",
    location: "Abuja, Nigeria",
    description:
      "Community hangout and demos at the Ethereum Abuja Event alongside the Zet.money team.",
  },
  {
    id: "personal-lognetics",
    title: "Personal — At Lognetics",
    shareUrl: "https://photos.app.goo.gl/RW6Whd7WQvhbAhKB9",
    category: "personal",
    date: "Mar 2026",
    location: "Abuja, Nigeria",
    description: "Personal frames captured at Lognetics.",
  },
  {
    id: "personal-art-gallery",
    title: "Exploring Art Gallery",
    shareUrl: "https://photos.app.goo.gl/cqjGq6L4y6cruqNg6",
    category: "personal",
    date: "Jan 2026",
    location: "Abuja, Nigeria",
    description:
      "Off the keyboard — exploring visual art, sculpture, and quiet gallery spaces.",
  },
];

export const speakingEngagements: SpeakingEngagement[] = [
  {
    id: "build-with-ai-2026",
    title: "Production AI Systems & Agent Engineering",
    event: "Build with AI 2026",
    location: "Abuja, Nigeria",
    date: "May 2026",
    format: "Keynote",
    topic: "Applied AI Systems & Agents",
    summary:
      "Deep technical sessions on building reliable AI systems, evaluation harnesses, and agent infrastructure that survive production traffic.",
  },
  {
    id: "nigeria-blockchain-week",
    title: "Multi-Chain Infrastructure & Programmable Trust for African Fintech",
    event: "Nigeria Blockchain Week",
    location: "Nigeria",
    date: "Dec 9, 2025",
    format: "Keynote",
    topic: "Multi-Chain Blockchain Infrastructure",
    summary:
      "Speaking on stablecoin rails, multi-chain contract architecture (EVM, Stellar Soroban, TRON), and moving crypto from speculation to everyday utility.",
  },
  {
    id: "trust-wallet-event",
    title: "Designing Chainless Wallet UX & Everyday Self-Custody",
    event: "Trust Wallet Community Event",
    location: "Abuja, Nigeria",
    date: "Dec 6–7, 2025",
    format: "Keynote",
    topic: "Wallet Infrastructure & Consumer Web3",
    summary:
      "Lessons from shipping enterprise wallet infrastructure (Mileston) and retail crypto-fiat payment gateways (Zet.money).",
  },
  {
    id: "build-with-ai-2025-agentic",
    title: "Agentic AI in Production — Routing, Memory & Eval Gates",
    event: "Build with AI 2025 (Agentic Edition)",
    location: "Abuja, Nigeria",
    date: "Jul 26, 2025",
    format: "Keynote",
    topic: "Agentic AI & Production Evals",
    summary:
      "Architectural breakdown of routed multi-agent systems, deterministic context assembly, and CI-gated regression evaluations.",
  },
  {
    id: "build-with-ai-2025-fireside",
    title: "Fireside Chat: High-Agency AI Engineering & Shipping Real Products",
    event: "Build with AI 2025",
    location: "Abuja, Nigeria",
    date: "Apr 12–15, 2025",
    format: "Fireside Chat",
    topic: "AI Careers & Engineering Leadership",
    summary:
      "Candid conversation on growing beyond knowing syntax into deep AI systems mastery and shipping products users depend on.",
  },
  {
    id: "google-io-extended-2024",
    title: "Applied AI/ML Engineering from Prototype to Production",
    event: "Google I/O Extended Abuja",
    location: "Abuja, Nigeria",
    date: "Jun 22, 2024",
    format: "Keynote",
    topic: "AI/ML Engineering",
    summary:
      "Technical session for the GDG Abuja developer community on bridging machine learning fundamentals with scalable full-stack software.",
  },
  {
    id: "genesis-hackathons-2024",
    title: "Speaking & Leading Teams — Build with AI Hackathon 2024, Base Onchain Summer & Lisk Hangout",
    event: "Build with AI '24 · Base Onchain Summer · Lisk",
    location: "Abuja, Nigeria",
    date: "2024",
    format: "Hackathon",
    topic: "AI & Onchain Builder Leadership",
    summary:
      "Spoke, mentored, and led engineering teams across Build with AI Hackathon 2024, Base Onchain Summer Hackathon, and Lisk developer hangouts.",
  },
  {
    id: "tomiverse-academy",
    title: "From First Commit to Production Engineer",
    event: "Tomiverse Developer Mentorship",
    location: "Abuja & Remote",
    date: "2019 — 2022",
    format: "Cohort Mentorship",
    topic: "Full-Stack Engineering & Career Readiness",
    summary:
      "Trained and mentored 400+ Nigerian developers through live code reviews, production client projects, and interview preparation — achieving 70% placement into engineering roles.",
  },
];

export const talkTopics: TalkTopic[] = [
  {
    title: "Why AI Engineers Need Systems Discipline, Not Just Prompts",
    audience: "Engineering leaders, CTOs, senior developers",
    takeaway:
      "Lessons from building FireDB in Rust, Bard from scratch in PyTorch, and routed LLM fraud detection at 100k+ tx/day ($22k/day caught on $180/day spend).",
  },
  {
    title: "Reinforcement Learning & Operations Research Beyond the Textbook",
    audience: "ML teams, product engineers, technical founders",
    takeaway:
      "How hybrid spatial-temporal RL + Hungarian matching beats greedy dispatch by +34% at 1.88 ms, and why click-supervised recommenders quietly destroy retention.",
  },
  {
    title: "Shipping Enterprise Software in Days with AI Agents & High-Trust Small Teams",
    audience: "Founders, product teams, studio leads",
    takeaway:
      "The exact scoping, architecture, CI eval gates, and agent workflows used to ship multi-chain wallet infrastructure in 7 days with 3 engineers.",
  },
  {
    title: "Multi-Chain Blockchain Infrastructure & Trust-as-a-Service for African Fintech",
    audience: "Fintech founders, payments engineers, Web3 builders",
    takeaway:
      "Multi-chain architecture across EVM, Stellar Soroban, TRON, and mobile money — and why programmable trust is the real moat above instant transfers.",
  },
];

function parseEnvAlbumList(
  raw: string | undefined,
  category: GalleryCategory,
  existingUrls: Set<string>,
): (GalleryAlbumConfig & { autoMeta?: boolean })[] {
  if (!raw) return [];
  return raw
    .split(/[\n,]+/)
    .map((u) => u.trim())
    .filter((u) => u.startsWith("http") && !existingUrls.has(u))
    .map((shareUrl, idx) => {
      existingUrls.add(shareUrl);
      const slugPart = shareUrl.split("/").pop()?.slice(0, 12) ?? `${idx + 1}`;
      return {
        id: `env-${category}-${slugPart}`,
        title: `${category[0].toUpperCase()}${category.slice(1)} Album`,
        shareUrl,
        category,
        date: new Date().getFullYear().toString(),
        location: "Nigeria",
        description: `Public ${category} archive synced directly from Google Photos.`,
        autoMeta: true,
      };
    });
}

export async function getGalleryPhotos(): Promise<{
  photos: GalleryPhoto[];
  albums: GalleryAlbumSummary[];
  livePhotoCount: number;
}> {
  const existingUrls = new Set(GOOGLE_PHOTO_ALBUMS.map((a) => a.shareUrl.trim()));
  const extraAlbums: (GalleryAlbumConfig & { autoMeta?: boolean })[] = [
    ...parseEnvAlbumList(process.env.GOOGLE_PHOTOS_SPEAKING_ALBUMS, "speaking", existingUrls),
    ...parseEnvAlbumList(process.env.GOOGLE_PHOTOS_SPEAKING_ALBUM_URL, "speaking", existingUrls),
    ...parseEnvAlbumList(process.env.GOOGLE_PHOTOS_WORKSHOPS_ALBUMS, "workshops", existingUrls),
    ...parseEnvAlbumList(process.env.GOOGLE_PHOTOS_COMMUNITY_ALBUMS, "community", existingUrls),
    ...parseEnvAlbumList(process.env.GOOGLE_PHOTOS_PERSONAL_ALBUMS, "personal", existingUrls),
    ...parseEnvAlbumList(process.env.GOOGLE_PHOTOS_PERSONAL_ALBUM_URL, "personal", existingUrls),
  ];

  // Put newly added .env albums first so recent uploads appear immediately at the top
  const configuredAlbums: (GalleryAlbumConfig & { autoMeta?: boolean })[] = [
    ...extraAlbums,
    ...GOOGLE_PHOTO_ALBUMS,
  ];

  // Fetch in small batches of 4 to avoid Google CDN burst throttling
  const results: { summary: GalleryAlbumSummary; mapped: GalleryPhoto[] }[] = [];
  const BATCH_SIZE = 4;
  for (let i = 0; i < configuredAlbums.length; i += BATCH_SIZE) {
    const batch = configuredAlbums.slice(i, i + BATCH_SIZE);
    const batchResults = await Promise.all(
      batch.map(async (album) => {
        const fetched = await fetchGooglePhotosAlbumWithMeta(album.shareUrl);
        const title = album.autoMeta && fetched.title ? fetched.title : album.title;
        const date = album.autoMeta && fetched.date ? fetched.date : album.date;

        const mapped: GalleryPhoto[] = fetched.photos.map((p, idx) => ({
          id: `${album.id}-${p.id}`,
          albumId: album.id,
          albumTitle: title,
          albumUrl: album.shareUrl,
          src: p.src,
          thumbSrc: p.thumbSrc,
          title: `Tomiwa Philip — ${title} (${idx + 1})`,
          caption: album.description,
          category: album.category,
          date,
          location: album.location,
          event: title,
          aspect:
            p.width && p.height && p.height > p.width ? "portrait" : "landscape",
          source: "google-photos",
        }));

        const summary: GalleryAlbumSummary = {
          id: album.id,
          title,
          shareUrl: album.shareUrl,
          category: album.category,
          date,
          location: album.location,
          description: album.description,
          count: mapped.length,
          coverSrc: mapped[0]?.thumbSrc,
        };

        return { summary, mapped };
      }),
    );
    results.push(...batchResults);
  }

  const staticPhotos: GalleryPhoto[] = (
    (galleryData as { photos?: GalleryPhoto[] }).photos ?? []
  ).filter((p) => Boolean(p && p.src));

  const albums = results.map((r) => r.summary).filter((a) => a.count > 0);
  const remotePhotos = results.flatMap((r) => r.mapped);
  const allPhotos = [...staticPhotos, ...remotePhotos];

  return {
    photos: allPhotos,
    albums,
    livePhotoCount: allPhotos.length,
  };
}
