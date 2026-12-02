"use client";

import { useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { cities } from "@/data/properties";
import { useLanguage } from "@/i18n/LanguageProvider";

interface SearchBarProps {
  defaultCity?: string;
  defaultGuests?: number;
  defaultCheckIn?: string;
  defaultCheckOut?: string;
  className?: string;
}

const fieldLabel = "block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold";
const fieldInput =
  "mt-1.5 block w-full bg-transparent text-[15px] text-night outline-none placeholder:text-ink-soft/70 [color-scheme:light]";
const fieldWrap =
  "relative rounded-2xl px-5 py-3.5 transition-colors duration-300 hover:bg-pearl/70 focus-within:bg-pearl focus-within:ring-1 focus-within:ring-gold lg:rounded-full lg:px-6";

export default function SearchBar({
  defaultCity = "",
  defaultGuests = 2,
  defaultCheckIn = "",
  defaultCheckOut = "",
  className = "",
}: SearchBarProps) {
  const { t } = useLanguage();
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
      setError(t("home.search.errBoth"));
      return;
    }
    if (checkIn && checkOut && checkOut <= checkIn) {
      setError(t("home.search.errOrder"));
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
      aria-label={t("home.search.label")}
      onSubmit={onSubmit}
      className={`rounded-[2rem] border border-pearl/50 bg-pearl/80 p-2 shadow-[0_30px_80px_-30px_rgba(12,21,20,0.55)] backdrop-blur-xl backdrop-saturate-150 lg:rounded-full ${className}`}
      noValidate
    >
      <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_0.8fr_auto] lg:items-center lg:divide-x lg:divide-line/80">
        <div className={fieldWrap}>
          <label htmlFor={`${id}-city`} className={fieldLabel}>
            {t("home.search.destination")}
          </label>
          <select
            id={`${id}-city`}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={`${fieldInput} cursor-pointer appearance-none`}
          >
            <option value="">{t("home.search.anywhere")}</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className={fieldWrap}>
          <label htmlFor={`${id}-in`} className={fieldLabel}>
            {t("home.search.checkIn")}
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
            {t("home.search.checkOut")}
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
            {t("home.search.guests")}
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
          className="group relative m-1 inline-flex h-14 items-center justify-center gap-2.5 overflow-hidden rounded-full bg-emerald px-8 text-sm font-semibold uppercase tracking-[0.16em] text-pearl transition-colors duration-500 hover:text-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:col-span-2 lg:col-span-1 lg:border-0"
        >
          <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-500 ease-out group-hover:translate-x-0" />
          <svg viewBox="0 0 24 24" className="relative h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" />
          </svg>
          <span className="relative">{t("home.search.submit")}</span>
        </button>
      </div>
      <p role="alert" aria-live="polite" className={error ? "px-5 pb-2 pt-1 text-sm font-medium text-emerald" : "sr-only"}>
        {error}
      </p>
    </form>
  );
}
