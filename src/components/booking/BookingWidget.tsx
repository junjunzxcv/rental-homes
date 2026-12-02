"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import type { Property } from "@/lib/types";
import { formatPHP } from "@/lib/format";
import { quote, stayErrorMessage, toDate, toISODate, validateStay } from "@/lib/pricing";
import StayDatePicker, { type StayRange } from "./StayDatePicker";
import PriceBreakdown from "./PriceBreakdown";
import GuestStepper from "./GuestStepper";
import { useTodayISO } from "./useToday";
import { useMediaQuery } from "./useMediaQuery";

const fmt = (d?: Date) => (d ? format(d, "EEE, MMM d") : "Add date");

/** Sticky sidebar card on the property page: dates, guests, live price, "Request to book". */
export default function BookingWidget({ property }: { property: Property }) {
  const router = useRouter();
  const todayISO = useTodayISO();
  const today = useMemo(() => (todayISO ? toDate(todayISO) : undefined), [todayISO]);
  const isWide = useMediaQuery("(min-width: 1024px)");

  const [range, setRange] = useState<StayRange>({});
  const [guests, setGuests] = useState(1);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const popoverId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const { pricing } = property;
  const hasWeekendRate = pricing.weekend !== pricing.nightly;
  const q = range.from && range.to ? quote(property, range.from, range.to) : null;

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
      setError("Choose your dates to continue.");
      return;
    }
    if (problem) {
      setError(stayErrorMessage(property, problem));
      return;
    }
    const params = new URLSearchParams({
      checkIn: toISODate(range.from!),
      checkOut: toISODate(range.to!),
      guests: String(guests),
    });
    setPending(true);
    router.push(`/book/${property.slug}?${params.toString()}`);
  };

  return (
    <section
      aria-label={`Book ${property.name}`}
      className="rounded-2xl border border-line bg-shell p-5 shadow-[0_12px_40px_-20px_rgba(29,43,42,0.35)] sm:p-6"
    >
      {/* Price + rating */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-2xl text-terracotta">
            {formatPHP(pricing.nightly)} <span className="font-sans text-base font-normal text-ink-soft">/ night</span>
          </p>
          {hasWeekendRate && (
            <p className="mt-0.5 text-xs text-ink-soft">{formatPHP(pricing.weekend)} on Fri &amp; Sat nights</p>
          )}
        </div>
        <p className="flex items-center gap-1 text-sm text-ink">
          <svg viewBox="0 0 20 20" className="h-4 w-4 fill-terracotta" aria-hidden="true">
            <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
          </svg>
          <span className="font-semibold">{property.rating.toFixed(1)}</span>
          <span className="text-ink-soft">({property.reviewCount})</span>
        </p>
      </div>

      {/* Dates */}
      <div ref={wrapperRef} className="relative mt-5">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={popoverId}
          aria-haspopup="dialog"
          className="grid w-full grid-cols-2 overflow-hidden rounded-xl border border-line text-left transition hover:border-ink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon"
        >
          <span className="border-r border-line px-4 py-3">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-soft">Check-in</span>
            <span className={`block text-sm ${range.from ? "text-ink" : "text-ink-soft"}`}>{fmt(range.from)}</span>
          </span>
          <span className="px-4 py-3">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-soft">Check-out</span>
            <span className={`block text-sm ${range.to ? "text-ink" : "text-ink-soft"}`}>{fmt(range.to)}</span>
          </span>
        </button>

        {open && (
          <div
            id={popoverId}
            role="dialog"
            aria-label="Choose your dates"
            className="absolute right-0 top-full z-30 mt-2 w-max max-w-[calc(100vw-2rem)] rounded-2xl border border-line bg-shell p-4 shadow-xl"
          >
            {today ? (
              <StayDatePicker
                property={property}
                value={range}
                onChange={handleRange}
                today={today}
                numberOfMonths={isWide ? 2 : 1}
              />
            ) : (
              <div className="h-80 w-72 animate-pulse rounded-xl bg-sand" aria-hidden="true" />
            )}
            <div className="mt-2 flex items-center justify-between gap-4 border-t border-line pt-3">
              <button
                type="button"
                onClick={() => setRange({})}
                className="text-sm font-medium text-ink-soft underline underline-offset-4 hover:text-ink"
              >
                Clear dates
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-shell hover:bg-lagoon-dark"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Guests */}
      <div className="mt-3">
        <GuestStepper value={guests} max={property.capacity.guests} onChange={setGuests} />
      </div>

      {error && (
        <p className="mt-3 text-sm font-medium text-terracotta" role="alert">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={requestToBook}
        disabled={pending}
        className="mt-5 w-full rounded-full bg-lagoon px-6 py-3.5 text-base font-semibold text-shell transition hover:bg-lagoon-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon disabled:opacity-70"
      >
        {pending ? "Loading…" : "Request to book"}
      </button>
      <p className="mt-3 text-center text-xs text-ink-soft">
        You won&apos;t be charged yet — the owner confirms availability first.
      </p>

      {q ? (
        <PriceBreakdown quote={q} className="mt-5 border-t border-line pt-5" />
      ) : (
        <p className="mt-5 border-t border-line pt-5 text-sm text-ink-soft">
          Add your dates to see the total.
          {pricing.minNights > 1 && ` Minimum stay ${pricing.minNights} nights.`}
        </p>
      )}
    </section>
  );
}
