"use client";

import { useId, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Property } from "@/lib/types";
import { useLanguage } from "@/i18n/LanguageProvider";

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

const label = "block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold";
const control =
  "mt-1 block h-10 w-full cursor-pointer border-0 border-b border-line bg-transparent px-0 text-sm text-night transition-colors hover:border-gold focus:border-gold focus:outline-none focus:ring-0 [color-scheme:light]";

const peso = (n: number) => `₱${n.toLocaleString("en-PH")}`;

/**
 * Filter controls for /properties. Each change rewrites the URL query string; the server page
 * reads it and re-renders the results. Rendered with `key` = current query so inputs reset on navigation.
 */
export default function PropertyFilters({ values, cities, types, priceSteps }: PropertyFiltersProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const typeLabel = (ty: string) => {
    const s = t(`pages.type.${ty}`);
    return s.startsWith("pages.") ? ty : s;
  };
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
      aria-label={t("pages.filters.aria")}
      aria-busy={pending}
      onSubmit={(e) => e.preventDefault()}
      className="rounded-2xl border border-gold/25 bg-pearl/75 px-5 py-4 shadow-[0_18px_50px_-30px_rgba(12,21,20,0.45)] backdrop-blur-md supports-[backdrop-filter]:bg-pearl/65 sm:px-6"
    >
      <div className="grid grid-cols-2 gap-x-5 gap-y-3 md:grid-cols-4 xl:grid-cols-7">
        <div className="col-span-2 md:col-span-1">
          <label htmlFor={`${id}-city`} className={label}>{t("pages.filters.destination")}</label>
          <select
            id={`${id}-city`}
            defaultValue={values.city}
            onChange={(e) => update({ city: e.target.value })}
            className={control}
          >
            <option value="">{t("pages.filters.anywhere")}</option>
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${id}-in`} className={label}>{t("pages.filters.checkIn")}</label>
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
          <label htmlFor={`${id}-out`} className={label}>{t("pages.filters.checkOut")}</label>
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
          <label htmlFor={`${id}-guests`} className={label}>{t("pages.filters.guests")}</label>
          <select
            id={`${id}-guests`}
            defaultValue={values.guests}
            onChange={(e) => update({ guests: e.target.value })}
            className={control}
          >
            <option value="">{t("pages.filters.any")}</option>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={String(n)}>{t(n === 1 ? "pages.filters.guestOne" : "pages.filters.guestMany", { n })}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${id}-type`} className={label}>{t("pages.filters.type")}</label>
          <select
            id={`${id}-type`}
            defaultValue={values.type}
            onChange={(e) => update({ type: e.target.value })}
            className={control}
          >
            <option value="">{t("pages.filters.allTypes")}</option>
            {types.map((ty) => (
              <option key={ty} value={ty}>{typeLabel(ty)}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${id}-price`} className={label}>{t("pages.filters.maxPrice")}</label>
          <select
            id={`${id}-price`}
            defaultValue={values.maxPrice}
            onChange={(e) => update({ maxPrice: e.target.value })}
            className={control}
          >
            <option value="">{t("pages.filters.anyPrice")}</option>
            {priceSteps.map((p) => (
              <option key={p} value={String(p)}>{t("pages.filters.upTo", { price: peso(p) })}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${id}-sort`} className={label}>{t("pages.filters.sort")}</label>
          <select
            id={`${id}-sort`}
            defaultValue={values.sort}
            onChange={(e) => update({ sort: e.target.value as SortKey })}
            className={control}
          >
            <option value="recommended">{t("pages.filters.sortRecommended")}</option>
            <option value="price-asc">{t("pages.filters.sortPriceAsc")}</option>
            <option value="price-desc">{t("pages.filters.sortPriceDesc")}</option>
            <option value="rating">{t("pages.filters.sortRating")}</option>
          </select>
        </div>
      </div>

      <div className="mt-3 flex min-h-6 items-center justify-between gap-3 text-xs sm:text-sm">
        <p aria-live="polite" className="text-ink-soft">
          {pending ? t("pages.filters.updating") : draftCheckIn && draftCheckIn !== values.checkIn ? t("pages.filters.pickCheckout") : ""}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={() => startTransition(() => router.replace("/properties", { scroll: false }))}
            className="relative shrink-0 px-1 py-1 font-semibold uppercase tracking-[0.18em] text-emerald after:absolute after:inset-x-1 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {t("pages.filters.clearAll")}
          </button>
        )}
      </div>
    </form>
  );
}
