"use client";

import { useId } from "react";

interface Props {
  value: number;
  max: number;
  min?: number;
  onChange: (n: number) => void;
  label?: string;
}

/** Accessible +/- stepper for the number of guests. */
export default function GuestStepper({ value, max, min = 1, onChange, label = "Guests" }: Props) {
  const id = useId();
  const btn =
    "flex h-9 w-9 items-center justify-center rounded-full border border-line text-lg leading-none text-ink transition hover:border-ink-soft disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon";
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-line px-4 py-2.5">
      <div>
        <span id={id} className="block text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
          {label}
        </span>
        <span className="block text-xs text-ink-soft">Up to {max}</span>
      </div>
      <div className="flex items-center gap-3" role="group" aria-labelledby={id}>
        <button
          type="button"
          className={btn}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label="Remove a guest"
        >
          −
        </button>
        <output className="w-6 text-center tabular-nums" aria-live="polite">
          {value}
        </output>
        <button
          type="button"
          className={btn}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label="Add a guest"
        >
          +
        </button>
      </div>
    </div>
  );
}
