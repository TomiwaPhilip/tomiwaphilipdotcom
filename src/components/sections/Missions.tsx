"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { missions, type Mission } from "@/lib/content";
import { careerCatalogue } from "@/lib/catalogue";
import { MagneticButton } from "@/components/ui/MagneticButton";

const featuredSlugs = [
  "shakes-labs",
  "vouchify",
  "counselai",
  "firedb",
  "rl-last-mile",
  "bard",
];

export function Missions() {
  const featured = featuredSlugs
    .map((slug) => missions.find((m) => m.slug === slug))
    .filter((m): m is Mission => Boolean(m));

  return (
    <section
      id="work"
      className="relative px-[var(--gutter)] py-24 md:py-36"
    >
      <div className="max-w-[var(--max)] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="eyebrow mb-4">[03] · selected case studies</p>
            <h2 className="h-display text-4xl md:text-6xl leading-[0.96]">
              Engines{" "}
              <span className="font-serif-italic text-[var(--accent)]">
                I&apos;ve built
              </span>
              .
            </h2>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <p className="max-w-md text-[var(--fg-dim)] text-base md:text-lg prose-copy">
              Six flagship deep dives across AI, Rust systems, RL, and multi-chain
              settlement — out of {careerCatalogue.length} documented career works.
            </p>
            <MagneticButton href="/work" variant="accent">
              View all {careerCatalogue.length} catalogued works →
            </MagneticButton>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {featured.map((m, i) => (
            <MissionCard key={m.slug} mission={m} index={i + 1} />
          ))}
        </div>

        {/* Full catalogue callout bar */}
        <div className="mt-6 rounded-[var(--radius-lg)] border border-[var(--line-strong)] bg-[rgba(18,18,20,0.9)] backdrop-blur-md p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="eyebrow text-[var(--accent)] mb-2">Complete Career Archive</p>
            <h3 className="font-display text-2xl md:text-3xl text-[var(--fg)]">
              Want the full picture from 2017 to today?
            </h3>
            <p className="text-[var(--fg-dim)] mt-2 max-w-2xl prose-copy">
              Search and filter all {careerCatalogue.length} catalogued works across 15+
              organizations — including Auramax Brain, VeriTalent, Nigeria Health Watch,
              Zet.money, Mileston, Nuclyex, HandyNexus, RL-RecSys, and open-source tools.
            </p>
          </div>
          <MagneticButton href="/work" variant="ghost" className="shrink-0">
            Open full catalogue →
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

function MissionCard({ mission, index }: { mission: Mission; index: number }) {
  const axisAccent =
    mission.axis === "ai"
      ? "var(--accent)"
      : mission.axis === "web3"
        ? "var(--accent-2-text)"
        : "var(--fg)";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.88)] backdrop-blur-md p-6 md:p-8 flex flex-col justify-between hover:border-[var(--line-strong)] transition-colors duration-300"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono-tight text-xs text-[var(--muted)]">
              {String(index).padStart(2, "0")}
            </span>
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono-tight uppercase tracking-[0.14em]"
              style={{
                color: axisAccent,
                border: `1px solid color-mix(in oklab, ${axisAccent} 35%, transparent)`,
              }}
            >
              {mission.axis === "both" ? "AI · WEB3" : mission.axis.toUpperCase()}
            </span>
          </div>
          <span className="text-[var(--muted)] text-xs font-mono-tight uppercase tracking-[0.14em]">
            {mission.period}
          </span>
        </div>

        <h3 className="h-display text-3xl md:text-4xl leading-[0.98] text-[var(--fg)]">
          <Link
            href={`/work/${mission.slug}`}
            data-cursor="link"
            className="hover:text-[var(--accent)] transition-colors"
          >
            {mission.company}
          </Link>
        </h3>
        <p className="font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--muted)] mt-2">
          {mission.role}
        </p>

        <p className="text-[var(--fg-dim)] mt-4 text-base leading-relaxed prose-copy">
          {mission.oneLiner}
        </p>

        {/* Compact metrics row */}
        <div className="mt-6 grid grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)] rounded-[var(--radius)] overflow-hidden">
          {mission.metrics.map((m) => (
            <div key={m.label} className="bg-[var(--bg)] p-3.5">
              <div className="font-display text-xl md:text-2xl text-[var(--fg)] leading-none">
                {m.value}
                {m.suffix && <span className="text-[var(--accent)]">{m.suffix}</span>}
              </div>
              <div className="mt-1.5 font-mono-tight text-[11px] text-[var(--muted)] leading-tight">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-5 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {mission.stack.slice(0, 4).map((t) => (
            <span
              key={t}
              className="text-xs font-mono-tight text-[var(--fg-dim)] border border-[var(--line)] rounded-full px-2.5 py-0.5"
            >
              {t}
            </span>
          ))}
        </div>
        <Link
          href={`/work/${mission.slug}`}
          data-cursor="link"
          className="font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--accent)] hover:underline underline-offset-4"
        >
          Read case study →
        </Link>
      </div>
    </motion.article>
  );
}
