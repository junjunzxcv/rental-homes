"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { PropertyImage } from "@/lib/types";
import { useLanguage } from "@/i18n/LanguageProvider";

const isSvg = (src: string) => src.toLowerCase().endsWith(".svg");
const pad = (n: number) => String(n).padStart(2, "0");

interface GalleryProps {
  images: PropertyImage[];
  name: string;
  /** Rendered over the bottom of the full-bleed hero image (title block). */
  children?: ReactNode;
}

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

/** Cinematic full-bleed hero (Ken Burns) + editorial mosaic + accessible lightbox. */
export default function Gallery({ images, name, children }: GalleryProps) {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const total = images.length;

  const open = (index: number, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setOpenIndex(index);
  };

  const close = useCallback(() => {
    setOpenIndex(null);
    const trigger = triggerRef.current;
    requestAnimationFrame(() => trigger?.focus());
  }, []);

  if (total === 0) return null;
  const hero = images[0];
  const mosaic = images.slice(1, 6);
  const openLabel = (i: number) => t("property.gallery.open", { i: i + 1, n: total, room: images[i].room });

  return (
    <section aria-label={t("property.gallery.label", { name })}>
      {/* Full-bleed hero */}
      <div className="relative isolate h-[82svh] min-h-[540px] w-full overflow-hidden bg-night sm:min-h-[600px]">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          preload
          sizes="100vw"
          className="animate-kenburns object-cover"
          unoptimized={isSvg(hero.src)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/10" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night/60 to-transparent" aria-hidden="true" />

        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto w-full max-w-7xl px-5 pb-10 sm:px-8 sm:pb-14 lg:pb-16">{children}</div>
        </div>

        <button
          type="button"
          onClick={(e) => open(0, e.currentTarget)}
          className="absolute right-5 top-24 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md transition duration-500 hover:border-gold-light hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light sm:right-8"
        >
          <GridIcon />
          {t("property.gallery.showAll", { n: total })}
        </button>
      </div>

      {/* Mosaic */}
      {mosaic.length > 0 && (
        <div className="mx-auto w-full max-w-7xl px-5 pt-5 sm:px-8 sm:pt-8">
          <div className="grid grid-cols-2 gap-3 md:h-[min(560px,48vw)] md:grid-cols-4 md:grid-rows-2 md:gap-4">
            {mosaic.map((img, j) => {
              const i = j + 1;
              const big = j === 0;
              const last = j === mosaic.length - 1 && total > 6;
              return (
                <button
                  key={img.src}
                  type="button"
                  onClick={(e) => open(i, e.currentTarget)}
                  aria-label={openLabel(i)}
                  className={`group relative overflow-hidden rounded-2xl bg-emerald-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-ivory ${
                    big ? "col-span-2 aspect-[16/10] md:row-span-2 md:aspect-auto" : "aspect-square md:aspect-auto"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes={big ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                    unoptimized={isSvg(img.src)}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" aria-hidden="true" />
                  <span className="absolute bottom-3 left-4 translate-y-2 text-xs font-medium uppercase tracking-[0.2em] text-white opacity-0 transition duration-700 group-hover:translate-y-0 group-hover:opacity-100" aria-hidden="true">
                    {img.room}
                  </span>
                  {last && (
                    <span className="absolute inset-0 flex items-center justify-center bg-night/55 font-display text-3xl text-white" aria-hidden="true">
                      +{total - 6}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {openIndex !== null && (
        <Lightbox images={images} index={openIndex} onIndexChange={setOpenIndex} onClose={close} name={name} />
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
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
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

  // Keep the active thumbnail in view.
  useEffect(() => {
    const thumb = thumbsRef.current?.children[index] as HTMLElement | undefined;
    thumb?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [index]);

  const touchX = useRef<number | null>(null);
  const navBtn =
    "rounded-full border border-white/20 bg-white/5 p-3.5 text-white backdrop-blur transition duration-300 hover:border-gold-light hover:text-gold-light focus-visible:outline-2 focus-visible:outline-gold-light";

  return (
    <dialog
      ref={dialogRef}
      aria-label={t("property.gallery.dialog", { name })}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-night/97 p-0 text-white backdrop:bg-night/90"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <p className="flex items-baseline gap-3" aria-live="polite">
            <span className="font-display text-2xl tabular-nums text-gold-light">{pad(index + 1)}</span>
            <span className="text-xs tabular-nums text-white/50">/ {pad(total)}</span>
            <span className="ml-2 hidden text-xs uppercase tracking-[0.2em] text-white/70 sm:inline">{img.room}</span>
          </p>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold-light"
          >
            {t("property.gallery.close")}
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div
          className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-24"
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
            <div className="relative aspect-[4/3] w-[min(100%,calc(64dvh*4/3))] overflow-hidden rounded-2xl">
              <Image
                key={img.src}
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 960px, 100vw"
                className="animate-fade-up object-contain"
                unoptimized={isSvg(img.src)}
              />
            </div>
            <figcaption className="mt-4 font-display text-xl italic text-white/85 sm:hidden">{img.room}</figcaption>
          </figure>

          <button type="button" onClick={prev} aria-label={t("property.gallery.prev")} className={`absolute left-6 top-1/2 hidden -translate-y-1/2 sm:inline-flex ${navBtn}`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" onClick={next} aria-label={t("property.gallery.next")} className={`absolute right-6 top-1/2 hidden -translate-y-1/2 sm:inline-flex ${navBtn}`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Mobile prev/next */}
        <div className="flex items-center justify-center gap-4 pt-3 sm:hidden">
          <button type="button" onClick={prev} aria-label={t("property.gallery.prev")} className={navBtn}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" onClick={next} aria-label={t("property.gallery.next")} className={navBtn}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Thumbnails */}
        <div
          ref={thumbsRef}
          role="group"
          aria-label={t("property.gallery.thumbs")}
          className="flex justify-start gap-2 overflow-x-auto px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 [scrollbar-width:none] sm:justify-center sm:px-8 [&::-webkit-scrollbar]:hidden"
        >
          {images.map((im, i) => (
            <button
              key={im.src}
              type="button"
              onClick={() => onIndexChange(i)}
              aria-label={t("property.gallery.goTo", { i: i + 1 })}
              aria-current={i === index ? "true" : undefined}
              className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light ${
                i === index ? "opacity-100 ring-1 ring-gold-light ring-offset-2 ring-offset-night" : "opacity-45 hover:opacity-80"
              }`}
            >
              <Image src={im.src} alt="" fill sizes="80px" className="object-cover" unoptimized={isSvg(im.src)} />
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
