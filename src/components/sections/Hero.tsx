"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { careerCatalogue } from "@/lib/catalogue";
import { getYearsOfExperience } from "@/lib/site";
import type { GalleryPhoto } from "@/lib/gallery";

const proofStats = [
  { value: `${careerCatalogue.length}+`, label: "Catalogued Works" },
  { value: "100k+", label: "Daily AI-Monitored Tx" },
  { value: "+34%", label: "RL Fleet Profit Lift" },
  { value: "400+", label: "Engineers Mentored" },
];

export function Hero({ heroPhoto }: { heroPhoto?: GalleryPhoto }) {
  const years = getYearsOfExperience();

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-center px-[var(--gutter)] pt-32 pb-20 overflow-x-clip"
    >
      {/* Subtle atmospheric portrait veil on the right edge that lets the 3D Trust Core shine */}
      {heroPhoto?.src && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[48%] -z-[5] opacity-[0.16] hidden md:block"
          style={{
            maskImage:
              "radial-gradient(ellipse 75% 75% at 72% 48%, black 15%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 75% at 72% 48%, black 15%, transparent 75%)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroPhoto.src}
            alt=""
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[50%_18%]"
          />
        </div>
      )}

      <div className="max-w-[var(--max)] mx-auto w-full">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow mb-8 flex flex-wrap items-center gap-3"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent)] pulse-dot" />
          <span>AI Systems Engineer</span>
          <span className="text-[var(--line-strong)]">·</span>
          <span>CTO at Shakes Labs</span>
          <span className="hidden md:inline text-[var(--line-strong)]">·</span>
          <span className="hidden md:inline">{years}+ Years Shipping Production Systems</span>
        </motion.p>

        <h1 className="h-display text-[clamp(3.2rem,9.6vw,8.75rem)] leading-[0.9] tracking-[-0.04em] lg:whitespace-nowrap">
          <span className="block lg:inline">
            <ScrambleText text="Tomiwa" as="span" delay={120} />
          </span>{" "}
          <span className="block lg:inline">
            <ScrambleText
              text="Philip"
              as="span"
              delay={380}
              className="font-serif-italic text-[var(--accent)]"
            />
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid md:grid-cols-12 gap-8 items-end"
        >
          <div className="md:col-span-7 space-y-4 max-w-[680px]">
            <p className="text-lg md:text-2xl leading-[1.45] text-[var(--fg-dim)] prose-copy">
              I am a{" "}
              <span className="text-[var(--fg)] font-medium">high-agency engineer</span>{" "}
              building production AI systems, agent infrastructure, and multi-chain
              blockchain infrastructure — from PyTorch Transformers and Rust databases
              to rails moving real volume.
            </p>
            <p className="text-base md:text-lg leading-relaxed text-[var(--fg-dim)] prose-copy">
              Off the keyboard, I write poetry and fiction, and play guitar —{" "}
              <Link
                href="/writing"
                data-cursor="link"
                className="text-[var(--accent-warm)] underline decoration-[color-mix(in_oklab,var(--accent-warm)_45%,transparent)] underline-offset-4 hover:decoration-[var(--accent-warm)] transition-colors"
              >
                explore the site for some poetry and a good read →
              </Link>
            </p>
          </div>

          <div className="md:col-span-5 flex flex-wrap items-center gap-3 md:justify-end">
            <MagneticButton href="/work" variant="accent">
              Explore full catalogue
            </MagneticButton>
            <Link
              href="/ai"
              data-cursor="link"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--line-strong)] bg-[rgba(18,18,20,0.72)] backdrop-blur-md text-sm font-mono-tight uppercase tracking-[0.14em] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-300"
            >
              AI track record →
            </Link>
          </div>
        </motion.div>

        {/* Proof strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--line)] border border-[var(--line)] rounded-[var(--radius)] overflow-hidden"
        >
          {proofStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[rgba(18,18,20,0.84)] backdrop-blur-md px-5 py-4 md:px-6 md:py-5"
            >
              <div className="font-display text-2xl md:text-3xl text-[var(--fg)] leading-none">
                {stat.value}
              </div>
              <div className="mt-2 font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Quick discovery bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.2 }}
          className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-tight uppercase tracking-[0.16em] text-[var(--muted)]"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/ai" className="hover:text-[var(--accent)] transition-colors">
              AI & Benchmarks ↗
            </Link>
            <Link href="/writing" className="hover:text-[var(--accent)] transition-colors">
              Essays, Fiction & Poetry ↗
            </Link>
            <Link href="/gallery" className="hover:text-[var(--accent)] transition-colors">
              Speaking & Photos ↗
            </Link>
            <Link href="/resume" className="hover:text-[var(--accent)] transition-colors">
              One-Page Resume ↗
            </Link>
          </div>
          <span className="text-[var(--fg-dim)]">Abuja · NG · UTC+1</span>
        </motion.div>
      </div>
    </section>
  );
}
