"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

export function ResumeActions() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const url = `${site.url}/resume`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="print-hide mb-6 flex flex-wrap items-center justify-between gap-4">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
      >
        <span aria-hidden>←</span> back home
      </Link>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-full border border-[var(--line-strong)] bg-[var(--bg-2)] font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
        >
          {copied ? "Link copied ✓" : "Copy resume link"}
        </button>

        <a
          href="/Tomiwa-Philip-Resume.pdf"
          download="Tomiwa-Philip-Resume.pdf"
          className="inline-flex items-center justify-center gap-2 min-h-[40px] px-5 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] font-mono-tight text-xs font-semibold uppercase tracking-[0.14em] hover:opacity-90 transition-opacity"
        >
          Download 1-Page PDF ↓
        </a>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-full border border-[var(--line-strong)] bg-[var(--bg-2)] font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--fg-dim)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
        >
          Print
        </button>
      </div>
    </div>
  );
}
