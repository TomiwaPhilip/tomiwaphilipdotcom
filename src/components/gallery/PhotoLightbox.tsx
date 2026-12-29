"use client";

import { useEffect, useRef } from "react";
import type { GalleryPhoto } from "@/lib/gallery";

interface PhotoLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

/**
 * Native <dialog> lightbox following modern-web-guidance:
 * - showModal() for native top-layer, inert page, Esc, and focus restoration
 * - closedby="any" + Safari pointer-outside press/release fallback
 * - overscroll-behavior: contain on dialog:modal & ::backdrop (in globals.css)
 */
export function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: PhotoLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const photo = activeIndex !== null ? photos[activeIndex] ?? null : null;

  // Open / close native modal dialog cleanly
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (photo && !dialog.open) {
      dialog.showModal();
      closeBtnRef.current?.focus();
    } else if (!photo && dialog.open) {
      dialog.close();
    }
  }, [photo]);

  // Sync React state when browser closes dialog via Esc or light dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  // Fallback for browsers without <dialog closedby="any"> (Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  // ArrowLeft / ArrowRight navigation while modal is open
  useEffect(() => {
    if (activeIndex === null || photos.length <= 1) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        onNavigate((activeIndex + 1) % photos.length);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, photos.length, onNavigate]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lightbox-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto w-[min(94vw,1080px)] max-h-[90dvh] rounded-[var(--radius-lg)] border border-[var(--line-strong)] bg-[var(--bg-2)] text-[var(--fg)] p-0 overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
    >
      {photo && activeIndex !== null && (
        <div className="flex flex-col max-h-[90dvh]">
          {/* Header */}
          <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[var(--line)]">
            <div className="min-w-0">
              <p className="font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                {photo.category} · {photo.event ?? photo.location} ·{" "}
                {activeIndex + 1} / {photos.length}
              </p>
              <h1
                id="lightbox-title"
                className="font-display text-xl md:text-2xl text-[var(--fg)] truncate mt-0.5"
              >
                {photo.title}
              </h1>
            </div>

            <form method="dialog">
              <button
                ref={closeBtnRef}
                type="submit"
                value="close"
                aria-label="Close photo viewer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--line-strong)] text-sm font-mono-tight text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                ✕
              </button>
            </form>
          </div>

          {/* Media area */}
          <div className="relative flex-1 bg-[var(--bg)] flex items-center justify-center overflow-auto min-h-[280px] max-h-[62dvh]">
            {photo.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photo.src}
                alt={photo.title}
                referrerPolicy="no-referrer"
                className="max-h-[62dvh] w-auto object-contain"
              />
            ) : (
              <div className="w-full p-8 md:p-14 flex flex-col items-center justify-center text-center max-w-xl">
                <span className="font-mono-tight text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
                  Archive Frame · {photo.date}
                </span>
                <p className="font-display text-3xl md:text-4xl text-[var(--fg)] leading-tight mb-4">
                  {photo.title}
                </p>
                <p className="text-[var(--fg-dim)] text-base leading-relaxed prose-copy">
                  {photo.caption}
                </p>
              </div>
            )}
          </div>

          {/* Caption & controls footer */}
          <div className="px-5 py-4 border-t border-[var(--line)] bg-[var(--bg-2)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm text-[var(--fg-dim)] prose-copy">
                {photo.caption}
              </p>
              <p className="font-mono-tight text-xs text-[var(--muted)] uppercase tracking-[0.14em] flex flex-wrap items-center gap-3">
                <span>
                  {photo.location} · {photo.date}
                </span>
                {photo.albumUrl && (
                  <a
                    href={photo.albumUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent)] hover:underline underline-offset-4"
                  >
                    Google Photos album ↗
                  </a>
                )}
              </p>
            </div>

            {photos.length > 1 && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate((activeIndex - 1 + photos.length) % photos.length)
                  }
                  aria-label="Previous photo"
                  className="px-3.5 py-2 rounded-full border border-[var(--line-strong)] font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors min-h-[40px]"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate((activeIndex + 1) % photos.length)}
                  aria-label="Next photo"
                  className="px-3.5 py-2 rounded-full border border-[var(--line-strong)] font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors min-h-[40px]"
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
