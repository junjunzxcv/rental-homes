import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/lib/types";
import { formatPHP } from "@/lib/format";
import { tagalogBySlug } from "@/data/extras";
import { L, T } from "@/i18n/T";

interface PropertyCardProps {
  property: Property;
  /** Preload the cover image (use for above-the-fold cards). */
  preload?: boolean;
  sizes?: string;
}

export default function PropertyCard({
  property,
  preload = false,
  sizes = "(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw",
}: PropertyCardProps) {
  const { slug, name, tagline, location, capacity, pricing, rating, reviewCount, type, featured } = property;
  const cover = property.images[0];

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-emerald-tint shadow-[0_30px_60px_-40px_rgba(12,21,20,0.5)] transition-shadow duration-700 group-hover:shadow-[0_40px_80px_-40px_rgba(12,21,20,0.6)] group-focus-within:ring-2 group-focus-within:ring-gold group-focus-within:ring-offset-4 group-focus-within:ring-offset-ivory">
        {cover && (
          <Image
            src={cover.src}
            alt={`${name} — ${cover.alt.toLowerCase()}`}
            fill
            sizes={sizes}
            preload={preload}
            unoptimized={cover.src.endsWith(".svg")}
            className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
        )}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/45 via-night/0 to-night/10 opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-pearl/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-night backdrop-blur">
              <T k={`common.type.${type}`} />
            </span>
            {featured && (
              <span className="rounded-full border border-pearl/40 bg-night/35 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-pearl backdrop-blur">
                <T k="common.card.favorite" />
              </span>
            )}
          </div>
          <p className="flex shrink-0 items-center gap-1 rounded-full bg-night/35 px-2.5 py-1 text-xs font-semibold text-pearl backdrop-blur">
            <svg viewBox="0 0 20 20" className="h-3 w-3 text-gold-light" fill="currentColor" aria-hidden="true">
              <path d="m10 1.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8L10 1.5Z" />
            </svg>
            <span aria-hidden="true">{rating.toFixed(1)}</span>
            <span className="sr-only">
              <T k="common.card.rated" vars={{ r: rating.toFixed(1), n: reviewCount }} />
            </span>
          </p>
        </div>
        <span
          aria-hidden="true"
          className="absolute bottom-4 right-4 inline-flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-pearl text-night opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
        >
          &rarr;
        </span>
      </div>

      <div className="flex flex-1 flex-col px-1 pt-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
          {location.city}, {location.province}
        </p>
        <h3 className="mt-2 font-display text-[1.7rem] font-medium leading-tight text-night">
          <Link
            href={`/properties/${slug}`}
            className="outline-none after:absolute after:inset-0 after:content-['']"
          >
            {name}
          </Link>
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">
          <L en={tagline} tl={tagalogBySlug[slug]?.tagline} />
        </p>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-2 pt-5">
          <ul className="flex flex-wrap gap-x-2 text-xs text-ink-soft">
            <li>
              <T k="common.guests" vars={{ n: capacity.guests }} />
            </li>
            <li aria-hidden="true" className="text-gold">&middot;</li>
            <li>
              <T k={capacity.bedrooms === 1 ? "common.bedroom" : "common.bedrooms"} vars={{ n: capacity.bedrooms }} />
            </li>
            <li aria-hidden="true" className="text-gold">&middot;</li>
            <li>
              <T k={capacity.baths === 1 ? "common.bath" : "common.baths"} vars={{ n: capacity.baths }} />
            </li>
          </ul>
          <p className="text-xs text-ink-soft">
            <T k="common.from" />{" "}
            <span className="font-display text-2xl font-semibold text-gold">{formatPHP(pricing.nightly)}</span>{" "}
            <T k="common.perNight" />
          </p>
        </div>
      </div>
    </article>
  );
}
