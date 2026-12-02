"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PropertyImage } from "@/lib/types";

const isSvg = (src: string) => src.toLowerCase().endsWith(".svg");

interface GalleryProps {
  images: PropertyImage[];
  name: string;
}

export default function Gallery({ images, name }: GalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [slide, setSlide] = useState(0);
  const triggerRef = useRef<HTMLElement | null>(null);
  const total = images.length;

  const open = (index: number, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setOpenIndex(index);
  };

  const close = useCallback(() => {
    setOpenIndex(null);
    // Return focus to whatever opened the lightbox once the dialog has unmounted.
    const trigger = triggerRef.current;
    requestAnimationFrame(() => trigger?.focus());
  }, []);

  const onCarouselScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== slide) setSlide(Math.min(Math.max(i, 0), total - 1));
  };

  if (total === 0) return null;
  const grid = images.slice(0, 5);

  return (
    <section aria-label={`Photos of ${name}`}>
      {/* Mobile: swipeable carousel */}
      <div className="relative -mx-4 sm:-mx-6 md:hidden">
        <div
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onScroll={onCarouselScroll}
          tabIndex={0}
          aria-label="Photo carousel, swipe to see more"
        >
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className="relative aspect-[4/3] w-full shrink-0 snap-center bg-lagoon-tint"
              aria-label={`Open photo ${i + 1} of ${total}: ${img.room}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="100vw"
                className="object-cover"
                unoptimized={isSvg(img.src)}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
              />
            </button>
          ))}
        </div>
        <div
          className="pointer-events-none absolute bottom-3 right-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
          aria-live="polite"
        >
          {slide + 1} / {total}
        </div>
      </div>

      {/* Desktop: 1 large + 4 small */}
      <div className="relative hidden md:block">
        <div className="grid aspect-[2/1] max-h-[560px] w-full grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-2xl">
          {grid.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className={`group relative overflow-hidden bg-lagoon-tint focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-lagoon ${
                i === 0 ? "col-span-2 row-span-2" : ""
              }`}
              aria-label={`Open photo ${i + 1} of ${total}: ${img.room}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={i === 0 ? "(min-width: 1280px) 640px, 50vw" : "(min-width: 1280px) 320px, 25vw"}
                className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                unoptimized={isSvg(img.src)}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
              />
              <span className="absolute inset-0 bg-ink/0 transition group-hover:bg-ink/10" aria-hidden="true" />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={(e) => open(0, e.currentTarget)}
          className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-line bg-shell px-4 py-2 text-sm font-medium text-ink shadow-sm transition hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
          Show all {total} photos
        </button>
      </div>

      {openIndex !== null && (
        <Lightbox
          images={images}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={close}
          name={name}
        />
      )}
    </section>
  );
}

interface LightboxProps {
  images: PropertyImage[];
  index: number;
  name: string;
  onIndexChange: (i: number) => void;
  onClose: () => void;
}

function Lightbox({ images, index, name, onIndexChange, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const total = images.length;
  const img = images[index];

  const prev = useCallback(() => onIndexChange((index - 1 + total) % total), [index, total, onIndexChange]);
  const next = useCallback(() => onIndexChange((index + 1) % total), [index, total, onIndexChange]);

  // Open as a modal (native focus containment + inert background) and lock body scroll.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      if (dialog?.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  // Keep Tab focus cycling inside the dialog.
  const onKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusables = dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])");
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  // Simple swipe support on touch devices.
  const touchX = useRef<number | null>(null);

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${name} photos`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={onKeyDown}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-white backdrop:bg-ink/80"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-4 py-3 sm:px-6">
          <p className="text-sm tabular-nums text-white/80" aria-live="polite">
            {index + 1} / {total}
          </p>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
            Close
          </button>
        </div>

        <div
          className="relative flex flex-1 items-center justify-center px-4 sm:px-20"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) (dx > 0 ? prev : next)();
            touchX.current = null;
          }}
        >
          <figure className="flex w-full flex-col items-center">
            <div className="relative aspect-[4/3] w-[min(100%,calc(72dvh*4/3))] overflow-hidden rounded-xl bg-white/5">
              <Image
                key={img.src}
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 960px, 100vw"
                className="object-contain"
                unoptimized={isSvg(img.src)}
              />
            </div>
            <figcaption className="mt-4 font-display text-lg text-white/90">{img.room}</figcaption>
          </figure>

          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="absolute left-2 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/20 bg-white/10 p-3 backdrop-blur hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:left-6 sm:inline-flex"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="absolute right-2 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/20 bg-white/10 p-3 backdrop-blur hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:right-6 sm:inline-flex"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Mobile prev/next */}
        <div className="flex items-center justify-center gap-4 pb-6 pt-2 sm:hidden">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="rounded-full border border-white/20 bg-white/10 p-3"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="rounded-full border border-white/20 bg-white/10 p-3"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </dialog>
  );
}
