"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

let lastAnnouncement = "";

function legacyCopy(text: string): boolean {
  const prev = document.activeElement as HTMLElement | null;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    prev?.focus({ preventScroll: true });
  }
}

interface ShareWritingBarProps {
  title: string;
  blurb?: string;
  slug: string;
  compact?: boolean;
  className?: string;
}

export function ShareWritingBar({
  title,
  blurb,
  slug,
  compact = false,
  className,
}: ShareWritingBarProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const [statusText, setStatusText] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const canonicalUrl = `${site.url}/writing/${slug}`;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const announce = (kind: "copied" | "failed", rawMessage: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    let msg = rawMessage;
    if (msg === lastAnnouncement) msg += "\u00A0";
    lastAnnouncement = msg;

    setStatus(kind);
    setStatusText(msg);

    timerRef.current = setTimeout(() => {
      setStatus("idle");
      setStatusText("");
    }, 2200);
  };

  const getShareUrl = () => {
    if (typeof window !== "undefined" && window.location.hostname === "www.tomiwaphilip.com") {
      return canonicalUrl;
    }
    if (typeof window !== "undefined") {
      return `${window.location.origin}/writing/${slug}`;
    }
    return canonicalUrl;
  };

  const handleCopy = async () => {
    const url = getShareUrl();
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else if (!legacyCopy(url)) {
        throw new Error("Copy failed");
      }
      announce("copied", "Link copied");
    } catch {
      if (legacyCopy(url)) {
        announce("copied", "Link copied");
      } else {
        announce("failed", "Copy failed");
      }
    }
  };

  const handleNativeShare = async () => {
    const url = getShareUrl();
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `${title} — ${site.fullName}`,
          text: blurb || title,
          url,
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }
    await handleCopy();
  };

  const xIntentUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(
    `"${title}" by @TomiwaIsGod`,
  )}&url=${encodeURIComponent(canonicalUrl)}`;

  if (compact) {
    return (
      <span className={cn("relative inline-flex items-center gap-1.5", className)}>
        <button
          type="button"
          onClick={handleCopy}
          data-copied={status === "copied" ? "" : undefined}
          data-failed={status === "failed" ? "" : undefined}
          aria-label={`Copy link to ${title}`}
          className={cn(
            "inline-flex items-center justify-center gap-1.5 min-w-[36px] min-h-[36px] px-2.5 py-1.5 rounded-full border text-xs font-mono-tight uppercase tracking-[0.12em] transition-colors duration-300",
            status === "copied"
              ? "border-[var(--accent)] text-[var(--accent)]"
              : status === "failed"
                ? "border-[#ff7a6c] text-[#ff7a6c]"
                : "border-[var(--line-strong)] text-[var(--fg-dim)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
          )}
        >
          <CopyIcon copied={status === "copied"} />
          <span>{status === "copied" ? "Copied" : "Copy link"}</span>
        </button>
        <span
          role="status"
          className={cn(
            "sr-only transition-opacity duration-200",
            statusText ? "opacity-100" : "opacity-0",
          )}
        >
          {statusText}
        </span>
      </span>
    );
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      <span className="relative inline-flex items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          data-copied={status === "copied" ? "" : undefined}
          data-failed={status === "failed" ? "" : undefined}
          className={cn(
            "inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-full border text-xs font-mono-tight uppercase tracking-[0.14em] transition-colors duration-300",
            status === "copied"
              ? "border-[var(--accent)] text-[var(--accent)] bg-[rgba(212,255,58,0.08)]"
              : status === "failed"
                ? "border-[#ff7a6c] text-[#ff7a6c]"
                : "border-[var(--line-strong)] text-[var(--fg)] bg-[var(--bg-2)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
          )}
        >
          <CopyIcon copied={status === "copied"} />
          <span>{status === "copied" ? "Link copied" : "Copy link"}</span>
        </button>
        <span
          role="status"
          className={cn(
            "pointer-events-none font-mono-tight text-xs text-[var(--accent)] transition-opacity duration-300",
            statusText ? "opacity-100" : "opacity-0",
          )}
        >
          {statusText}
        </span>
      </span>

      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-full border border-[var(--line-strong)] bg-[var(--bg-2)] text-xs font-mono-tight uppercase tracking-[0.14em] text-[var(--fg-dim)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-300"
      >
        <ShareIcon />
        <span>Share</span>
      </button>

      <a
        href={xIntentUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full border border-[var(--line)] text-xs font-mono-tight uppercase tracking-[0.14em] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--fg)] transition-colors duration-300"
      >
        <span>Post on X ↗</span>
      </a>
    </div>
  );
}

function CopyIcon({ copied }: { copied: boolean }) {
  if (copied) {
    return (
      <svg aria-hidden="true" viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8.5L6.5 12L13 4.5" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.5" />
      <path d="M3.5 10.5H3a1.5 1.5 0 0 1-1.5-1.5V3A1.5 1.5 0 0 1 3 1.5h6A1.5 1.5 0 0 1 10.5 3v.5" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2.5v7.5" />
      <path d="M5 5.5L8 2.5l3 3" />
      <path d="M3 9.5v3A1.5 1.5 0 0 0 4.5 14h7a1.5 1.5 0 0 0 1.5-1.5v-3" />
    </svg>
  );
}
