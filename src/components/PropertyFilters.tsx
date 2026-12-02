"use client";

import { useId, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Property } from "@/lib/types";

export type SortKey = "recommended" | "price-asc" | "price-desc" | "rating";

export interface FilterValues {
  city: string;
  guests: string;
  type: string;
  maxPrice: string;
  sort: SortKey;
  checkIn: string;
  checkOut: string;
}

interface PropertyFiltersProps {
  values: FilterValues;
  cities: string[];
  types: Property["type"][];
  priceSteps: number[];
}

const label = "block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft";
const control =
  "mt-1.5 block h-11 w-full rounded-xl border border-line bg-shell px-3 text-sm text-ink transition-colors hover:border-ink-soft/40 focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/30 [color-scheme:light]";

const peso = (n: number) => `₱${n.toLocaleString("en-PH")}`;

/**
 * Filter controls for /properties. Each change rewrites the URL query string; the server page
 * reads it and re-renders the results. Rendered with `key` = current query so inputs reset on navigation.
 */
export default function PropertyFilters({ values, cities, types, priceSteps }: PropertyFiltersProps) {
  const router = useRouter();
  const id = useId();
  const [pending, startTransition] = useTransition();
  // Check-in typed before a valid check-out: keep it locally until the range is complete.
  const [draftCheckIn, setDraftCheckIn] = useState(values.checkIn);

  function update(patch: Partial<FilterValues>) {
    const next = { ...values, ...patch };
    const params = new URLSearchParams();
    if (next.city) params.set("city", next.city);
    if (next.guests && Number(next.guests) > 0) params.set("guests", next.guests);
    if (next.type) params.set("type", next.type);
    if (next.maxPrice) params.set("maxPrice", next.maxPrice);
    if (next.sort && next.sort !== "recommended") params.set("sort", next.sort);
    if (next.checkIn && next.checkOut && next.checkOut > next.checkIn) {
      params.set("checkIn", next.checkIn);
      params.set("checkOut", next.checkOut);
    }
    const qs = params.toString();
    startTransition(() => {
      router.replace(qs ? `/properties?${qs}` : "/properties", { scroll: false });
    });
  }

  const hasFilters = Boolean(
    values.city || values.guests || values.type || values.maxPrice || values.checkIn || values.sort !== "recommended",
  );

  return (
    <form
      aria-label="Filter homes"
      aria-busy={pending}
      onSubmit={(e) => e.preventDefault()}
      className="rounded-2xl border border-line/70 bg-shell/60 p-4 sm:p-5"
    >
      <div className="grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-4 xl:grid-cols-7">
        <div className="col-span-2 md:col-span-1">
          <label htmlFor={`${id}-city`} className={label}>Destination</label>
          <select
            id={`${id}-city`}
            defaultValue={values.city}
            onChange={(e) => update({ city: e.target.value })}
            className={control}
          >
            <option value="">Anywhere</option>
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${id}-in`} className={label}>Check-in</label>
          <input
            id={`${id}-in`}
            type="date"
            defaultValue={values.checkIn}
            onChange={(e) => {
              const checkIn = e.target.value;
              setDraftCheckIn(checkIn);
              if (!checkIn) update({ checkIn: "", checkOut: "" });
              else if (values.checkOut && values.checkOut > checkIn) update({ checkIn });
            }}
            className={control}
          />
        </div>
        <div>
          <label htmlFor={`${id}-out`} className={label}>Check-out</label>
          <input
            id={`${id}-out`}
            type="date"
            defaultValue={values.checkOut}
            min={draftCheckIn || undefined}
            onChange={(e) => {
              const checkOut = e.target.value;
              if (!checkOut) update({ checkIn: "", checkOut: "" });
              else if (draftCheckIn) update({ checkIn: draftCheckIn, checkOut });
            }}
            className={control}
          />
        </div>

        <div>
          <label htmlFor={`${id}-guests`} className={label}>Guests</label>
          <select
            id={`${id}-guests`}
            defaultValue={values.guests}
            onChange={(e) => update({ guests: e.target.value })}
            className={control}
          >
            <option value="">Any</option>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={String(n)}>{n}+ {n === 1 ? "guest" : "guests"}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${id}-type`} className={label}>Type</label>
          <select
            id={`${id}-type`}
            defaultValue={values.type}
            onChange={(e) => update({ type: e.target.value })}
            className={control}
          >
            <option value="">All types</option>
            {types.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${id}-price`} className={label}>Max / night</label>
          <select
            id={`${id}-price`}
            defaultValue={values.maxPrice}
            onChange={(e) => update({ maxPrice: e.target.value })}
            className={control}
          >
            <option value="">Any price</option>
            {priceSteps.map((p) => (
              <option key={p} value={String(p)}>Up to {peso(p)}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${id}-sort`} className={label}>Sort by</label>
          <select
            id={`${id}-sort`}
            defaultValue={values.sort}
            onChange={(e) => update({ sort: e.target.value as SortKey })}
            className={control}
          >
            <option value="recommended">Recommended</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex min-h-6 items-center justify-between gap-3 text-sm">
        <p aria-live="polite" className="text-ink-soft">
          {pending ? "Updating results…" : draftCheckIn && draftCheckIn !== values.checkIn ? "Pick a check-out date after check-in to check availability." : ""}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={() => startTransition(() => router.replace("/properties", { scroll: false }))}
            className="rounded-full px-3 py-1 font-medium text-lagoon underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon"
          >
            Clear all filters
          </button>
        )}
      </div>
    </form>
  );
}
