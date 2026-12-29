"use client";

import { useEffect, useRef, useState } from "react";
import { useScene } from "@/lib/store";

const STATEMENT =
  "Anyone can wire up an API key. I build the models, agent databases, evaluation loops, and deterministic rails that make intelligence trustworthy in production.";

export function TaglineReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useScene((s) => s.reducedMotion);
  const [progress, setProgress] = useState(0);
  const words = STATEMENT.split(" ");

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.85;
      const end = vh * 0.25;
      const raw = (start - rect.top) / (start - end + rect.height * 0.35);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    rafId = window.requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Engineering thesis"
      className="relative px-[var(--gutter)] py-24 md:py-36"
    >
      <div className="max-w-[920px] mx-auto">
        <p className="eyebrow mb-6">Engineering thesis</p>
        <p className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.12] tracking-[-0.025em]">
          {words.map((word, index) => {
            const threshold = (index + 0.5) / words.length;
            const active = reducedMotion || progress >= threshold;
            return (
              <span
                key={`${word}-${index}`}
                className="inline-block mr-[0.28em] transition-opacity duration-500 ease-[var(--ease-out)]"
                style={{
                  opacity: active ? 1 : 0.28,
                  color:
                    word.startsWith("trustworthy") && active
                      ? "var(--accent)"
                      : "var(--fg)",
                }}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
