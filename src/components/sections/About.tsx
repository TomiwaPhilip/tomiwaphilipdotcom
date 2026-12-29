"use client";

import { motion } from "motion/react";
import { getYearsOfExperience, getYearsOfExperienceWord } from "@/lib/site";

const pillars = [
  {
    index: "01",
    title: "First-principles AI & systems",
    body: "From-scratch PyTorch Transformers, reinforcement learning with Operations Research, agent-native Rust databases, and CI-gated production LLM evals.",
  },
  {
    index: "02",
    title: "Production infrastructure at speed",
    body: "Multi-chain blockchain infrastructure across EVM, Stellar, Solana, and TRON, paired with resilient web, mobile, and backend platforms shipped by high-trust teams.",
  },
  {
    index: "03",
    title: "Leadership, mentorship & writing",
    body: "CTO at Shakes Labs, 400+ engineers mentored into industry roles, speaking on engineering craft, and writing technical field reports alongside fiction and poetry.",
  },
];

export function About() {
  const years = getYearsOfExperience();
  const yearsWord = getYearsOfExperienceWord();

  return (
    <section
      id="about"
      className="relative overflow-x-clip px-[var(--gutter)] py-28 md:py-40"
    >
      <div className="max-w-[var(--max)] mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow mb-10"
        >
          [01] · about
        </motion.p>

        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          {/* Unified statement */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <h2 className="font-display text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.06] tracking-[-0.025em] text-[var(--fg)]">
              One engineering craft,{" "}
              <span className="font-serif-italic text-[var(--accent)]">
                compounded across every layer of the stack.
              </span>
            </h2>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-[var(--fg-dim)] max-w-2xl prose-copy">
              I&apos;ve spent {yearsWord} years building production software from the ground
              up — training models, writing embedded databases in Rust, architecting
              multi-chain blockchain infrastructure, and leading engineering teams across
              15+ organizations. Different domains, same discipline: understand the system
              all the way down, measure what matters, and ship things people rely on.
            </p>
          </motion.div>

          {/* Side facts */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 md:pt-2 space-y-6"
          >
            <Fact label="now" value="CTO, Shakes Labs" />
            <Fact label="experience" value={`${years}+ years · shipping since April 2017`} />
            <Fact label="footprint" value="15+ organizations · 38+ documented works" />
            <Fact label="base" value="Abuja, Nigeria · UTC+1" />
          </motion.div>
        </div>

        {/* Unified 3-pillar operating bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 grid md:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)] rounded-[var(--radius-lg)] overflow-hidden"
        >
          {pillars.map((item) => (
            <div
              key={item.index}
              className="bg-[rgba(18,18,20,0.9)] backdrop-blur-md p-7 md:p-9"
            >
              <span className="font-mono-tight text-xs text-[var(--accent)]">
                {item.index}
              </span>
              <h3 className="font-display text-2xl text-[var(--fg)] mt-3 mb-3 leading-snug">
                {item.title}
              </h3>
              <p className="text-sm md:text-base text-[var(--fg-dim)] leading-relaxed prose-copy">
                {item.body}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-[var(--line)] pt-3">
      <div className="eyebrow text-[11px]">{label}</div>
      <div className="text-[var(--fg)] text-base md:text-lg mt-1">{value}</div>
    </div>
  );
}
