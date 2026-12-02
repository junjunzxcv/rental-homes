import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import PropertyCard from "@/components/PropertyCard";
import PropertyFilters, { type FilterValues, type SortKey } from "@/components/PropertyFilters";
import { cities, properties } from "@/data/properties";
import type { Property } from "@/lib/types";
import Reveal from "@/components/motion/Reveal";
import { T } from "@/i18n/T";

export const metadata: Metadata = {
  title: "All homes",
  description: "Browse every vacation home we offer across the Philippines and filter by destination, dates, guests and price.",
};

type SearchParams = Record<string, string | string[] | undefined>;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const SORTS: SortKey[] = ["recommended", "price-asc", "price-desc", "rating"];
const TYPES = Array.from(new Set(properties.map((p) => p.type)));
const PRICE_STEPS = [5000, 7500, 10000, 15000];

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

function parseFilters(sp: SearchParams): FilterValues {
  const city = first(sp.city);
  const type = first(sp.type);
  const guests = first(sp.guests);
  const maxPrice = first(sp.maxPrice);
  const sort = first(sp.sort) as SortKey;
  const checkIn = first(sp.checkIn);
  const checkOut = first(sp.checkOut);
  const validDates = ISO_DATE.test(checkIn) && ISO_DATE.test(checkOut) && checkOut > checkIn;
  return {
    city: cities.includes(city) ? city : "",
    type: (TYPES as string[]).includes(type) ? type : "",
    guests: /^\d+$/.test(guests) && Number(guests) > 0 ? String(Number(guests)) : "",
    maxPrice: /^\d+$/.test(maxPrice) ? maxPrice : "",
    sort: SORTS.includes(sort) ? sort : "recommended",
    checkIn: validDates ? checkIn : "",
    checkOut: validDates ? checkOut : "",
  };
}

/** Booked ranges are end-exclusive (the end date is the checkout day, so it's free for a new check-in). */
function isAvailable(p: Property, checkIn: string, checkOut: string) {
  return !p.bookedRanges.some((r) => checkIn < r.end && checkOut > r.start);
}

function applyFilters(f: FilterValues): Property[] {
  const list = properties.filter((p) => {
    if (f.city && p.location.city !== f.city) return false;
    if (f.type && p.type !== f.type) return false;
    if (f.guests && p.capacity.guests < Number(f.guests)) return false;
    if (f.maxPrice && p.pricing.nightly > Number(f.maxPrice)) return false;
    if (f.checkIn && f.checkOut && !isAvailable(p, f.checkIn, f.checkOut)) return false;
    return true;
  });
  switch (f.sort) {
    case "price-asc":
      return list.sort((a, b) => a.pricing.nightly - b.pricing.nightly);
    case "price-desc":
      return list.sort((a, b) => b.pricing.nightly - a.pricing.nightly);
    case "rating":
      return list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    default:
      return list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-PH", { month: "short", day: "numeric" });

async function Results({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const filters = parseFilters(await searchParams);
  const results = applyFilters(filters);
  const key = JSON.stringify(filters);

  return (
    <>
      <div className="sticky top-16 z-30 -mx-5 px-5 pt-3 sm:-mx-8 sm:px-8 md:top-20">
        <PropertyFilters key={key} values={filters} cities={cities} types={TYPES} priceSteps={PRICE_STEPS} />
      </div>

      <div className="mt-12 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-gold/30 pb-5">
        <p className="font-display text-2xl text-night sm:text-3xl" aria-live="polite">
          <span className="text-gold-gradient font-medium">{results.length}</span>{" "}
          <T k={results.length === 1 ? "pages.list.homeOne" : "pages.list.homeMany"} />
          {filters.city && (
            <>
              {" "}
              <span className="italic">
                <T k="pages.list.inCity" vars={{ city: filters.city }} />
              </span>
            </>
          )}
          {filters.checkIn && (
            <span className="mt-1 block font-sans text-sm text-ink-soft">
              <T k="pages.list.available" vars={{ from: formatDate(filters.checkIn), to: formatDate(filters.checkOut) }} />
            </span>
          )}
        </p>
        <p className="text-xs uppercase tracking-[0.18em] text-ink-soft">
          <T k="pages.list.weekdayNote" />
        </p>
      </div>

      {results.length > 0 ? (
        <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 3) * 120}>
              <PropertyCard property={p} preload={i < 3} />
            </Reveal>
          ))}
        </ul>
      ) : (
        <Reveal variant="fade" className="relative mt-10 overflow-hidden rounded-[2rem] bg-night px-6 py-20 text-center text-pearl sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(176,141,87,0.22),transparent_60%)]"
          />
          <div className="relative">
            <span aria-hidden="true" className="mx-auto block h-px w-16 bg-gold" />
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-light">
              <T k="pages.list.emptyEyebrow" />
            </p>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight sm:text-5xl">
              <T k="pages.list.emptyTitle" />
            </h2>
            <p className="mx-auto mt-4 max-w-md text-pearl/75">
              <T k="pages.list.emptyBody" />
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/properties"
                className="inline-flex rounded-full bg-gold px-7 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-night transition-colors duration-300 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
              >
                <T k="pages.list.clear" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex rounded-full border border-pearl/30 px-7 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-pearl transition-colors duration-300 hover:border-gold-light hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
              >
                <T k="pages.list.contact" />
              </Link>
            </div>
          </div>
        </Reveal>
      )}
    </>
  );
}

function ResultsSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="mt-3 h-[124px] animate-pulse rounded-2xl border border-gold/20 bg-pearl/60" />
      <div className="mt-12 h-8 w-48 animate-pulse rounded bg-line/60" />
      <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i}>
            <div className="aspect-[4/5] animate-pulse rounded-[2rem] bg-emerald-tint" />
            <div className="space-y-3 pt-5">
              <div className="h-3 w-1/3 animate-pulse rounded bg-line/70" />
              <div className="h-6 w-2/3 animate-pulse rounded bg-line/70" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-line/70" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const bandImage = properties.find((p) => p.slug === "casa-alon-siargao")?.images[0] ?? properties[0].images[0];

export default function PropertiesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <div>
      <header className="relative isolate flex min-h-[22rem] items-end overflow-hidden bg-night text-pearl sm:min-h-[28rem] md:min-h-[32rem]">
        <Image
          src={bandImage.src}
          alt=""
          fill
          preload
          sizes="100vw"
          unoptimized={bandImage.src.endsWith(".svg")}
          className="-z-10 animate-kenburns object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/55 to-night/20" />
        <div className="mx-auto w-full max-w-7xl px-5 pb-14 pt-24 sm:px-8 md:pb-20">
          <p className="flex animate-fade-up items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-light">
            <span aria-hidden="true" className="h-px w-10 bg-gold-light" />
            <T k="pages.list.eyebrow" />
          </p>
          <h1 className="mt-5 max-w-3xl animate-fade-up font-display text-5xl font-light leading-[1.02] tracking-tight [animation-delay:120ms] sm:text-6xl md:text-7xl lg:text-8xl">
            <T k="pages.list.titleA" /> <em className="text-gold-gradient">
              <T k="pages.list.titleB" />
            </em>
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-base text-pearl/80 [animation-delay:240ms] sm:text-lg">
            <T k="pages.list.intro" vars={{ homes: properties.length, cities: cities.length }} />
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <Suspense fallback={<ResultsSkeleton />}>
          <Results searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
