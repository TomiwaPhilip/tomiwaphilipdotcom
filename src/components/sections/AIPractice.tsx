"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { aiProofPillars } from "@/lib/catalogue";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function AIPractice() {
  return (
    <section
      id="ai-practice"
      className="relative px-[var(--gutter)] py-24 md:py-36"
    >
      <div className="max-w-[var(--max)] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 grid md:grid-cols-12 gap-6 items-end"
        >
          <div className="md:col-span-7">
            <p className="eyebrow mb-4 text-[var(--accent)]">
              [02] · AI engineering reputation
            </p>
            <h2 className="h-display text-4xl md:text-6xl leading-[0.96]">
              AI depth beyond{" "}
              <span className="font-serif-italic text-[var(--accent)]">
                knowing languages
              </span>
              .
            </h2>
          </div>
          <div className="md:col-span-5 flex flex-col gap-4 md:items-end">
            <p className="text-[var(--fg-dim)] text-base md:text-lg leading-relaxed prose-copy">
              Modern engineering teams hire for AI judgment: who can build models,
              design agent memory, write eval gates, and keep unit economics honest
              under real traffic.
            </p>
            <MagneticButton href="/ai" variant="ghost">
              Inspect full AI benchmarks →
            </MagneticButton>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {aiProofPillars.map((pillar, idx) => (
            <motion.article
              key={pillar.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.88)] backdrop-blur-md p-6 md:p-8 flex flex-col justify-between hover:border-[var(--line-strong)] transition-colors duration-300"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-6">
                  <span className="font-mono-tight text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                    {pillar.index}
                  </span>
                  <div className="text-right">
                    <div className="font-display text-2xl md:text-3xl text-[var(--accent)] leading-none">
                      {pillar.metric}
                    </div>
                    <div className="font-mono-tight text-xs text-[var(--muted)] mt-1">
                      {pillar.metricLabel}
                    </div>
                  </div>
                </div>

                <h3 className="font-display text-2xl md:text-3xl leading-tight text-[var(--fg)] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm font-mono-tight text-[var(--fg-dim)] mb-4">
                  {pillar.subtitle}
                </p>
                <p className="text-[var(--fg-dim)] text-base leading-relaxed prose-copy mb-6">
                  {pillar.proof}
                </p>
              </div>

              <div className="pt-5 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {pillar.systems.map((sys) => (
                    <span
                      key={sys}
                      className="font-mono-tight text-xs px-2.5 py-1 rounded-full border border-[var(--line-strong)] text-[var(--fg-dim)]"
                    >
                      {sys}
                    </span>
                  ))}
                </div>
                <Link
                  href={pillar.href}
                  data-cursor="link"
                  className="font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--accent)] hover:underline underline-offset-4"
                >
                  Read proof →
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
