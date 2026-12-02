"use client";

import { useState } from "react";
import { peso } from "../ui";

export interface MonthPoint { key: string; label: string; value: number; current: boolean }

const compact = (n: number) => (n >= 1000 ? `₱${Math.round(n / 1000)}k` : `₱${n}`);

/** Gold bar chart of monthly revenue. Hover or focus a bar to read its exact value. */
export default function RevenueChart({ data }: { data: MonthPoint[] }) {
  const [active, setActive] = useState<string | null>(null);
  const max = Math.max(...data.map((d) => d.value), 1);
  // Round the axis up to a tidy step so gridlines land on friendly numbers.
  const step = Math.pow(10, Math.floor(Math.log10(max))) / 2;
  const top = Math.ceil(max / step) * step;
  const ticks = [1, 0.75, 0.5, 0.25, 0].map((f) => Math.round(top * f));

  return (
    <div className="flex gap-3" role="group" aria-label="Revenue by month">
      <div className="flex h-60 flex-col justify-between pb-7 text-right text-[0.65rem] text-ink-soft" aria-hidden="true">
        {ticks.map((t) => (
          <span key={t} className="-translate-y-1/2 leading-none first:translate-y-0 last:translate-y-0">{compact(t)}</span>
        ))}
      </div>
      <div className="relative flex-1">
        <div className="pointer-events-none absolute inset-x-0 top-0 bottom-7 flex flex-col justify-between" aria-hidden="true">
          {ticks.map((t) => (
            <div key={t} className="border-t border-dashed border-line" />
          ))}
        </div>
        <div className="relative flex h-60 items-end gap-2 sm:gap-4">
          {data.map((d) => {
            const shown = active === d.key || (active === null && d.current);
            return (
              <div key={d.key} className="flex h-full flex-1 flex-col items-center">
                <div className="relative flex w-full flex-1 items-end justify-center">
                  <button
                    type="button"
                    aria-label={`${d.label}: ${peso(d.value)}${d.current ? " (this month)" : ""}`}
                    onMouseEnter={() => setActive(d.key)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(d.key)}
                    onBlur={() => setActive(null)}
                    style={{ height: `${Math.max((d.value / top) * 100, 1.5)}%` }}
                    className={`relative w-full max-w-12 rounded-t-lg transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                      d.current ? "bg-linear-to-t from-gold to-gold-light shadow-[0_10px_30px_-12px_rgba(176,141,87,0.8)]" : active === d.key ? "bg-gold/70" : "bg-gold/35"
                    }`}
                  >
                    {shown && (
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-night px-2.5 py-1 text-[0.68rem] font-semibold text-gold-light shadow-lg">
                        {peso(d.value)}
                      </span>
                    )}
                  </button>
                </div>
                <span className={`mt-2 h-5 text-xs ${d.current ? "font-semibold text-night" : "text-ink-soft"}`}>{d.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
