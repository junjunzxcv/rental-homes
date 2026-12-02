/**
 * Pure pricing & availability helpers shared by the booking widget, calendar and request form.
 *
 * Dates are handled as local calendar days. ISO strings are "YYYY-MM-DD".
 * A stay from checkIn to checkOut covers the NIGHTS checkIn … checkOut-1.
 * Booked ranges use the same convention: `end` is the checkout day (exclusive), so a new guest
 * may check in on a booked range's `end` day and check out on a booked range's `start` day.
 */
import { addDays, differenceInCalendarDays, format, isValid, parseISO, startOfDay } from "date-fns";
import type { PromoCode, Property } from "@/lib/types";
import { longStayTiers, promoCodes } from "@/data/promos";

export type DateInput = Date | string;

const ISO_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Parse "YYYY-MM-DD" (or a Date) into a local-midnight Date. Returns undefined when invalid. */
export function toDate(input: DateInput | null | undefined): Date | undefined {
  if (!input) return undefined;
  if (input instanceof Date) return isValid(input) ? startOfDay(input) : undefined;
  if (!ISO_RE.test(input)) return undefined;
  const d = parseISO(input);
  return isValid(d) ? d : undefined;
}

/** Format a Date as "YYYY-MM-DD" (local). */
export const toISODate = (d: Date) => format(d, "yyyy-MM-dd");

/** Number of nights between check-in and check-out (0 if invalid or reversed). */
export function nightsBetween(checkIn: DateInput, checkOut: DateInput): number {
  const a = toDate(checkIn);
  const b = toDate(checkOut);
  if (!a || !b) return 0;
  return Math.max(0, differenceInCalendarDays(b, a));
}

/** Friday and Saturday nights are charged at the weekend rate. */
export function isWeekendNight(night: DateInput): boolean {
  const d = toDate(night);
  if (!d) return false;
  const day = d.getDay();
  return day === 5 || day === 6;
}

/** Each night of a stay (check-in day up to the day before check-out). */
export function eachNight(checkIn: DateInput, checkOut: DateInput): Date[] {
  const a = toDate(checkIn);
  const n = nightsBetween(checkIn, checkOut);
  if (!a) return [];
  return Array.from({ length: n }, (_, i) => addDays(a, i));
}

export type LineItemKind = "weekday" | "weekend" | "cleaning" | "longStay" | "promo";

export interface LineItem {
  /** English label (kept for backwards compatibility; the UI translates from `kind` + fields). */
  label: string;
  /** Positive for charges, NEGATIVE for discounts. */
  amount: number;
  kind?: LineItemKind;
  /** Number of nights (weekday / weekend items). */
  count?: number;
  /** Nightly rate (weekday / weekend items). */
  rate?: number;
  /** Percent off (long-stay and percent promo items). */
  percent?: number;
  /** Promo code (promo items). */
  code?: string;
  /** Bilingual label from data (long-stay tier / promo label). */
  labels?: { en: string; tl: string };
}

export type PromoStatus = "ok" | "invalid" | "expired" | "minNights" | "notForThisHome";

export interface PromoResult {
  /** Normalised (trimmed, uppercased) code as entered. */
  code: string;
  status: PromoStatus;
  /** The matching promo (set when the code exists, even if it can't be used for this stay). */
  promo?: PromoCode;
  /** Peso amount taken off (0 unless status is "ok" and dates are chosen). */
  discount: number;
}

export interface QuoteOptions {
  promoCode?: string | null;
}

export interface Quote {
  nights: number;
  weekdayNights: number;
  weekendNights: number;
  /** Nightly total BEFORE discounts. */
  nightlyTotal: number;
  cleaningFee: number;
  /** Automatic long-stay discount (positive peso amount). */
  longStayDiscount: number;
  /** The long-stay tier that applied, if any. */
  longStayTier?: LongStayTier;
  /** Promo code discount (positive peso amount). */
  promoDiscount: number;
  /** Promo validation result — undefined when no code was given. */
  promo?: PromoResult;
  /** Discount line items only (negative amounts). Also included in `lineItems`. */
  discounts: LineItem[];
  /** nightlyTotal − discounts + cleaningFee. Never below 0. */
  total: number;
  lineItems: LineItem[];
}

export type LongStayTier = (typeof longStayTiers)[number];

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
const peso = (n: number) =>
  new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", maximumFractionDigits: 0 }).format(n);

