import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export interface WritingComment {
  id: string;
  author: string;
  body: string;
  createdAt: string;
}

export interface EngagementSnapshot {
  likes: number;
  comments: WritingComment[];
  storage: "upstash" | "local";
}

const MAX_COMMENTS_PER_POST = 200;
const COMMENT_WINDOW_SECONDS = 600; // 10 minutes
const MAX_COMMENTS_PER_WINDOW = 5;

function getUpstashConfig(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL?.trim() ||
    process.env.KV_REST_API_URL?.trim();
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim() ||
    process.env.KV_REST_API_TOKEN?.trim();
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

async function upstashPipeline(
  cfg: { url: string; token: string },
  commands: (string | number)[][],
): Promise<{ result: unknown }[]> {
  const res = await fetch(`${cfg.url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Upstash request failed (${res.status})`);
  }
  return (await res.json()) as { result: unknown }[];
}

// ── Local file fallback (development / local preview when Upstash isn't set) ──

interface LocalStore {
  likes: Record<string, number>;
  comments: Record<string, WritingComment[]>;
  rateLimits: Record<string, { count: number; expiresAt: number }>;
}

const LOCAL_FILE = path.join(process.cwd(), ".data", "engagement.json");

function readLocalStore(): LocalStore {
  try {
    if (fs.existsSync(LOCAL_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(LOCAL_FILE, "utf8")) as Partial<LocalStore>;
      return {
        likes: parsed.likes ?? {},
        comments: parsed.comments ?? {},
        rateLimits: parsed.rateLimits ?? {},
      };
    }
  } catch {
    /* reset corrupt local file */
  }
  return { likes: {}, comments: {}, rateLimits: {} };
}

function writeLocalStore(store: LocalStore) {
  const dir = path.dirname(LOCAL_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(LOCAL_FILE, JSON.stringify(store, null, 2), "utf8");
}

export function hashClientIp(ip: string): string {
  return crypto.createHash("sha256").update(ip || "unknown").digest("hex").slice(0, 16);
}

// ── Public Engagement Operations ──────────────────────────────────────────────

export async function getEngagement(slug: string): Promise<EngagementSnapshot> {
  const cfg = getUpstashConfig();
  if (cfg) {
    const [likesRes, commentsRes] = await upstashPipeline(cfg, [
      ["GET", `writing:likes:${slug}`],
      ["LRANGE", `writing:comments:${slug}`, 0, MAX_COMMENTS_PER_POST - 1],
    ]);

    const likes = Math.max(0, Number(likesRes?.result ?? 0) || 0);
    const rawList = Array.isArray(commentsRes?.result)
      ? (commentsRes.result as string[])
      : [];
    const comments: WritingComment[] = [];
    for (const item of rawList) {
      try {
        const parsed = JSON.parse(item) as WritingComment;
        if (parsed && parsed.id && parsed.author && parsed.body) {
          comments.push(parsed);
        }
      } catch {
        /* skip malformed entry */
      }
    }
    return { likes, comments, storage: "upstash" };
  }

  const store = readLocalStore();
  return {
    likes: Math.max(0, store.likes[slug] ?? 0),
    comments: store.comments[slug] ?? [],
    storage: "local",
  };
}

export async function toggleLike(
  slug: string,
  delta: 1 | -1,
): Promise<number> {
  const cfg = getUpstashConfig();
  if (cfg) {
    const key = `writing:likes:${slug}`;
    const [res] = await upstashPipeline(cfg, [
      [delta > 0 ? "INCR" : "DECR", key],
    ]);
    let next = Number(res?.result ?? 0) || 0;
    if (next < 0) {
      await upstashPipeline(cfg, [["SET", key, 0]]);
      next = 0;
    }
    return next;
  }

  const store = readLocalStore();
  const next = Math.max(0, (store.likes[slug] ?? 0) + delta);
  store.likes[slug] = next;
  writeLocalStore(store);
  return next;
}

export async function checkCommentRateLimit(ipHash: string): Promise<boolean> {
  const cfg = getUpstashConfig();
  const key = `writing:rl:comment:${ipHash}`;

  if (cfg) {
    const [incrRes] = await upstashPipeline(cfg, [
      ["INCR", key],
      ["EXPIRE", key, COMMENT_WINDOW_SECONDS, "NX"],
    ]);
    const count = Number(incrRes?.result ?? 1);
    return count <= MAX_COMMENTS_PER_WINDOW;
  }

  const store = readLocalStore();
  const now = Date.now();
  const bucket = store.rateLimits[key];
  if (!bucket || bucket.expiresAt < now) {
    store.rateLimits[key] = {
      count: 1,
      expiresAt: now + COMMENT_WINDOW_SECONDS * 1000,
    };
    writeLocalStore(store);
    return true;
  }
  bucket.count += 1;
  writeLocalStore(store);
  return bucket.count <= MAX_COMMENTS_PER_WINDOW;
}

export async function addComment(
  slug: string,
  author: string,
  body: string,
): Promise<WritingComment> {
  const comment: WritingComment = {
    id: crypto.randomUUID(),
    author,
    body,
    createdAt: new Date().toISOString(),
  };

  const cfg = getUpstashConfig();
  if (cfg) {
    const key = `writing:comments:${slug}`;
    await upstashPipeline(cfg, [
      ["LPUSH", key, JSON.stringify(comment)],
      ["LTRIM", key, 0, MAX_COMMENTS_PER_POST - 1],
    ]);
    return comment;
  }

  const store = readLocalStore();
  const existing = store.comments[slug] ?? [];
  store.comments[slug] = [comment, ...existing].slice(0, MAX_COMMENTS_PER_POST);
  writeLocalStore(store);
  return comment;
}

export async function deleteComment(
  slug: string,
  commentId: string,
): Promise<boolean> {
  const cfg = getUpstashConfig();
  if (cfg) {
    const key = `writing:comments:${slug}`;
    const [listRes] = await upstashPipeline(cfg, [
      ["LRANGE", key, 0, MAX_COMMENTS_PER_POST - 1],
    ]);
    const rawList = Array.isArray(listRes?.result)
      ? (listRes.result as string[])
      : [];
    const target = rawList.find((raw) => {
      try {
        return (JSON.parse(raw) as WritingComment).id === commentId;
      } catch {
        return false;
      }
    });
    if (!target) return false;
    await upstashPipeline(cfg, [["LREM", key, 1, target]]);
    return true;
  }

  const store = readLocalStore();
  const existing = store.comments[slug] ?? [];
  const next = existing.filter((c) => c.id !== commentId);
  if (next.length === existing.length) return false;
  store.comments[slug] = next;
  writeLocalStore(store);
  return true;
}
