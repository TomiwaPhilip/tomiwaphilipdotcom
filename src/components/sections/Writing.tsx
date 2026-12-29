"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { WritingEntry } from "@/lib/writing";
import { cn } from "@/lib/cn";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Writing({ posts }: { posts: WritingEntry[] }) {
  const preview = posts.slice(0, 6);

  return (
    <section
      id="writing"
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
            <p className="eyebrow mb-4">[05] · essays, fiction & poetry</p>
            <h2 className="h-display text-4xl md:text-6xl leading-[0.96]">
              Notes from the{" "}
              <span className="font-serif-italic text-[var(--accent)]">
                engine room
              </span>{" "}
              &amp; the desk.
            </h2>
          </div>
          <div className="md:col-span-5 flex flex-col gap-4 md:items-end">
            <p className="text-[var(--fg-dim)] text-base md:text-lg prose-copy">
              Production AI &amp; Web3 field reports alongside short fiction and
              poetry — because systems thinking and literary craft sharpen each other.
            </p>
            <MagneticButton href="/writing" variant="ghost">
              Enter the reading room ({posts.length}) →
            </MagneticButton>
          </div>
        </motion.div>

        <ul className="border-t border-[var(--line)] bg-[rgba(14,14,16,0.72)] backdrop-blur-md rounded-[var(--radius)] overflow-hidden">
          {preview.map((post, i) => (
            <motion.li
              key={post.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="group border-b border-[var(--line)] last:border-b-0"
            >
              <Link
                href={`/writing/${post.slug}`}
                data-cursor="link"
                className="grid md:grid-cols-12 gap-4 md:gap-6 items-baseline py-6 md:py-8 px-4 md:px-6 hover:bg-[var(--bg-2)] transition-colors duration-300"
              >
                <div className="md:col-span-1 eyebrow">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="md:col-span-7">
                  <h3 className="font-display text-xl md:text-2xl leading-[1.15] text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[var(--fg-dim)] mt-2 text-sm md:text-base max-w-xl prose-copy">
                    {post.blurb}
                  </p>
                </div>
                <div className="md:col-span-2 eyebrow">{post.date}</div>
                <div className="md:col-span-2 flex items-center md:justify-end gap-2.5">
                  <span
                    className={cn(
                      "text-xs font-mono-tight uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full border",
                      post.kind === "poetry" || post.kind === "fiction"
                        ? "text-[var(--accent-warm)] border-[color-mix(in_oklab,var(--accent-warm)_40%,transparent)]"
                        : post.tag === "ai"
                          ? "text-[var(--accent)] border-[color-mix(in_oklab,var(--accent)_40%,transparent)]"
                          : post.tag === "web3"
                            ? "text-[var(--accent-2-text)] border-[color-mix(in_oklab,var(--accent-2-text)_40%,transparent)]"
                            : "text-[var(--fg)] border-[var(--line-strong)]",
                    )}
                  >
                    {post.kind === "essay" ? post.tag : post.kind}
                  </span>
                  <span className="text-[var(--muted)] text-xs font-mono-tight uppercase tracking-[0.14em]">
                    {post.read}
                  </span>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
