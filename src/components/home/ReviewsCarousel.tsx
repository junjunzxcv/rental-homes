"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Review } from "@/lib/types";
import { useLanguage } from "@/i18n/LanguageProvider";

export interface HomeReview extends Review {
  home: string;
  city: string;
}

const months = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  tl: ["Ene", "Peb", "Mar", "Abr", "May", "Hun", "Hul", "Ago", "Set", "Okt", "Nob", "Dis"],
};

const btn =
  "inline-flex h-12 w-12 items-center justify-center rounded-full border border-night/15 text-night transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-night disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

/** Horizontal scroll-snap carousel of guest reviews. Works with any number of reviews. */
export default function ReviewsCarousel({ reviews }: { reviews: HomeReview[] }) {
  const { t, lang } = useLanguage();
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  if (reviews.length === 0) {
    return <p className="mt-10 font-display text-2xl italic text-ink-soft">{t("home.reviews.empty")}</p>;
  }

  const fmtDate = (iso: string) => {
    const [y, m] = iso.split("-").map(Number);
    return m ? `${months[lang][m - 1]} ${y}` : iso;
  };

  return (
    <div className="mt-12">
      <ul
        ref={track}
        className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r, i) => (
          <li
            key={`${r.home}-${r.name}-${i}`}
            className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-[calc((100%-3rem)/3)]"
          >
            <figure className="flex h-full flex-col rounded-[2rem] border border-line bg-pearl p-8 transition-shadow duration-500 hover:shadow-[0_30px_60px_-40px_rgba(12,21,20,0.45)] md:p-10">
              <div className="flex items-center justify-between">
                <span aria-hidden="true" className="font-display text-6xl leading-none text-gold">&ldquo;</span>
                <p className="flex gap-0.5 text-gold" role="img" aria-label={t("home.reviews.rating", { n: r.rating })}>
                  {Array.from({ length: 5 }, (_, s) => (
                    <svg key={s} viewBox="0 0 20 20" className={`h-3.5 w-3.5 ${s < r.rating ? "" : "opacity-25"}`} fill="currentColor" aria-hidden="true">
                      <path d="m10 1.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8L10 1.5Z" />
                    </svg>
                  ))}
                </p>
              </div>
              <blockquote className="mt-4 flex-1 font-display text-xl leading-relaxed text-night md:text-2xl">
                {lang === "tl" && r.text.tl ? r.text.tl : r.text.en}
              </blockquote>
              <figcaption className="mt-8 border-t border-line pt-5 text-sm">
                <span className="block font-semibold text-night">
                  {r.name} <span className="font-normal text-ink-soft">&middot; {r.from}</span>
                </span>
                <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-ink-soft">
                  {t("home.reviews.stayedAt", { home: r.home })} &middot; {fmtDate(r.date)}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {!(edges.start && edges.end) && (
        <div className="mt-6 flex items-center gap-3">
          <button type="button" className={btn} onClick={() => go(-1)} disabled={edges.start}>
            <span className="sr-only">{t("home.reviews.prev")}</span>
            <span aria-hidden="true">&larr;</span>
          </button>
          <button type="button" className={btn} onClick={() => go(1)} disabled={edges.end}>
            <span className="sr-only">{t("home.reviews.next")}</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      )}
    </div>
  );
}
