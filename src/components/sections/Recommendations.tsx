"use client";

import { motion } from "motion/react";
import type { Recommendation } from "@/lib/recommendations";

export function Recommendations({ items }: { items: Recommendation[] }) {
  if (items.length === 0) return null;

  return (
    <section
      id="recommendations"
      className="relative px-[var(--gutter)] py-24 md:py-36"
    >
      <div className="max-w-[var(--max)] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 grid md:grid-cols-12 gap-6 items-end"
        >
          <div className="md:col-span-7">
            <p className="eyebrow text-[var(--accent)] mb-4">
              Endorsements &amp; recommendations
            </p>
            <h2 className="h-display text-4xl md:text-6xl leading-[0.96]">
              From founders &amp; teams{" "}
              <span className="font-serif-italic text-[var(--accent)]">
                I&apos;ve built with
              </span>
              .
            </h2>
          </div>
          <p className="md:col-span-5 text-[var(--fg-dim)] text-base md:text-lg prose-copy">
            Direct words from collaborators, executives, and engineers who have
            shipped production systems alongside me.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.9)] backdrop-blur-md p-6 md:p-8 flex flex-col justify-between"
            >
              <blockquote className="text-[var(--fg)] text-base md:text-lg leading-relaxed prose-copy">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-6 pt-4 border-t border-[var(--line)] flex items-center justify-between gap-3">
                <div>
                  <div className="font-display text-lg text-[var(--fg)] leading-tight">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[var(--accent)] transition-colors"
                      >
                        {item.author} ↗
                      </a>
                    ) : (
                      item.author
                    )}
                  </div>
                  <div className="font-mono-tight text-xs text-[var(--muted)] mt-1">
                    {[item.role, item.org].filter(Boolean).join(" · ")}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
