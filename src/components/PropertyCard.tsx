import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/lib/types";
import { formatPHP } from "@/lib/format";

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
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line/70 bg-shell shadow-[0_1px_2px_rgba(29,43,42,0.04),0_8px_24px_-12px_rgba(29,43,42,0.12)] transition-shadow duration-300 hover:shadow-[0_2px_4px_rgba(29,43,42,0.05),0_20px_40px_-16px_rgba(29,43,42,0.22)] focus-within:ring-2 focus-within:ring-lagoon focus-within:ring-offset-2 focus-within:ring-offset-sand">
      <div className="relative aspect-[4/3] overflow-hidden bg-lagoon-tint">
        {cover && (
          <Image
            src={cover.src}
            alt={`${name} — ${cover.alt.toLowerCase()}`}
            fill
            sizes={sizes}
            preload={preload}
            unoptimized={cover.src.endsWith(".svg")}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-shell/90 px-3 py-1 text-xs font-medium text-ink backdrop-blur">
            {type}
          </span>
          {featured && (
            <span className="rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-shell">
              Guest favorite
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-soft">
            {location.city}, {location.province}
          </p>
          <p className="flex shrink-0 items-center gap-1 text-sm font-medium text-ink">
            <span aria-hidden="true" className="text-terracotta">★</span>
            <span className="sr-only">Rated</span>
            {rating.toFixed(1)}
            <span className="font-normal text-ink-soft">
              ({reviewCount}<span className="sr-only"> reviews</span>)
            </span>
          </p>
        </div>

        <h3 className="mt-2 font-display text-xl leading-snug text-ink">
          <Link
            href={`/properties/${slug}`}
            className="outline-none after:absolute after:inset-0 after:content-['']"
          >
            {name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-ink-soft">{tagline}</p>

        <ul className="mt-4 mb-5 flex flex-wrap gap-x-2 gap-y-1 text-sm text-ink-soft" aria-label="Capacity">
          <li>{capacity.guests} guests</li>
          <li aria-hidden="true" className="text-line">•</li>
          <li>
            {capacity.bedrooms} {capacity.bedrooms === 1 ? "bedroom" : "bedrooms"}
          </li>
          <li aria-hidden="true" className="text-line">•</li>
          <li>
            {capacity.baths} {capacity.baths === 1 ? "bath" : "baths"}
          </li>
        </ul>

        <div className="mt-auto flex items-end justify-between border-t border-line/70 pt-4">
          <p className="text-sm text-ink-soft">
            from <span className="font-display text-xl font-semibold text-terracotta">{formatPHP(pricing.nightly)}</span>{" "}
            / night
          </p>
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-lagoon-tint text-lagoon transition-colors group-hover:bg-lagoon group-hover:text-shell"
          >
            →
          </span>
        </div>
      </div>
    </article>
  );
}
