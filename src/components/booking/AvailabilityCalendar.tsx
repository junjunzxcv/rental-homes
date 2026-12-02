"use client";

import { useMemo } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import "./calendar.css";
import type { Property } from "@/lib/types";
import { bookedNightMatcher, toDate } from "@/lib/pricing";
import { useTodayISO } from "./useToday";
import { useMediaQuery } from "./useMediaQuery";
import { useBookingText } from "./useBookingText";

/** Read-only availability calendar: 2 months on desktop, 1 on mobile. */
export default function AvailabilityCalendar({ property }: { property: Property }) {
  const { t } = useBookingText();
  const todayISO = useTodayISO();
  const isWide = useMediaQuery("(min-width: 768px)");
  const today = useMemo(() => (todayISO ? toDate(todayISO) : undefined), [todayISO]);
  const booked = useMemo(() => bookedNightMatcher(property), [property]);

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-line bg-pearl p-4 shadow-[0_30px_60px_-45px_rgba(12,21,20,0.45)] sm:p-8">
      <span
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />
      <div className="flex min-h-[340px] justify-center overflow-x-auto">
        {today ? (
          <DayPicker
            className="stay-calendar stay-readonly"
            numberOfMonths={isWide ? 2 : 1}
            today={today}
            defaultMonth={today}
            startMonth={today}
            showOutsideDays={false}
            disabled={[{ before: today }, booked]}
            modifiers={{ booked, past: { before: today } }}
            modifiersClassNames={{ booked: "stay-booked", past: "stay-past" }}
            aria-label={t("booking.cal.aria", { name: property.name })}
          />
        ) : (
          <div className="h-[340px] w-full animate-pulse rounded-2xl bg-ivory" aria-hidden="true" />
        )}
      </div>

      <ul className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-5 text-sm text-ink-soft">
        <li className="flex items-center gap-2.5">
          <span className="inline-block h-4 w-4 rounded-full border border-line bg-pearl" aria-hidden="true" />
          {t("booking.cal.available")}
        </li>
        <li className="flex items-center gap-2.5">
          <span
            className="relative inline-block h-4 w-4 overflow-hidden rounded-md bg-booked after:absolute after:inset-x-0.5 after:top-1/2 after:h-px after:bg-ink-soft"
            aria-hidden="true"
          />
          {t("booking.cal.booked")}
        </li>
        <li className="flex items-center gap-2.5">
          <span className="inline-block h-4 w-4 rounded-full ring-[1.5px] ring-inset ring-gold" aria-hidden="true" />
          {t("booking.cal.today")}
        </li>
        <li className="w-full text-xs leading-relaxed sm:w-auto sm:flex-1 sm:text-right">
          {t("booking.cal.note", { n: property.pricing.minNights })}
        </li>
      </ul>
    </div>
  );
}
