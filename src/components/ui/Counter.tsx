"use client";

import { useEffect, useRef, useState } from "react";
import { useScene } from "@/lib/store";

interface Props {
  to: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  formatter?: (n: number) => string;
  className?: string;
}

/**
 * Animated number counter. Plays once when scrolled into view.
 */
export function Counter({
  to,
  duration = 1600,
  prefix = "",
  suffix = "",
  decimals,
  formatter,
  className,
}: Props) {
  const reducedMotion = useScene((s) => s.reducedMotion);
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started.current) return;
        started.current = true;
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setValue(eased * to);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration, reducedMotion]);

  const current = reducedMotion ? to : value;
  const formatted = formatter
    ? formatter(current)
    : decimals && decimals > 0
      ? current.toFixed(decimals)
      : Math.round(current).toLocaleString();

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
