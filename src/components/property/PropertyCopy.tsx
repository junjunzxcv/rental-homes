"use client";

import { tagalogBySlug } from "@/data/extras";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Property } from "@/lib/types";

/** Picks the Tagalog copy for a home when lang = tl, falling back to the English data. */
function useCopy(property: Property) {
  const { lang } = useLanguage();
  const tl = lang === "tl" ? tagalogBySlug[property.slug] : undefined;
  return {
    tagline: tl?.tagline ?? property.tagline,
    description: tl?.description?.length ? tl.description : property.description,
    highlights: tl?.highlights?.length ? tl.highlights : property.highlights,
  };
}

export function PropertyTagline({ property }: { property: Property }) {
  return <>{useCopy(property).tagline}</>;
}

export function PropertyDescription({ property }: { property: Property }) {
  const { description } = useCopy(property);
  return (
    <div className="space-y-5 text-[1.0625rem] leading-[1.85] text-ink-soft">
      {description.map((para, i) => (
        <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-gold" : undefined}>
          {para}
        </p>
      ))}
    </div>
  );
}

export function PropertyHighlights({ property }: { property: Property }) {
  const { highlights } = useCopy(property);
  return (
    <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
      {highlights.map((h, i) => (
        <li key={i} className="flex flex-col gap-3 bg-pearl p-6">
          <span className="font-display text-3xl italic leading-none text-gold">{String(i + 1).padStart(2, "0")}</span>
          <span className="text-[0.95rem] font-medium leading-snug text-night">{h}</span>
        </li>
      ))}
    </ol>
  );
}
