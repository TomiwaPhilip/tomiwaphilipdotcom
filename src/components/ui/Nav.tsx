"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/cn";
import { AudioToggle } from "./AudioToggle";
import { useScene } from "@/lib/store";

const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/ai", label: "AI" },
  { href: "/writing", label: "Writing" },
  { href: "/gallery", label: "Gallery" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const reducedMotion = useScene((s) => s.reducedMotion);
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;
  const setMobileOpen = (next: boolean | ((v: boolean) => boolean)) => {
    setOpenPath((prev) => {
      const currentlyOpen = prev === pathname;
      const shouldOpen = typeof next === "function" ? next(currentlyOpen) : next;
      return shouldOpen ? pathname : null;
    });
  };
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPath(null);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const timer = setTimeout(() => firstMobileLinkRef.current?.focus(), 80);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(timer);
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/#contact") return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-[var(--gutter)] pt-4 pointer-events-none">
        <div
          className={cn(
            "pointer-events-auto max-w-[var(--max)] mx-auto flex items-center justify-between gap-4",
            "rounded-full px-4 md:px-6 py-2.5 border transition-[background-color,border-color,box-shadow] duration-500 ease-[var(--ease-out)]",
            scrolled || mobileOpen
              ? "bg-[rgba(14,14,17,0.86)] backdrop-blur-xl border-[var(--line-strong)] shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
              : "bg-[rgba(14,14,17,0.56)] backdrop-blur-md border-[var(--line)]",
          )}
        >
          <Link
            href="/"
            data-cursor="link"
            className="font-mono-tight text-sm font-medium uppercase tracking-[0.16em] text-[var(--fg)] flex items-center gap-2.5 min-h-[38px] shrink-0"
            aria-label="Tomiwa Philip — Home"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent)] pulse-dot" />
            <span>
              tomiwa<span className="text-[var(--muted)]">.philip</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  data-cursor="link"
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "nav-link text-sm font-mono-tight font-medium uppercase tracking-[0.14em] py-1 transition-colors duration-300",
                    active
                      ? "text-[var(--fg)]"
                      : "text-[var(--fg-dim)] hover:text-[var(--accent)]",
                  )}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <AudioToggle className="hidden sm:inline-flex" />

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--line-strong)] bg-[var(--bg-2)] text-[var(--fg)] hover:border-[var(--accent)] transition-colors duration-300"
            >
              <span aria-hidden className="relative w-4 h-3.5 block">
                <span
                  className={cn(
                    "absolute left-0 right-0 h-[1.5px] bg-current rounded-full transition-transform duration-500 ease-[var(--ease-out)]",
                    mobileOpen ? "top-[6px] rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 right-0 top-[6px] h-[1.5px] bg-current rounded-full transition-opacity duration-300",
                    mobileOpen ? "opacity-0" : "opacity-100",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 right-0 h-[1.5px] bg-current rounded-full transition-transform duration-500 ease-[var(--ease-out)]",
                    mobileOpen ? "top-[6px] -rotate-45" : "top-[12px]",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 md:hidden bg-[rgba(10,10,11,0.96)] backdrop-blur-2xl pt-28 pb-10 px-[var(--gutter)] flex flex-col justify-between overflow-y-auto"
          >
            <nav aria-label="Mobile primary" className="flex flex-col gap-2">
              {[{ href: "/", label: "Home" }, ...navLinks].map((l, idx) => {
                const active = isActive(l.href);
                return (
                  <motion.div
                    key={l.href}
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
                    animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.4,
                      delay: reducedMotion ? 0 : Math.min(idx * 0.06, 0.36),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      ref={idx === 0 ? firstMobileLinkRef : undefined}
                      href={l.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-4 border-b border-[var(--line)] min-h-[56px]",
                        "font-display text-3xl tracking-tight transition-colors",
                        active ? "text-[var(--accent)]" : "text-[var(--fg)]",
                      )}
                    >
                      <span>{l.label}</span>
                      <span className="font-mono-tight text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="pt-8 flex items-center justify-between gap-4 border-t border-[var(--line)]">
              <AudioToggle />
              <span className="font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                Abuja · NG · UTC+1
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
