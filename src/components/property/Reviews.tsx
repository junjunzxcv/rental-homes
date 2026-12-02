"use client";

import { useState } from "react";
import type { Review } from "@/lib/types";
import { useLanguage } from "@/i18n/LanguageProvider";
import CountUp from "@/components/motion/CountUp";
import Reveal from "@/components/motion/Reveal";

const MONTHS = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  tl: ["Enero", "Pebrero", "Marso", "Abril", "Mayo", "Hunyo", "Hulyo", "Agosto", "Setyembre", "Oktubre", "Nobyembre", "Disyembre"],
};

function formatMonth(iso: string, lang: "en" | "tl") {
  const [y, m] = iso.split("-").map(Number);
  const name = MONTHS[lang][(m || 1) - 1];
  return name ? `${name} ${y}` : iso;
}

export function Stars({ value, className = "h-3.5 w-3.5" }: { value: number; className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-gold" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} viewBox="0 0 20 20" className={`${className} ${n <= Math.round(value) ? "" : "opacity-25"}`} fill="currentColor">
          <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" />
        </svg>
      ))}
    </span>
  );
}

const INITIAL = 4;

interface ReviewsProps {
  reviews: Review[];
  rating: number;
  reviewCount: number;
}

export default function Reviews({ reviews, rating, reviewCount }: ReviewsProps) {
  const { t, lang } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  const sorted = [...reviews].sort((a, b) => b.date.localeCompare(a.date));
  const visible = expanded ? sorted : sorted.slice(0, INITIAL);
  const counts = [5, 4, 3, 2, 1].map((s) => ({ s, n: reviews.filter((r) => Math.round(r.rating) === s).length }));

  return (
    <div className="grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
      {/* Summary */}
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-ink-soft">{t("property.reviews.average")}</p>
        <p className="mt-3 flex items-end gap-3">
          <span className="font-display text-7xl font-light leading-none text-gold-gradient">
            <CountUp to={rating} decimals={1} />
          </span>
          <span className="pb-2 text-sm text-ink-soft">/ 5</span>
        </p>
        <div className="mt-3">
          <Stars value={rating} className="h-4 w-4" />
          <span className="sr-only">{t("property.reviews.rated", { n: rating.toFixed(1) })}</span>
        </div>
        <p className="mt-2 text-sm text-ink-soft">{t("property.reviews.basedOn", { n: reviewCount })}</p>

        {reviews.length > 0 && (
          <ul className="mt-8 space-y-2.5">
            {counts.map(({ s, n }) => {
              const pct = Math.round((n / reviews.length) * 100);
              return (
                <li key={s} className="flex items-center gap-3 text-xs text-ink-soft">
                  <span className="w-3 tabular-nums text-night">{s}</span>
                  <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
                    <span className="absolute inset-y-0 left-0 rounded-full bg-gold transition-[width] duration-1000" style={{ width: `${pct}%` }} />
                  </span>
                  <span className="w-9 text-right tabular-nums">{pct}%</span>
                  <span className="sr-only">
                    {t(s === 1 ? "property.reviews.star" : "property.reviews.stars", { n: s })}: {t("property.reviews.share", { pct })}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Cards */}
      <div>
        {reviews.length === 0 ? (
          <p className="text-ink-soft">{t("property.reviews.empty")}</p>
        ) : (
          <>
            <ul className="grid gap-5 sm:grid-cols-2">
              {visible.map((r, i) => (
                <Reveal as="li" key={`${r.name}-${r.date}`} delay={(i % INITIAL) * 90}>
                  <figure className="relative flex h-full flex-col rounded-2xl border border-line bg-pearl p-6 transition-shadow duration-500 hover:shadow-[0_24px_48px_-28px_rgba(12,21,20,0.35)] sm:p-7">
                    <span className="pointer-events-none absolute right-6 top-2 font-display text-7xl leading-none text-gold/25" aria-hidden="true">
                      &ldquo;
                    </span>
                    <Stars value={r.rating} />
                    <span className="sr-only">{t("property.reviews.rated", { n: r.rating })}</span>
                    <blockquote className="mt-4 flex-1 font-display text-xl leading-snug text-night">
                      {lang === "tl" ? r.text.tl : r.text.en}
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald font-display text-lg text-gold-light" aria-hidden="true">
                        {r.name.charAt(0)}
                      </span>
                      <span className="leading-tight">
                        <span className="block text-sm font-semibold text-night">{r.name}</span>
                        <span className="block text-xs text-ink-soft">
                          {r.from} · {formatMonth(r.date, lang)}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs uppercase tracking-[0.18em] text-ink-soft">
                {t("property.reviews.featured", { n: visible.length })}
              </p>
              {sorted.length > INITIAL && (
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                  className="rounded-full border border-night px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-night transition duration-500 hover:bg-night hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
                >
                  {expanded ? t("property.reviews.showLess") : t("property.reviews.showMore")}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
