/**
 * Pure pricing & availability helpers shared by the booking widget, calendar and request form.
 *
 * Dates are handled as local calendar days. ISO strings are "YYYY-MM-DD".
 * A stay from checkIn to checkOut covers the NIGHTS checkIn … checkOut-1.
 * Booked ranges use the same convention: `end` is the checkout day (exclusive), so a new guest
 * may check in on a booked range's `end` day and check out on a booked range's `start` day.
 */
import { addDays, differenceInCalendarDays, format, isValid, parseISO, startOfDay } from "date-fns";
import type { Property } from "@/lib/types";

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

export interface LineItem {
  label: string;
  amount: number;
}

export interface Quote {
  nights: number;
  weekdayNights: number;
  weekendNights: number;
  nightlyTotal: number;
  cleaningFee: number;
  total: number;
  lineItems: LineItem[];
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
const peso = (n: number) =>
  new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", maximumFractionDigits: 0 }).format(n);

/** Price a stay. Returns a zero quote when the dates are invalid. */
export function quote(property: Property, checkIn: DateInput, checkOut: DateInput): Quote {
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
    lineItems.push({ label: `${peso(nightly)} × ${plural(weekdayNights, "weeknight")}`, amount: weekdayTotal });
  }
  if (weekendNights > 0) {
    lineItems.push({ label: `${peso(weekend)} × ${plural(weekendNights, "weekend night")}`, amount: weekendTotal });
  }
  if (cleaningFee > 0) lineItems.push({ label: "Cleaning fee", amount: cleaningFee });

  return {
    nights: nights.length,
    weekdayNights,
    weekendNights,
    nightlyTotal,
    cleaningFee,
    total: nightlyTotal + cleaningFee,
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
