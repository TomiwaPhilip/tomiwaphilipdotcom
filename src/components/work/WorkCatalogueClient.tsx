"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import {
  careerCatalogue,
  categoryMeta,
  type CatalogueItem,
  type WorkCategory,
} from "@/lib/catalogue";
import { cn } from "@/lib/cn";

type FilterKey = "all" | WorkCategory;

const FILTER_ORDER: FilterKey[] = [
  "all",
  "ai",
  "systems",
  "web3",
  "product",
  "education",
];

const categoryAccent: Record<WorkCategory, string> = {
  ai: "var(--accent)",
  systems: "var(--accent)",
  web3: "var(--accent-2-text)",
  product: "var(--fg)",
  education: "var(--accent-warm)",
};

export function WorkCatalogueClient() {
  const [activeCategory, setActiveCategory] = useState<FilterKey>("all");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"cards" | "index">("cards");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const counts = useMemo(() => {
    const map: Record<FilterKey, number> = {
      all: careerCatalogue.length,
      ai: 0,
      systems: 0,
      web3: 0,
      product: 0,
      education: 0,
    };
    for (const item of careerCatalogue) {
      map[item.category]++;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return careerCatalogue.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.title,
        item.org,
        item.role,
        item.year,
        item.period,
        item.summary,
        item.highlight,
        ...item.stack,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, query]);

  const selectTab = (key: FilterKey, index: number) => {
    setActiveCategory(key);
    tabRefs.current[index]?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  };

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % FILTER_ORDER.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + FILTER_ORDER.length) % FILTER_ORDER.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = FILTER_ORDER.length - 1;
    else return;

    e.preventDefault();
    const nextKey = FILTER_ORDER[nextIdx];
    selectTab(nextKey, nextIdx);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <div>
      {/* Controls bar */}
      <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.9)] backdrop-blur-md p-4 md:p-6 mb-10 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Accessible single-row scrollable tablist */}
          <div
            role="tablist"
            aria-label="Filter career catalogue by discipline"
            className="tab-scroller items-center gap-1 border-b border-[var(--line)] lg:border-b-0"
          >
            {FILTER_ORDER.map((key, idx) => {
              const selected = activeCategory === key;
              const label =
                key === "all" ? "All work" : categoryMeta[key].shortLabel;
              return (
                <button
                  key={key}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`work-tab-${key}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(key, idx)}
                  onKeyDown={(e) => onTabKeyDown(e, idx)}
                  className={cn(
                    "tab-btn px-3.5 py-2.5 text-xs font-mono-tight uppercase tracking-[0.14em] transition-colors duration-300 min-h-[44px] inline-flex items-center gap-2",
                    selected
                      ? "text-[var(--fg)]"
                      : "text-[var(--muted)] hover:text-[var(--fg)]",
                  )}
                >
                  <span>{label}</span>
                  <span className="text-[11px] text-[var(--muted)]">
                    {counts[key]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search + view switcher */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            <div className="relative flex-1 sm:w-72">
              <label htmlFor="catalogue-search" className="sr-only">
                Search projects, organizations, or technologies
              </label>
              <input
                id="catalogue-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, orgs, stack..."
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

            <div
              role="group"
              aria-label="Catalogue layout"
              className="inline-flex rounded-full border border-[var(--line-strong)] bg-[var(--bg)] p-1 shrink-0"
            >
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                aria-pressed={viewMode === "cards"}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-mono-tight uppercase tracking-[0.14em] transition-colors min-h-[34px]",
                  viewMode === "cards"
                    ? "bg-[var(--accent)] text-[var(--accent-ink)] font-semibold"
                    : "text-[var(--fg-dim)] hover:text-[var(--fg)]",
                )}
              >
                Cards
              </button>
              <button
                type="button"
                onClick={() => setViewMode("index")}
                aria-pressed={viewMode === "index"}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-mono-tight uppercase tracking-[0.14em] transition-colors min-h-[34px]",
                  viewMode === "index"
                    ? "bg-[var(--accent)] text-[var(--accent-ink)] font-semibold"
                    : "text-[var(--fg-dim)] hover:text-[var(--fg)]",
                )}
              >
                Index
              </button>
            </div>
          </div>
        </div>

        {/* Active category explanation + count */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--line)] text-xs font-mono-tight text-[var(--muted)]">
          <span>
            {activeCategory === "all"
              ? "Every documented system, venture, organization contribution, and open-source build across 2017–2026."
              : categoryMeta[activeCategory].description}
          </span>
          <span className="text-[var(--fg-dim)] uppercase tracking-[0.14em] shrink-0">
            Showing {filtered.length} of {careerCatalogue.length}
          </span>
        </div>
      </div>

      {/* Results panel */}
      <div
        role="tabpanel"
        aria-labelledby={`work-tab-${activeCategory}`}
      >
        {filtered.length === 0 ? (
          <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.88)] p-10 text-center">
            <p className="font-display text-2xl text-[var(--fg)] mb-2">
              No matching works found
            </p>
            <p className="text-[var(--fg-dim)] mb-6 max-w-md mx-auto">
              Nothing in the catalogue matched &ldquo;{query}&rdquo; in this discipline.
              Try another keyword or clear the active filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("all");
              }}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] font-mono-tight text-xs uppercase tracking-[0.14em] font-semibold hover:opacity-90 transition-opacity"
            >
              Reset filters
            </button>
          </div>
        ) : viewMode === "cards" ? (
          <div className="grid md:grid-cols-2 gap-4">
            {filtered.map((item) => (
              <CatalogueCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.9)] overflow-hidden">
            <div className="hidden md:grid md:grid-cols-12 gap-4 px-6 py-3.5 border-b border-[var(--line)] text-xs font-mono-tight uppercase tracking-[0.16em] text-[var(--muted)]">
              <div className="col-span-1">Year</div>
              <div className="col-span-4">Project &amp; Org</div>
              <div className="col-span-4">Measured Highlight</div>
              <div className="col-span-3 text-right">Links</div>
            </div>
            <ul className="divide-y divide-[var(--line)]">
              {filtered.map((item) => (
                <CatalogueRow key={item.id} item={item} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function CatalogueCard({ item }: { item: CatalogueItem }) {
  const accent = categoryAccent[item.category];
  return (
    <article className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.9)] backdrop-blur-md p-6 md:p-7 flex flex-col justify-between hover:border-[var(--line-strong)] transition-colors duration-300">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span
              className="font-mono-tight text-xs uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full border"
              style={{
                color: accent,
                borderColor: `color-mix(in oklab, ${accent} 35%, transparent)`,
              }}
            >
              {categoryMeta[item.category].shortLabel}
            </span>
            <span className="font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              {item.status}
            </span>
          </div>
          <span className="font-mono-tight text-xs text-[var(--muted)]">
            {item.period}
          </span>
        </div>

        <h2 className="font-display text-2xl md:text-3xl leading-tight text-[var(--fg)]">
          {item.caseStudySlug ? (
            <Link
              href={`/work/${item.caseStudySlug}`}
              data-cursor="link"
              className="hover:text-[var(--accent)] transition-colors"
            >
              {item.title}
            </Link>
          ) : (
            item.title
          )}
        </h2>
        <p className="font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--muted)] mt-1.5">
          {item.org} · {item.role}
        </p>

        <p className="text-[var(--fg-dim)] text-sm md:text-base leading-relaxed mt-4 prose-copy">
          {item.summary}
        </p>

        <div className="mt-4 rounded-[var(--radius)] border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-xs md:text-sm font-mono-tight text-[var(--fg)]">
          <span className="text-[var(--accent)] mr-2" aria-hidden>
            ◆
          </span>
          {item.highlight}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {item.stack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono-tight text-[var(--fg-dim)] border border-[var(--line)] rounded-full px-2.5 py-0.5"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs font-mono-tight uppercase tracking-[0.14em]">
          {item.caseStudySlug && (
            <Link
              href={`/work/${item.caseStudySlug}`}
              data-cursor="link"
              className="text-[var(--accent)] hover:underline underline-offset-4"
            >
              Case study →
            </Link>
          )}
          {item.repoUrl && (
            <a
              href={item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              className="text-[var(--fg-dim)] hover:text-[var(--fg)] transition-colors"
            >
              GitHub ↗
            </a>
          )}
          {item.liveUrl && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              className="text-[var(--fg-dim)] hover:text-[var(--fg)] transition-colors"
            >
              Live ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function CatalogueRow({ item }: { item: CatalogueItem }) {
  const accent = categoryAccent[item.category];
  return (
    <li className="px-5 md:px-6 py-4 md:grid md:grid-cols-12 gap-4 items-center hover:bg-[var(--bg-2)] transition-colors">
      <div className="md:col-span-1 font-mono-tight text-xs text-[var(--muted)] mb-1 md:mb-0">
        {item.year}
      </div>
      <div className="md:col-span-4 mb-2 md:mb-0">
        <div className="font-display text-lg text-[var(--fg)] leading-snug">
          {item.caseStudySlug ? (
            <Link
              href={`/work/${item.caseStudySlug}`}
              className="hover:text-[var(--accent)] transition-colors"
            >
              {item.title}
            </Link>
          ) : (
            item.title
          )}
        </div>
        <div className="font-mono-tight text-xs text-[var(--muted)] mt-0.5 flex flex-wrap items-center gap-2">
          <span>{item.org}</span>
          <span>·</span>
          <span style={{ color: accent }}>{categoryMeta[item.category].shortLabel}</span>
        </div>
      </div>
      <div className="md:col-span-4 text-sm text-[var(--fg-dim)] mb-3 md:mb-0">
        {item.highlight}
      </div>
      <div className="md:col-span-3 flex flex-wrap md:justify-end items-center gap-3 text-xs font-mono-tight uppercase tracking-[0.14em]">
        {item.caseStudySlug && (
          <Link
            href={`/work/${item.caseStudySlug}`}
            className="text-[var(--accent)] hover:underline underline-offset-4"
          >
            Case study →
          </Link>
        )}
        {item.repoUrl && (
          <a
            href={item.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--fg-dim)] hover:text-[var(--fg)]"
          >
            GitHub ↗
          </a>
        )}
        {item.liveUrl && (
          <a
            href={item.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--fg-dim)] hover:text-[var(--fg)]"
          >
            Live ↗
          </a>
        )}
      </div>
    </li>
  );
}
