import { NextResponse, type NextRequest } from "next/server";
import {
  addComment,
  checkCommentRateLimit,
  deleteComment,
  getEngagement,
  hashClientIp,
  toggleLike,
} from "@/lib/engagement";
import { getWritingBySlugAsync } from "@/lib/writing";

export const dynamic = "force-dynamic";

const SLUG_RE = /^[a-z0-9-]+$/;

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip")?.trim() || "127.0.0.1";
}

function sanitizeText(str: string): string {
  return str.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

async function validateSlug(slug: string): Promise<boolean> {
  if (!SLUG_RE.test(slug) || slug.length > 140) return false;
  const entry = await getWritingBySlugAsync(slug);
  return Boolean(entry);
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  if (!(await validateSlug(slug))) {
    return NextResponse.json({ error: "Piece not found." }, { status: 404 });
  }

  try {
    const data = await getEngagement(slug);
    return NextResponse.json(data, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      { error: "Could not load likes and comments right now." },
      { status: 503 },
    );
  }
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  if (!(await validateSlug(slug))) {
    return NextResponse.json({ error: "Piece not found." }, { status: 404 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request format." }, { status: 400 });
  }

  const action = payload.action;

  if (action === "like" || action === "unlike") {
    try {
      const likes = await toggleLike(slug, action === "like" ? 1 : -1);
      return NextResponse.json({ likes });
    } catch {
      return NextResponse.json(
        { error: "Could not update like right now. Please try again." },
        { status: 503 },
      );
    }
  }

  if (action === "comment") {
    // Silent honeypot check for spam bots
    if (typeof payload.website === "string" && payload.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    const author = typeof payload.author === "string" ? sanitizeText(payload.author) : "";
    const body = typeof payload.body === "string" ? sanitizeText(payload.body) : "";

    if (author.length < 2 || author.length > 60) {
      return NextResponse.json(
        { error: "Please enter a name between 2 and 60 characters." },
        { status: 400 },
      );
    }

    if (body.length < 2 || body.length > 1200) {
      return NextResponse.json(
        { error: "Please enter a comment between 2 and 1,200 characters." },
        { status: 400 },
      );
    }

    const ipHash = hashClientIp(getClientIp(req));
    const allowed = await checkCommentRateLimit(ipHash);
    if (!allowed) {
      return NextResponse.json(
        { error: "You've posted several comments recently. Please wait a few minutes before posting again." },
        { status: 429 },
      );
    }

    try {
      const comment = await addComment(slug, author, body);
      return NextResponse.json({ comment }, { status: 201 });
    } catch {
      return NextResponse.json(
        { error: "Could not save your comment right now. Please try again." },
        { status: 503 },
      );
    }
  }

  return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const adminSecret = process.env.COMMENTS_ADMIN_SECRET?.trim();
  const auth = req.headers.get("authorization") ?? "";
  if (!adminSecret || auth !== `Bearer ${adminSecret}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { slug } = await context.params;
  if (!SLUG_RE.test(slug)) {
    return NextResponse.json({ error: "Invalid slug." }, { status: 400 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const commentId = typeof payload.commentId === "string" ? payload.commentId.trim() : "";
  if (!commentId) {
    return NextResponse.json({ error: "Missing commentId." }, { status: 400 });
  }

  const deleted = await deleteComment(slug, commentId);
  if (!deleted) {
    return NextResponse.json({ error: "Comment not found." }, { status: 404 });
  }

  return NextResponse.json({ deleted: true });
}
