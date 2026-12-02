"use client";

import { useMemo } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import "./calendar.css";
import type { Property } from "@/lib/types";
import { bookedNightMatcher, toDate } from "@/lib/pricing";
import { useTodayISO } from "./useToday";
import { useMediaQuery } from "./useMediaQuery";

/** Read-only availability calendar: 2 months on desktop, 1 on mobile. */
export default function AvailabilityCalendar({ property }: { property: Property }) {
  const todayISO = useTodayISO();
  const isWide = useMediaQuery("(min-width: 768px)");
  const today = useMemo(() => (todayISO ? toDate(todayISO) : undefined), [todayISO]);
  const booked = useMemo(() => bookedNightMatcher(property), [property]);

  return (
    <div className="rounded-2xl border border-line bg-shell p-4 sm:p-6">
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
            aria-label={`Availability for ${property.name}`}
          />
        ) : (
          <div className="h-[340px] w-full animate-pulse rounded-xl bg-sand" aria-hidden="true" />
        )}
      </div>

      <ul className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-4 text-sm text-ink-soft">
        <li className="flex items-center gap-2">
          <span className="inline-block h-4 w-4 rounded-md border border-line bg-shell" aria-hidden="true" />
          Available
        </li>
        <li className="flex items-center gap-2">
          <span
            className="relative inline-block h-4 w-4 overflow-hidden rounded-md bg-booked after:absolute after:inset-x-0.5 after:top-1/2 after:h-px after:bg-ink-soft"
            aria-hidden="true"
          />
          Booked
        </li>
        <li className="text-xs">
          Check-out is possible on the first booked day. Minimum stay: {property.pricing.minNights}{" "}
          {property.pricing.minNights === 1 ? "night" : "nights"}.
        </li>
      </ul>
    </div>
  );
}
