"use client";

import { useMemo, useState } from "react";
import { DayPicker, type Matcher } from "react-day-picker";
import { isAfter, isBefore, isSameDay } from "date-fns";
import "react-day-picker/style.css";
import "./calendar.css";
import type { Property } from "@/lib/types";
import {
  bookedNightMatcher,
  isBookedNight,
  isRangeAvailable,
  nextBookedNight,
  nightsBetween,
} from "@/lib/pricing";
import { useBookingText } from "./useBookingText";

export interface StayRange {
  from?: Date;
  to?: Date;
}

interface Props {
  property: Property;
  value: StayRange;
  onChange: (range: StayRange) => void;
  /** Local "today" (client only). */
  today: Date;
  numberOfMonths?: number;
}

/**
 * Range picker that understands check-in/check-out semantics:
 * - booked nights and past days can't be a check-in;
 * - once a check-in is picked, check-out can be any day up to (and including) the first booked
 *   night after it, so a range can never span a booked date;
 * - the minimum stay is enforced with an inline message.
 */
export default function StayDatePicker({ property, value, onChange, today, numberOfMonths = 1 }: Props) {
  const [message, setMessage] = useState<string | null>(null);
  const { t, stayError } = useBookingText();
  const booked = useMemo(() => bookedNightMatcher(property), [property]);
  const minNights = property.pricing.minNights;

  const choosingCheckout = !!value.from && !value.to;
  const limit = choosingCheckout && value.from ? nextBookedNight(property, value.from) : undefined;

  const disabled: Matcher[] = choosingCheckout
    ? [
        { before: today },
        // The first booked night after check-in stays clickable as a check-out day.
        (d: Date) => isBookedNight(property, d) && !(limit && isSameDay(d, limit)),
        ...(limit ? [{ after: limit }] : []),
      ]
    : [{ before: today }, booked];

  const handleSelect = (_: unknown, day: Date) => {
    setMessage(null);
    const { from, to } = value;

    // Start a new range.
    if (!from || to) {
      onChange({ from: day, to: undefined });
      return;
    }
    // Clicking on or before check-in moves the check-in.
    if (!isAfter(day, from)) {
      onChange({ from: isSameDay(day, from) ? undefined : day, to: undefined });
      return;
    }
    if (nightsBetween(from, day) < minNights) {
      setMessage(`${stayError(property, "min-nights")} ${t("booking.picker.pickLater")}`);
      return;
    }
    if (!isRangeAvailable(property, from, day)) {
      setMessage(stayError(property, "unavailable"));
      onChange({ from: isBookedNight(property, day) ? undefined : day, to: undefined });
      return;
    }
    onChange({ from, to: day });
  };

  const hint = message
    ? message
    : choosingCheckout
      ? minNights > 1
        ? t("booking.picker.pickCheckOutMin", { n: minNights })
        : t("booking.picker.pickCheckOut")
      : !value.from
        ? t("booking.picker.pickCheckIn")
        : null;

  return (
    <div>
      <DayPicker
        className="stay-calendar"
        mode="range"
        selected={value.from ? { from: value.from, to: value.to } : undefined}
        onSelect={handleSelect}
        numberOfMonths={numberOfMonths}
        today={today}
        defaultMonth={value.from && !isBefore(value.from, today) ? value.from : today}
        startMonth={today}
        showOutsideDays={false}
        disabled={disabled}
        modifiers={{ booked }}
        modifiersClassNames={{ booked: "stay-booked" }}
      />
      <p
        className={`mt-3 min-h-5 text-sm ${message ? "font-medium text-[#9b3d2c]" : "text-ink-soft"}`}
        role="status"
        aria-live="polite"
      >
        {hint}
      </p>
    </div>
  );
}
