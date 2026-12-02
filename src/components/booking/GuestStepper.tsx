"use client";

import { useId } from "react";
import { useBookingText } from "./useBookingText";

interface Props {
  value: number;
  max: number;
  min?: number;
  onChange: (n: number) => void;
  label?: string;
}

/** Accessible +/- stepper for the number of guests. */
export default function GuestStepper({ value, max, min = 1, onChange, label }: Props) {
  const id = useId();
  const { t } = useBookingText();
  const btn =
    "flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 text-lg leading-none text-night transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-pearl disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald";
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-pearl/60 px-4 py-3">
      <div>
        <span id={id} className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
          {label ?? t("booking.guests")}
        </span>
        <span className="mt-0.5 block text-xs text-ink-soft">{t("booking.stepper.upTo", { n: max })}</span>
      </div>
      <div className="flex items-center gap-3" role="group" aria-labelledby={id}>
        <button
          type="button"
          className={btn}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={t("booking.stepper.remove")}
        >
          <span aria-hidden="true">−</span>
        </button>
        <output className="w-7 text-center font-display text-2xl tabular-nums text-night" aria-live="polite">
          {value}
        </output>
        <button
          type="button"
          className={btn}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={t("booking.stepper.add")}
        >
          <span aria-hidden="true">+</span>
        </button>
      </div>
    </div>
  );
}
