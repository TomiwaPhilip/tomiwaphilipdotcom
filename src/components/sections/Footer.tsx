import Link from "next/link";
import { site } from "@/lib/site";

const colophon = [
  "AI Systems",
  "Rust & PyTorch",
  "Reinforcement Learning",
  "Web3 Settlement",
  "Next.js 16",
  "TypeScript",
  "Essays",
  "Fiction",
  "Poetry",
  "Shakes Labs",
];

export function Footer() {
  return (
    <footer className="relative px-[var(--gutter)] py-16 border-t border-[var(--line)] bg-[rgba(10,10,11,0.75)] backdrop-blur-md">
      <div className="max-w-[var(--max)] mx-auto">
        {/* Marquee strip */}
        <div className="overflow-hidden mb-12 border-y border-[var(--line)] py-3">
          <div className="marquee-track text-[var(--muted)] font-mono-tight text-xs uppercase tracking-[0.2em]">
            {Array.from({ length: 2 }).flatMap((_, j) =>
              colophon.map((t, i) => (
                <span
                  key={`${j}-${i}`}
                  className="inline-flex items-center gap-3"
                >
                  <span
                    aria-hidden
                    className="inline-block w-[5px] h-[5px] rounded-full bg-[var(--accent)]"
                  />
                  {t}
                </span>
              )),
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5">
            <Link
              href="/"
              data-cursor="link"
              className="h-display text-[clamp(2rem,5vw,3.5rem)] leading-[0.95] inline-block"
            >
              {site.name.split(" ")[0]}{" "}
              <span className="font-serif-italic text-[var(--accent)]">
                {site.name.split(" ")[1]}
              </span>
            </Link>
            <p className="text-[var(--fg-dim)] mt-4 max-w-md prose-copy">
              {site.tagline}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="eyebrow">Explore</p>
            <ul className="space-y-2.5 text-sm font-mono-tight">
              <li>
                <Link href="/work" data-cursor="link" className="text-[var(--fg-dim)] hover:text-[var(--accent)] transition-colors">
                  Work Catalogue
                </Link>
              </li>
              <li>
                <Link href="/ai" data-cursor="link" className="text-[var(--fg-dim)] hover:text-[var(--accent)] transition-colors">
                  AI Engineering & Benchmarks
                </Link>
              </li>
              <li>
                <Link href="/writing" data-cursor="link" className="text-[var(--fg-dim)] hover:text-[var(--accent)] transition-colors">
                  Essays, Fiction & Poetry
                </Link>
              </li>
              <li>
                <Link href="/gallery" data-cursor="link" className="text-[var(--fg-dim)] hover:text-[var(--accent)] transition-colors">
                  Speaking & Gallery
                </Link>
              </li>
              <li>
                <Link href="/resume" data-cursor="link" className="text-[var(--fg-dim)] hover:text-[var(--accent)] transition-colors">
                  One-Page Resume
                </Link>
              </li>
              <li>
                <Link href="/lab" data-cursor="link" className="text-[var(--fg-dim)] hover:text-[var(--accent)] transition-colors">
                  Lab
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="eyebrow">Connect</p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm font-mono-tight">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  data-cursor="link"
                  className="text-[var(--fg-dim)] hover:text-[var(--accent)] transition-colors"
                >
                  Email ↗
                </a>
              </li>
              <li>
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="text-[var(--fg-dim)] hover:text-[var(--accent)] transition-colors"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href={site.socials.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="text-[var(--fg-dim)] hover:text-[var(--accent)] transition-colors"
                >
                  X / Twitter ↗
                </a>
              </li>
              <li>
                <a
                  href={site.socials.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="text-[var(--fg-dim)] hover:text-[var(--accent)] transition-colors"
                >
                  Medium ↗
                </a>
              </li>
              <li>
                <a
                  href={site.socials.shakeslabs}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="text-[var(--fg-dim)] hover:text-[var(--accent)] transition-colors"
                >
                  Shakes Labs ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--line)] flex flex-wrap justify-between gap-4 text-xs font-mono-tight uppercase tracking-[0.16em] text-[var(--muted)]">
          <span>© {new Date().getFullYear()} {site.fullName} · Official Site</span>
          <span>Abuja · NG · UTC+1</span>
          <span>www.tomiwaphilip.com</span>
        </div>
      </div>
    </footer>
  );
}
