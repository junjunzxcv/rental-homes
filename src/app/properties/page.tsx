import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import PropertyCard from "@/components/PropertyCard";
import PropertyFilters, { type FilterValues, type SortKey } from "@/components/PropertyFilters";
import { cities, properties } from "@/data/properties";
import type { Property } from "@/lib/types";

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
      <PropertyFilters key={key} values={filters} cities={cities} types={TYPES} priceSteps={PRICE_STEPS} />

      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-sm text-ink-soft" aria-live="polite">
          <span className="font-semibold text-ink">{results.length}</span>{" "}
          {results.length === 1 ? "home" : "homes"}
          {filters.city && <> in {filters.city}</>}
          {filters.checkIn && (
            <> available {formatDate(filters.checkIn)} – {formatDate(filters.checkOut)}</>
          )}
        </p>
        <p className="text-xs text-ink-soft">Nightly rates shown are weekday prices.</p>
      </div>

      {results.length > 0 ? (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {results.map((p, i) => (
            <li key={p.slug}>
              <PropertyCard property={p} preload={i < 3} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-line bg-shell/60 px-6 py-16 text-center">
          <svg viewBox="0 0 48 48" className="mx-auto h-12 w-12 text-terracotta" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 22 24 9l16 13" />
            <path d="M13 19v19h22V19" />
            <path d="m20 26 8 8M28 26l-8 8" />
          </svg>
          <h2 className="mt-4 font-display text-2xl text-ink">No homes match those filters</h2>
          <p className="mx-auto mt-2 max-w-md text-ink-soft">
            Try different dates, fewer guests or another destination — or message us and we&apos;ll help you find a fit.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/properties"
              className="inline-flex rounded-full bg-lagoon px-6 py-3 text-sm font-semibold text-shell hover:bg-lagoon-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon"
            >
              Clear filters
            </Link>
            <Link
              href="/contact"
              className="inline-flex rounded-full border border-line bg-shell px-6 py-3 text-sm font-semibold text-ink hover:border-ink-soft/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon"
            >
              Contact us
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

function ResultsSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="h-[132px] animate-pulse rounded-2xl border border-line/70 bg-shell/60" />
      <div className="mt-8 h-5 w-40 animate-pulse rounded bg-line/60" />
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-line/70 bg-shell">
            <div className="aspect-[4/3] animate-pulse bg-lagoon-tint" />
            <div className="space-y-3 p-5">
              <div className="h-3 w-1/3 animate-pulse rounded bg-line/70" />
              <div className="h-5 w-2/3 animate-pulse rounded bg-line/70" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-line/70" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PropertiesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 md:pt-14">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">Our homes</p>
        <h1 className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
          Find your place to stay
        </h1>
        <p className="mt-4 text-lg text-ink-soft">
          {properties.length} private homes across {cities.length} destinations. Filter by dates to see
          what&apos;s open, then book directly with the owner.
        </p>
      </header>

      <div className="mt-10">
        <Suspense fallback={<ResultsSkeleton />}>
          <Results searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
