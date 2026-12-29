"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { WritingComment } from "@/lib/engagement";
import { cn } from "@/lib/cn";

interface WritingEngagementProps {
  slug: string;
  kind: "essay" | "fiction" | "poetry";
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

const AUTHOR_STORAGE_KEY = "reader:writing:name";

export function WritingEngagement({ slug, kind }: WritingEngagementProps) {
  const storageKey = `liked:writing:${slug}`;
  const isLiterary = kind === "poetry" || kind === "fiction";
  const accentText = isLiterary ? "text-[var(--accent-warm)]" : "text-[var(--accent)]";
  const accentBorder = isLiterary ? "border-[var(--accent-warm)]" : "border-[var(--accent)]";

  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [likePending, setLikePending] = useState(false);
  const [comments, setComments] = useState<WritingComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch(`/api/writing/${encodeURIComponent(slug)}/engagement`, {
          cache: "no-store",
        });
        if (!res.ok) throw new Error("Failed to load");
        const data = (await res.json()) as {
          likes: number;
          comments: WritingComment[];
        };
        if (!cancelled) {
          setLikes(data.likes ?? 0);
          setComments(data.comments ?? []);
          try {
            setLiked(localStorage.getItem(storageKey) === "1");
            const savedName = localStorage.getItem(AUTHOR_STORAGE_KEY);
            if (savedName) setAuthor((prev) => prev || savedName);
          } catch {
            /* ignore storage restrictions */
          }
          setLoadError(null);
        }
      } catch {
        if (!cancelled) {
          setLoadError("Could not load comments right now. Refresh to try again.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [slug, storageKey]);

  const handleToggleLike = async () => {
    if (likePending) return;
    const nextLiked = !liked;
    const prevLikes = likes;

    // Optimistic update
    setLiked(nextLiked);
    setLikes(Math.max(0, prevLikes + (nextLiked ? 1 : -1)));
    setLikePending(true);

    try {
      const res = await fetch(`/api/writing/${encodeURIComponent(slug)}/engagement`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: nextLiked ? "like" : "unlike" }),
      });
      if (!res.ok) throw new Error("Like failed");
      const data = (await res.json()) as { likes: number };
      setLikes(data.likes);
      try {
        localStorage.setItem(storageKey, nextLiked ? "1" : "0");
      } catch {
        /* ignore */
      }
    } catch {
      // Revert optimistic state cleanly
      setLiked(!nextLiked);
      setLikes(prevLikes);
      setStatusMessage("Couldn't save your appreciation. Try again.");
    } finally {
      setLikePending(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setStatusMessage("");

    const trimmedAuthor = author.trim();
    const trimmedBody = body.trim();

    if (trimmedAuthor.length < 2) {
      setFormError("Please enter your name (at least 2 characters).");
      return;
    }
    if (trimmedBody.length < 2) {
      setFormError("Please write a short comment before posting.");
      return;
    }
    if (trimmedBody.length > 1200) {
      setFormError("Please keep your comment under 1,200 characters.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`/api/writing/${encodeURIComponent(slug)}/engagement`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "comment",
          author: trimmedAuthor,
          body: trimmedBody,
          website,
        }),
      });
      const data = (await res.json()) as {
        comment?: WritingComment;
        error?: string;
      };
      if (!res.ok) {
        setFormError(data.error ?? "Could not post your comment. Please try again.");
        return;
      }
      if (data.comment) {
        setComments((prev) => [data.comment!, ...prev]);
      }
      try {
        localStorage.setItem(AUTHOR_STORAGE_KEY, trimmedAuthor);
      } catch {
        /* ignore storage restrictions */
      }
      setBody("");
      setStatusMessage("Comment posted.");
    } catch {
      setFormError("Network error while posting. Your text is still here — please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="engagement-heading"
      className="mt-14 pt-10 border-t border-[var(--line)] space-y-10"
    >
      {/* Appreciation / Like row */}
      <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.9)] backdrop-blur-md p-6 md:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="eyebrow mb-1">Appreciation</p>
          <p className="text-sm md:text-base text-[var(--fg-dim)] prose-copy">
            {kind === "poetry"
              ? "If a line stayed with you, leave a mark below."
              : kind === "fiction"
                ? "Enjoyed this story? Leave a like or a note below."
                : "Found this field report useful? Leave a like or join the discussion."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggleLike}
          aria-pressed={liked}
          aria-label={
            liked
              ? `Remove like (${likes} total)`
              : `Like this piece (${likes} total)`
          }
          className={cn(
            "inline-flex items-center justify-center gap-2.5 shrink-0 min-h-[44px] px-5 py-2.5 rounded-full border font-mono-tight text-xs uppercase tracking-[0.14em] transition-[background-color,border-color,color,transform] duration-300 active:scale-[0.97]",
            liked
              ? `${accentBorder} ${accentText} bg-[rgba(212,255,58,0.08)]`
              : "border-[var(--line-strong)] text-[var(--fg)] bg-[var(--bg)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
          )}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="w-4 h-4 shrink-0"
            fill={liked ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M10 17.2s-6.5-4.1-6.5-9.1A3.9 3.9 0 0 1 10 5.4a3.9 3.9 0 0 1 6.5 2.7c0 5-6.5 9.1-6.5 9.1Z" />
          </svg>
          <span>{liked ? "Liked" : "Like"}</span>
          <span className="px-2 py-0.5 rounded-full bg-[rgba(244,244,242,0.08)] text-[var(--fg)]">
            {likes}
          </span>
        </button>
      </div>

      {/* Comments */}
      <div>
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2 id="engagement-heading" className="font-display text-2xl md:text-3xl text-[var(--fg)]">
            Reader Notes{" "}
            <span className="font-mono-tight text-sm text-[var(--muted)] font-normal">
              ({comments.length})
            </span>
          </h2>
          <span role="status" className="font-mono-tight text-xs text-[var(--accent)]">
            {statusMessage}
          </span>
        </div>

        {/* Comment form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.9)] backdrop-blur-md p-5 md:p-7 space-y-4 mb-8"
        >
          {/* Honeypot field hidden from human visitors */}
          <div aria-hidden="true" className="sr-only">
            <label htmlFor={`website-${slug}`}>Website</label>
            <input
              id={`website-${slug}`}
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor={`comment-author-${slug}`}
              className="block font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--muted)] mb-2"
            >
              Your name
            </label>
            <input
              id={`comment-author-${slug}`}
              type="text"
              required
              maxLength={60}
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="e.g. Ada Lovelace"
              className="w-full min-h-[44px] rounded-[var(--radius)] border border-[var(--line-strong)] bg-[var(--bg)] px-4 text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor={`comment-body-${slug}`}
                className="block font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--muted)]"
              >
                Comment
              </label>
              <span className="font-mono-tight text-[11px] text-[var(--muted)]">
                {body.length} / 1200
              </span>
            </div>
            <textarea
              id={`comment-body-${slug}`}
              required
              rows={3}
              maxLength={1200}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Share a thought, reaction, or question — no account required."
              className="w-full rounded-[var(--radius)] border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none transition-colors resize-y"
            />
          </div>

          {formError && (
            <p role="alert" className="text-sm text-[#ff7a6c] font-mono-tight">
              {formError}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="font-mono-tight text-xs text-[var(--muted)]">
              No login needed · public note
            </span>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] font-mono-tight text-xs font-semibold uppercase tracking-[0.14em] hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              {submitting ? "Posting…" : "Post comment"}
            </button>
          </div>
        </form>

        {/* Comments list */}
        {loading ? (
          <div className="space-y-3" aria-busy="true">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="rounded-[var(--radius)] border border-[var(--line)] bg-[rgba(18,18,20,0.7)] p-5 animate-pulse space-y-2.5"
              >
                <div className="h-3.5 w-32 rounded bg-[var(--bg-elev)]" />
                <div className="h-4 w-3/4 rounded bg-[var(--bg-elev)]" />
              </div>
            ))}
          </div>
        ) : loadError ? (
          <div className="rounded-[var(--radius)] border border-[var(--line)] bg-[rgba(18,18,20,0.85)] p-6 text-sm text-[var(--fg-dim)]">
            {loadError}
          </div>
        ) : comments.length === 0 ? (
          <div className="rounded-[var(--radius)] border border-[var(--line)] bg-[rgba(18,18,20,0.72)] p-7 text-center">
            <p className="font-display text-lg text-[var(--fg)] mb-1">
              No notes yet
            </p>
            <p className="text-sm text-[var(--fg-dim)]">
              Be the first reader to leave a reaction or reflection above.
            </p>
          </div>
        ) : (
          <ol className="space-y-3">
            {comments.map((c) => (
              <li
                key={c.id}
                className="rounded-[var(--radius)] border border-[var(--line)] bg-[rgba(18,18,20,0.88)] p-5 md:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <span className="font-display text-lg text-[var(--fg)]">
                    {c.author}
                  </span>
                  <time
                    dateTime={c.createdAt}
                    className="font-mono-tight text-xs text-[var(--muted)]"
                  >
                    {formatDate(c.createdAt)}
                  </time>
                </div>
                <p className="text-sm md:text-base text-[var(--fg-dim)] leading-relaxed whitespace-pre-wrap break-words prose-copy">
                  {c.body}
                </p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
