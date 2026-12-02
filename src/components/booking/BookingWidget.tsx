"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import type { Property } from "@/lib/types";
import { formatPHP } from "@/lib/format";
import { longStayTierFor, quote, toDate, toISODate, validateStay } from "@/lib/pricing";
import { longStayTiers } from "@/data/promos";
import StayDatePicker, { type StayRange } from "./StayDatePicker";
import PriceBreakdown from "./PriceBreakdown";
import GuestStepper from "./GuestStepper";
import PromoCodeField, { promoResultFor } from "./PromoCodeField";
import { useTodayISO } from "./useToday";
import { useMediaQuery } from "./useMediaQuery";
import { useBookingText } from "./useBookingText";

const fmt = (d?: Date) => (d ? format(d, "EEE, MMM d") : undefined);
const smallestTier = [...longStayTiers].sort((a, b) => a.minNights - b.minNights)[0];

/** Sticky sidebar card on the property page: dates, guests, promo code, live price, "Request to book". */
export default function BookingWidget({ property }: { property: Property }) {
  const router = useRouter();
  const { t, stayError, pick } = useBookingText();
  const todayISO = useTodayISO();
  const today = useMemo(() => (todayISO ? toDate(todayISO) : undefined), [todayISO]);
  const isWide = useMediaQuery("(min-width: 1024px)");

  const [range, setRange] = useState<StayRange>({});
  const [guests, setGuests] = useState(1);
  const [promoCode, setPromoCode] = useState("");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const popoverId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const { pricing } = property;
  const hasWeekendRate = pricing.weekend !== pricing.nightly;
  const q = range.from && range.to ? quote(property, range.from, range.to, { promoCode }) : null;
  const promoResult = promoResultFor(property, promoCode, q);
  const tier = q ? longStayTierFor(q.nights) : undefined;

  // Close the popover on outside click / Escape.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleRange = (next: StayRange) => {
    setRange(next);
    setError(null);
    if (next.from && next.to) setOpen(false);
  };

  const requestToBook = () => {
    const problem = validateStay(property, { checkIn: range.from, checkOut: range.to, guests }, todayISO ?? undefined);
    if (problem === "missing-dates") {
      setOpen(true);
      setError(t("booking.widget.chooseDatesToContinue"));
      return;
    }
    if (problem) {
      setError(stayError(property, problem));
      return;
    }
    const params = new URLSearchParams({
      checkIn: toISODate(range.from!),
      checkOut: toISODate(range.to!),
      guests: String(guests),
    });
    // Pass the code along even if it doesn't apply to these dates — the request page shows why and lets the guest edit it.
    if (promoCode) params.set("promo", promoCode);
    setPending(true);
    router.push(`/book/${property.slug}?${params.toString()}`);
  };

  const dateCell = (label: string, d?: Date) => (
    <span className="block px-4 py-3.5">
      <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">{label}</span>
      <span className={`mt-1 block text-sm ${d ? "font-medium text-night" : "text-ink-soft"}`}>
        {fmt(d) ?? t("booking.widget.addDate")}
      </span>
    </span>
  );

  return (
    <section
      aria-label={t("booking.widget.aria", { name: property.name })}
      className="relative rounded-[2rem] border border-white/60 bg-pearl/80 p-6 shadow-[0_40px_80px_-40px_rgba(12,21,20,0.45)] ring-1 ring-gold/15 backdrop-blur-xl sm:p-7"
    >
      {/* Gold hairline + soft glow */}
      <span
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
        aria-hidden="true"
      />
      <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]" aria-hidden="true">
        <span className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-gold-light/30 blur-3xl" />
      </span>

      {/* Price + rating */}
      <div className="relative">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">{t("booking.widget.eyebrow")}</p>
        <div className="mt-2 flex items-end justify-between gap-3">
          <p className="leading-none">
            <span className="text-gold-gradient font-display text-4xl font-medium sm:text-[2.6rem]">
              {formatPHP(pricing.nightly)}
            </span>{" "}
            <span className="text-sm text-ink-soft">{t("booking.perNight")}</span>
          </p>
          <p className="flex items-center gap-1.5 pb-1 text-sm text-night">
            <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-gold" aria-hidden="true">
              <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
            </svg>
            <span className="font-semibold">{property.rating.toFixed(1)}</span>
            <span className="text-ink-soft">
              <span aria-hidden="true">· </span>
              {t("booking.widget.reviews", { n: property.reviewCount })}
            </span>
          </p>
        </div>
        {hasWeekendRate && (
          <p className="mt-2 text-xs text-ink-soft">
            {t("booking.widget.weekendRate", { price: formatPHP(pricing.weekend) })}
          </p>
        )}
      </div>

      <div className="relative my-6 h-px bg-gradient-to-r from-gold/50 via-line to-transparent" aria-hidden="true" />

      {/* Dates */}
      <div ref={wrapperRef} className="relative">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={popoverId}
          aria-haspopup="dialog"
          className={`grid w-full grid-cols-2 divide-x divide-line overflow-hidden rounded-2xl border bg-pearl/70 text-left transition-colors duration-300 hover:border-gold/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald ${
            open ? "border-gold" : "border-line"
          }`}
        >
          {dateCell(t("booking.checkIn"), range.from)}
          {dateCell(t("booking.checkOut"), range.to)}
        </button>

        {open && (
          <div
            id={popoverId}
            role="dialog"
            aria-label={t("booking.widget.chooseDates")}
            className="animate-fade-up absolute right-0 top-full z-30 mt-3 w-max max-w-[calc(100vw-2rem)] rounded-[1.75rem] border border-line bg-pearl/95 p-5 shadow-[0_40px_80px_-30px_rgba(12,21,20,0.5)] backdrop-blur-xl"
          >
            <p className="mb-2 font-display text-xl text-night">{t("booking.widget.chooseDates")}</p>
            {today ? (
              <StayDatePicker
                property={property}
                value={range}
                onChange={handleRange}
                today={today}
                numberOfMonths={isWide ? 2 : 1}
              />
            ) : (
              <div className="h-80 w-72 animate-pulse rounded-2xl bg-ivory" aria-hidden="true" />
            )}
            <div className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-4">
              <button
                type="button"
                onClick={() => setRange({})}
                className="text-sm font-medium text-ink-soft underline decoration-gold/60 underline-offset-4 transition-colors hover:text-night"
              >
                {t("booking.widget.clearDates")}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full bg-night px-5 py-2 text-sm font-medium text-pearl transition-colors duration-300 hover:bg-emerald"
              >
                {t("booking.widget.close")}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Guests */}
      <div className="mt-3">
        <GuestStepper value={guests} max={property.capacity.guests} onChange={setGuests} />
      </div>

      {/* Long-stay discount (automatic) */}
      <p
        className={`mt-4 rounded-2xl px-4 py-3 text-xs leading-relaxed ${
          tier ? "bg-emerald-tint text-emerald" : "bg-gold-tint/70 text-night"
        }`}
      >
        {tier
          ? t("booking.widget.longStayApplied", { label: pick(tier.label), p: tier.percent })
          : smallestTier
            ? t("booking.widget.longStayHint", { n: smallestTier.minNights, p: smallestTier.percent })
            : null}
      </p>

      {/* Promo code */}
      <div className="mt-4">
        <PromoCodeField
          applied={promoCode}
          result={promoResult}
          onApply={setPromoCode}
          onRemove={() => setPromoCode("")}
          hasDates={!!q}
        />
      </div>

      {error && (
        <p className="mt-4 text-sm font-medium text-[#9b3d2c]" role="alert">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={requestToBook}
        disabled={pending}
        className="group relative mt-6 w-full overflow-hidden rounded-full bg-emerald px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-pearl shadow-[0_18px_40px_-18px_rgba(15,61,54,0.8)] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald disabled:opacity-70"
      >
        <span
          className="absolute inset-0 -translate-x-full bg-night transition-transform duration-500 ease-out group-hover:translate-x-0"
          aria-hidden="true"
        />
        <span className="relative">{pending ? t("booking.widget.loading") : t("booking.widget.request")}</span>
      </button>
      <p className="mt-3 text-center text-xs text-ink-soft">{t("booking.widget.noCharge")}</p>

      {q ? (
        <PriceBreakdown quote={q} className="mt-6 border-t border-line pt-6" />
      ) : (
        <p className="mt-6 border-t border-line pt-6 text-sm text-ink-soft">
          {t("booking.widget.addDatesForTotal")}
          {pricing.minNights > 1 && ` ${t("booking.widget.minStay", { n: pricing.minNights })}`}
        </p>
      )}
    </section>
  );
}
