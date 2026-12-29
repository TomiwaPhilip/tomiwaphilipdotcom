import Link from "next/link";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="relative flex-1 flex items-center justify-center px-[var(--gutter)] py-36 md:py-48">
        <div className="max-w-2xl w-full surface p-8 md:p-12">
          <p className="eyebrow mb-4 text-[var(--accent)]">404 · route not found</p>
          <h1 className="h-display text-4xl md:text-6xl mb-5">
            That page isn&apos;t in the{" "}
            <span className="font-serif-italic text-[var(--accent)]">catalogue</span>.
          </h1>
          <p className="text-[var(--fg-dim)] text-base md:text-lg leading-relaxed mb-8 prose-copy">
            The link may have moved during the site archive expansion. Jump directly into any section below.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <MagneticButton href="/" variant="accent">
              Back home
            </MagneticButton>
            <MagneticButton href="/work" variant="ghost">
              Work catalogue
            </MagneticButton>
            <MagneticButton href="/ai" variant="ghost">
              AI track record
            </MagneticButton>
          </div>

          <div className="pt-6 border-t border-[var(--line)] flex flex-wrap gap-6 font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
            <Link href="/writing" className="hover:text-[var(--accent)] transition-colors">
              Essays, Fiction & Poetry →
            </Link>
            <Link href="/gallery" className="hover:text-[var(--accent)] transition-colors">
              Speaking & Gallery →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
