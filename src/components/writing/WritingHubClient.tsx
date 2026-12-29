"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import type { WritingEntry, WritingKind } from "@/lib/writing";
import { ShareWritingBar } from "./ShareWritingBar";
import { cn } from "@/lib/cn";

type TabKey = "all" | WritingKind;

const TABS: { key: TabKey; label: string; description: string }[] = [
  {
    key: "all",
    label: "All",
    description: "Every published essay, short story, and poem.",
  },
  {
    key: "essay",
    label: "Essays & Tech",
    description:
      "Production AI, reinforcement learning, settlement infrastructure, and high-velocity engineering field reports.",
  },
  {
    key: "fiction",
    label: "Fiction",
    description:
      "Short stories and literary pieces set between cities, ledgers, memory, and human ambition.",
  },
  {
    key: "poetry",
    label: "Poetry",
    description:
      "Free verse and lyric poems — the same love of meter and language that inspired Bard, my from-scratch poetry Transformer.",
  },
];

export function WritingHubClient({ posts }: { posts: WritingEntry[] }) {
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [query, setQuery] = useState("");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const counts = useMemo(
    () => ({
      all: posts.length,
      essay: posts.filter((p) => p.kind === "essay").length,
      fiction: posts.filter((p) => p.kind === "fiction").length,
      poetry: posts.filter((p) => p.kind === "poetry").length,
    }),
    [posts],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (activeTab !== "all" && post.kind !== activeTab) return false;
      if (!q) return true;
      const haystack = [
        post.title,
        post.blurb,
        post.tag,
        post.kind,
        post.form ?? "",
        ...(post.keywords ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [posts, activeTab, query]);

  const selectTab = (key: TabKey, idx: number) => {
    setActiveTab(key);
    tabRefs.current[idx]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % TABS.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = TABS.length - 1;
    else return;

    e.preventDefault();
    selectTab(TABS[nextIdx].key, nextIdx);
    tabRefs.current[nextIdx]?.focus();
  };

  const activeMeta = TABS.find((t) => t.key === activeTab) ?? TABS[0];

  return (
    <div>
      {/* Controls */}
      <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.9)] backdrop-blur-md p-4 md:p-6 mb-10 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter writing by genre"
            className="tab-scroller items-center gap-1 border-b border-[var(--line)] md:border-b-0"
          >
            {TABS.map((tab, idx) => {
              const selected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`writing-tab-${tab.key}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(tab.key, idx)}
                  onKeyDown={(e) => onTabKeyDown(e, idx)}
                  className={cn(
                    "tab-btn px-4 py-2.5 text-xs font-mono-tight uppercase tracking-[0.14em] transition-colors duration-300 min-h-[44px] inline-flex items-center gap-2",
                    selected
                      ? "text-[var(--fg)]"
                      : "text-[var(--muted)] hover:text-[var(--fg)]",
                  )}
                >
                  <span>{tab.label}</span>
                  <span className="text-[11px] text-[var(--muted)]">
                    {counts[tab.key]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative md:w-72">
            <label htmlFor="writing-search" className="sr-only">
              Search essays, fiction, and poetry
            </label>
            <input
              id="writing-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles, themes, tags..."
              className="w-full min-h-[44px] rounded-full border border-[var(--line-strong)] bg-[var(--bg)] pl-4 pr-10 text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono-tight text-[var(--muted)] hover:text-[var(--fg)]"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--line)] text-xs font-mono-tight text-[var(--muted)]">
          <span>{activeMeta.description}</span>
          <span className="text-[var(--fg-dim)] uppercase tracking-[0.14em]">
            {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
          </span>
        </div>
      </div>

      {/* Results */}
      <div role="tabpanel" aria-labelledby={`writing-tab-${activeTab}`}>
        {filtered.length === 0 ? (
          <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.88)] p-10 text-center">
            <p className="font-display text-2xl text-[var(--fg)] mb-2">
              No pieces matched that search
            </p>
            <p className="text-[var(--fg-dim)] mb-6">
              Try a broader term or switch back to all genres.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveTab("all");
              }}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] font-mono-tight text-xs uppercase tracking-[0.14em] font-semibold"
            >
              Show all writing
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {filtered.map((post) => {
              const isLiterary = post.kind === "fiction" || post.kind === "poetry";
              const firstStanza =
                post.kind === "poetry"
                  ? post.body.find((b) => b.type === "stanza")
                  : undefined;

              return (
                <article
                  key={post.slug}
                  className="group rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.9)] backdrop-blur-md p-6 md:p-8 flex flex-col justify-between hover:border-[var(--line-strong)] transition-colors duration-300"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                      <span
                        className={cn(
                          "font-mono-tight text-xs uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full border",
                          isLiterary
                            ? "text-[var(--accent-warm)] border-[color-mix(in_oklab,var(--accent-warm)_40%,transparent)]"
                            : post.tag === "ai"
                              ? "text-[var(--accent)] border-[color-mix(in_oklab,var(--accent)_40%,transparent)]"
                              : post.tag === "web3"
                                ? "text-[var(--accent-2-text)] border-[color-mix(in_oklab,var(--accent-2-text)_40%,transparent)]"
                                : "text-[var(--fg)] border-[var(--line-strong)]",
                        )}
                      >
                        {post.form ?? post.kind}
                      </span>
                      <span className="font-mono-tight text-xs text-[var(--muted)] uppercase tracking-[0.14em]">
                        {post.date} · {post.read}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl md:text-3xl leading-[1.12] text-[var(--fg)] mb-3">
                      <Link
                        href={`/writing/${post.slug}`}
                        data-cursor="link"
                        className="hover:text-[var(--accent)] transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-[var(--fg-dim)] text-sm md:text-base leading-relaxed prose-copy">
                      {post.blurb}
                    </p>

                    {firstStanza && firstStanza.type === "stanza" && (
                      <blockquote className="mt-5 pl-4 border-l border-[color-mix(in_oklab,var(--accent-warm)_45%,transparent)] font-serif-italic text-lg leading-relaxed text-[var(--fg-dim)]">
                        {firstStanza.lines.slice(0, 3).map((line, idx) => (
                          <div key={idx}>{line}</div>
                        ))}
                      </blockquote>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                    <ShareWritingBar
                      title={post.title}
                      blurb={post.blurb}
                      slug={post.slug}
                      compact
                    />
                    <Link
                      href={`/writing/${post.slug}`}
                      data-cursor="link"
                      className="font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--accent)] hover:underline underline-offset-4"
                    >
                      {post.kind === "poetry"
                        ? "Read poem →"
                        : post.kind === "fiction"
                          ? "Read story →"
                          : "Read essay →"}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Cross-link tying Poetry & AI together via Bard */}
      <aside className="mt-12 rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.88)] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="eyebrow text-[var(--accent-warm)] mb-2">
            Where verse meets deep learning
          </p>
          <h3 className="font-display text-2xl md:text-3xl text-[var(--fg)]">
            I also trained a poetry &amp; drama Transformer from scratch.
          </h3>
          <p className="text-[var(--fg-dim)] mt-2 max-w-2xl prose-copy">
            Bard combines custom BPE tokenization, RMSNorm, RoPE, GQA, SwiGLU,
            CMUdict rhyme/meter reranking, LoRA poet &amp; playwright adapters, and
            GRPO reinforcement learning — built locally in pure PyTorch.
          </p>
        </div>
        <Link
          href="/work/bard"
          data-cursor="link"
          className="inline-flex items-center justify-center shrink-0 px-5 py-2.5 rounded-full border border-[var(--line-strong)] font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
        >
          Read the Bard case study →
        </Link>
      </aside>
    </div>
  );
}
