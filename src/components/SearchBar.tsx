"use client";

import { useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { cities } from "@/data/properties";

interface SearchBarProps {
  defaultCity?: string;
  defaultGuests?: number;
  defaultCheckIn?: string;
  defaultCheckOut?: string;
  className?: string;
}

const fieldLabel = "block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft";
const fieldInput =
  "mt-1 block w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-soft/70 [color-scheme:light]";
const fieldWrap =
  "rounded-xl px-4 py-3 transition-colors hover:bg-sand/70 focus-within:bg-sand/70 focus-within:ring-2 focus-within:ring-lagoon";

export default function SearchBar({
  defaultCity = "",
  defaultGuests = 2,
  defaultCheckIn = "",
  defaultCheckOut = "",
  className = "",
}: SearchBarProps) {
  const router = useRouter();
  const id = useId();
  const [city, setCity] = useState(defaultCity);
  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [guests, setGuests] = useState(String(defaultGuests));
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if ((checkIn && !checkOut) || (!checkIn && checkOut)) {
      setError("Please choose both check-in and check-out dates, or leave both empty.");
      return;
    }
    if (checkIn && checkOut && checkOut <= checkIn) {
      setError("Check-out must be after check-in.");
      return;
    }
    setError("");
    const params = new URLSearchParams();
    if (city) params.set("city", city);
    const g = Number.parseInt(guests, 10);
    if (Number.isFinite(g) && g > 0) params.set("guests", String(g));
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    const qs = params.toString();
    router.push(qs ? `/properties?${qs}` : "/properties");
  }

  return (
    <form
      role="search"
      aria-label="Find a home"
      onSubmit={onSubmit}
      className={`rounded-2xl border border-line/70 bg-shell p-2 shadow-[0_24px_60px_-24px_rgba(29,43,42,0.35)] ${className}`}
      noValidate
    >
      <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_0.8fr_auto] lg:items-center">
        <div className={fieldWrap}>
          <label htmlFor={`${id}-city`} className={fieldLabel}>
            Destination
          </label>
          <select
            id={`${id}-city`}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={`${fieldInput} cursor-pointer appearance-none`}
          >
            <option value="">Anywhere</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className={fieldWrap}>
          <label htmlFor={`${id}-in`} className={fieldLabel}>
            Check-in
          </label>
          <input
            id={`${id}-in`}
            type="date"
            value={checkIn}
            onChange={(e) => {
              setCheckIn(e.target.value);
              if (checkOut && e.target.value && checkOut <= e.target.value) setCheckOut("");
            }}
            className={fieldInput}
          />
        </div>
        <div className={fieldWrap}>
          <label htmlFor={`${id}-out`} className={fieldLabel}>
            Check-out
          </label>
          <input
            id={`${id}-out`}
            type="date"
            value={checkOut}
            min={checkIn || undefined}
            onChange={(e) => setCheckOut(e.target.value)}
            className={fieldInput}
          />
        </div>
        <div className={fieldWrap}>
          <label htmlFor={`${id}-guests`} className={fieldLabel}>
            Guests
          </label>
          <input
            id={`${id}-guests`}
            type="number"
            inputMode="numeric"
            min={1}
            max={20}
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className={fieldInput}
          />
        </div>
        <button
          type="submit"
          className="m-1 inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-lagoon px-7 text-base font-semibold text-shell transition-colors hover:bg-lagoon-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon sm:col-span-2 lg:col-span-1"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" />
          </svg>
          Search
        </button>
      </div>
      <p role="alert" aria-live="polite" className={error ? "px-4 pb-2 pt-1 text-sm text-terracotta" : "sr-only"}>
        {error}
      </p>
    </form>
  );
}