/** Highest long-stay tier matching the number of nights, if any. */
export function longStayTierFor(nights: number): LongStayTier | undefined {
  return [...longStayTiers].sort((a, b) => b.minNights - a.minNights).find((t) => nights >= t.minNights);
}

export const normalizePromoCode = (code: string | null | undefined) => (code ?? "").trim().toUpperCase();

/**
 * Check a promo code for a home and stay (without computing the discount).
 * When the stay dates are unknown (`nights` 0 / no check-in) only existence and home are checked.
 */
export function validatePromoCode(
  property: Property,
  code: string,
  checkIn?: DateInput | null,
  nights = 0,
): { status: PromoStatus; promo?: PromoCode } {
  const normalized = normalizePromoCode(code);
  const promo = promoCodes.find((p) => p.code.toUpperCase() === normalized);
  if (!normalized || !promo) return { status: "invalid" };
  if (promo.slugs && promo.slugs.length > 0 && !promo.slugs.includes(property.slug)) {
    return { status: "notForThisHome", promo };
  }
  const start = toDate(checkIn ?? undefined);
  if (promo.validUntil && start && toISODate(start) > promo.validUntil) return { status: "expired", promo };
  if (promo.minNights && nights > 0 && nights < promo.minNights) return { status: "minNights", promo };
  return { status: "ok", promo };
}

/**
 * Price a stay. Returns a zero quote when the dates are invalid.
 * - Long-stay discount: highest matching tier, % off the nightly total (never the cleaning fee).
 * - Promo code (optional): percent applies to the nightly total after the long-stay discount;
 *   fixed takes pesos off that same amount. Discounts never push the nightly total below 0.
 */
export function quote(property: Property, checkIn: DateInput, checkOut: DateInput, options: QuoteOptions = {}): Quote {
  const nights = eachNight(checkIn, checkOut);
  const weekendNights = nights.filter((d) => isWeekendNight(d)).length;
  const weekdayNights = nights.length - weekendNights;
  const { nightly, weekend, cleaningFee: fee } = property.pricing;

  const weekdayTotal = weekdayNights * nightly;
  const weekendTotal = weekendNights * weekend;
  const nightlyTotal = weekdayTotal + weekendTotal;
  const cleaningFee = nights.length > 0 ? fee : 0;

  const lineItems: LineItem[] = [];
  if (weekdayNights > 0) {
    lineItems.push({
      kind: "weekday",
      label: `${peso(nightly)} × ${plural(weekdayNights, "weeknight")}`,
      amount: weekdayTotal,
      count: weekdayNights,
      rate: nightly,
    });
  }
  if (weekendNights > 0) {
    lineItems.push({
      kind: "weekend",
      label: `${peso(weekend)} × ${plural(weekendNights, "weekend night")}`,
      amount: weekendTotal,
      count: weekendNights,
      rate: weekend,
    });
  }

  const discounts: LineItem[] = [];

  // (a) automatic long-stay discount
  const longStayTier = nights.length > 0 ? longStayTierFor(nights.length) : undefined;
  const longStayDiscount = longStayTier ? Math.round((nightlyTotal * longStayTier.percent) / 100) : 0;
  if (longStayTier && longStayDiscount > 0) {
    discounts.push({
      kind: "longStay",
      label: `${longStayTier.label.en} (${longStayTier.percent}% off)`,
      amount: -longStayDiscount,
      percent: longStayTier.percent,
      labels: longStayTier.label,
    });
  }

  // (b) optional promo code
  let promo: PromoResult | undefined;
  let promoDiscount = 0;
  const code = normalizePromoCode(options.promoCode);
  if (code) {
    const { status, promo: match } = validatePromoCode(property, code, checkIn, nights.length);
    if (status === "ok" && match && nights.length > 0) {
      const base = Math.max(0, nightlyTotal - longStayDiscount);
      const raw = match.kind === "percent" ? Math.round((base * match.value) / 100) : match.value;
      promoDiscount = Math.min(base, Math.max(0, raw));
      if (promoDiscount > 0) {
        discounts.push({
          kind: "promo",
          label: match.kind === "percent" ? `Promo ${match.code} (${match.value}% off)` : `Promo ${match.code}`,
          amount: -promoDiscount,
          percent: match.kind === "percent" ? match.value : undefined,
          code: match.code,
          labels: match.label,
        });
      }
    }
    promo = { code, status, promo: match, discount: promoDiscount };
  }

  lineItems.push(...discounts);
  if (cleaningFee > 0) lineItems.push({ kind: "cleaning", label: "Cleaning fee", amount: cleaningFee });

  return {
    nights: nights.length,
    weekdayNights,
    weekendNights,
    nightlyTotal,
    cleaningFee,
    longStayDiscount,
    longStayTier,
    promoDiscount,
    promo,
    discounts,
    total: Math.max(0, nightlyTotal - longStayDiscount - promoDiscount + cleaningFee),
    lineItems,
  };
}

