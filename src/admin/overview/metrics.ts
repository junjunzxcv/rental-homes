/** Pure helpers that turn demo bookings into dashboard numbers. Dates are ISO "yyyy-MM-dd"; ranges are end-exclusive. */
import { addDays, addMonths, differenceInCalendarDays, format, parseISO, startOfMonth } from "date-fns";
import type { BookingStatus, DemoBooking } from "../demoData";

/** Statuses that count as money in the bank (or promised). */
export const EARNING: BookingStatus[] = ["confirmed", "paid", "checked-in", "completed"];
/** Statuses that occupy a home on the calendar. */
export const OCCUPYING: BookingStatus[] = ["pending", "confirmed", "paid", "checked-in", "completed"];

export const isoAdd = (iso: string, days: number) => format(addDays(parseISO(iso), days), "yyyy-MM-dd");
export const monthKey = (iso: string) => iso.slice(0, 7);
export const monthStart = (iso: string) => format(startOfMonth(parseISO(iso)), "yyyy-MM-dd");
export const shiftMonth = (iso: string, n: number) => format(addMonths(startOfMonth(parseISO(iso)), n), "yyyy-MM-dd");

/** Nights of [checkIn, checkOut) that fall inside [from, to). */
export function nightsWithin(b: { checkIn: string; checkOut: string }, from: string, to: string) {
  const s = b.checkIn > from ? b.checkIn : from;
  const e = b.checkOut < to ? b.checkOut : to;
  return e > s ? differenceInCalendarDays(parseISO(e), parseISO(s)) : 0;
}

/** Revenue from earning bookings whose check-in falls in the month starting at `monthIso`. */
export function revenueForMonth(bookings: DemoBooking[], monthIso: string) {
  const key = monthKey(monthIso);
  return bookings.filter((b) => EARNING.includes(b.status) && monthKey(b.checkIn) === key).reduce((sum, b) => sum + b.total, 0);
}

/** Booked nights (confirmed and up) in [from, to) divided by homes × days. Returns 0–1. */
export function occupancy(bookings: DemoBooking[], from: string, to: string, homeCount: number, slug?: string) {
  const days = differenceInCalendarDays(parseISO(to), parseISO(from));
  const nights = bookings
    .filter((b) => EARNING.includes(b.status) && (!slug || b.slug === slug))
    .reduce((sum, b) => sum + nightsWithin(b, from, to), 0);
  return days > 0 && homeCount > 0 ? nights / (days * homeCount) : 0;
}

export function pctChange(now: number, before: number) {
  if (before === 0) return now === 0 ? 0 : 100;
  return ((now - before) / before) * 100;
}
