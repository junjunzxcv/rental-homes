"use client";

/** Small helpers shared by the bookings, guests and reviews screens. */
import Image from "next/image";
import { differenceInCalendarDays, parseISO } from "date-fns";
import { getProperty } from "@/data/properties";
import type { BookingStatus, DemoBooking } from "../demoData";

export const nightsOf = (b: Pick<DemoBooking, "checkIn" | "checkOut">) => differenceInCalendarDays(parseISO(b.checkOut), parseISO(b.checkIn));
export const homeName = (slug: string) => getProperty(slug)?.name ?? slug;
export const homeCity = (slug: string) => getProperty(slug)?.location.city ?? "";

/** Statuses that still need the owner's attention (can be cancelled). */
export const ACTIVE_STATUSES: BookingStatus[] = ["pending", "confirmed", "paid"];
/** Statuses that count as a real stay (money received). */
export const STAY_STATUSES: BookingStatus[] = ["paid", "checked-in", "completed"];

export function HomeThumb({ slug, size = 40 }: { slug: string; size?: number }) {
  const p = getProperty(slug);
  const cover = p?.images[0];
  if (!cover) return <span className="block shrink-0 rounded-xl bg-gold-tint" style={{ width: size, height: size }} aria-hidden="true" />;
  return (
    <span className="relative block shrink-0 overflow-hidden rounded-xl ring-1 ring-line" style={{ width: size, height: size }}>
      <Image src={cover.src} alt="" fill sizes={`${size}px`} unoptimized={cover.src.endsWith(".svg")} className="object-cover" />
    </span>
  );
}

export function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 text-gold ${className}`} role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-3.5 w-3.5" fill={i <= Math.round(rating) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z" />
        </svg>
      ))}
    </span>
  );
}

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

export function Avatar({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-tint font-display text-base text-emerald ${className}`}>
      {initials(name)}
    </span>
  );
}