/* ------------------------------------------------------------------ */
/* Availability                                                        */
/* ------------------------------------------------------------------ */

/** True if the given night is already booked. */
export function isBookedNight(property: Property, night: DateInput): boolean {
  const d = toDate(night);
  if (!d) return false;
  const iso = toISODate(d);
  // ISO strings compare lexicographically == chronologically.
  return property.bookedRanges.some((r) => iso >= r.start && iso < r.end);
}

/** Matcher for react-day-picker: marks every booked night. */
export const bookedNightMatcher = (property: Property) => (date: Date) => isBookedNight(property, date);

/** Booked ranges as react-day-picker inclusive `{ from, to }` ranges (last booked night). */
export function bookedDateRanges(property: Property): { from: Date; to: Date }[] {
  return property.bookedRanges
    .map((r) => ({ from: toDate(r.start), to: toDate(r.end) }))
    .filter((r): r is { from: Date; to: Date } => !!r.from && !!r.to && r.to > r.from)
    .map((r) => ({ from: r.from, to: addDays(r.to, -1) }));
}

/** The first booked night on or after `from`, if any — the latest possible check-out day. */
export function nextBookedNight(property: Property, from: DateInput): Date | undefined {
  const d = toDate(from);
  if (!d) return undefined;
  const iso = toISODate(d);
  let best: string | undefined;
  for (const r of property.bookedRanges) {
    if (r.end <= iso) continue; // range entirely before
    const candidate = r.start > iso ? r.start : iso; // inside a range → `from` itself is booked
    if (!best || candidate < best) best = candidate;
  }
  return best ? toDate(best) : undefined;
}

/** True if every night between checkIn and checkOut is free. */
export function isRangeAvailable(property: Property, checkIn: DateInput, checkOut: DateInput): boolean {
  const nights = eachNight(checkIn, checkOut);
  if (nights.length === 0) return false;
  return nights.every((n) => !isBookedNight(property, n));
}

/* ------------------------------------------------------------------ */
/* Validation                                                          */
/* ------------------------------------------------------------------ */

export function meetsMinNights(property: Property, checkIn: DateInput, checkOut: DateInput): boolean {
  return nightsBetween(checkIn, checkOut) >= property.pricing.minNights;
}

export function isValidGuestCount(property: Property, guests: number): boolean {
  return Number.isInteger(guests) && guests >= 1 && guests <= property.capacity.guests;
}

export type StayError =
  | "missing-dates"
  | "invalid-order"
  | "past"
  | "min-nights"
  | "unavailable"
  | "guests";

export const stayErrorMessage = (property: Property, error: StayError): string => {
  switch (error) {
    case "missing-dates":
      return "Choose your check-in and check-out dates.";
    case "invalid-order":
      return "Check-out must be after check-in.";
    case "past":
      return "Check-in can't be in the past.";
    case "min-nights":
      return `This home has a ${plural(property.pricing.minNights, "night")} minimum stay.`;
    case "unavailable":
      return "Some of those nights are already booked. Please choose other dates.";
    case "guests":
      return `This home sleeps up to ${plural(property.capacity.guests, "guest")}.`;
  }
};

/**
 * Validate a full stay. `today` should be passed from the client (local date) — when omitted the
 * past-date check is skipped (keeps this function pure / safe during prerendering).
 */
export function validateStay(
  property: Property,
  stay: { checkIn?: DateInput | null; checkOut?: DateInput | null; guests?: number },
  today?: DateInput,
): StayError | null {
  const a = toDate(stay.checkIn ?? undefined);
  const b = toDate(stay.checkOut ?? undefined);
  if (!a || !b) return "missing-dates";
  if (b <= a) return "invalid-order";
  const t = toDate(today);
  if (t && a < t) return "past";
  if (!meetsMinNights(property, a, b)) return "min-nights";
  if (!isRangeAvailable(property, a, b)) return "unavailable";
  if (stay.guests !== undefined && !isValidGuestCount(property, stay.guests)) return "guests";
  return null;
}
