"use client";

import { useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { format } from "date-fns";
import type { Property } from "@/lib/types";
import { normalizePromoCode, quote, toDate, toISODate, validateStay } from "@/lib/pricing";
import { submitBookingRequest } from "@/lib/bookingClient";
import StayDatePicker, { type StayRange } from "./StayDatePicker";
import PriceBreakdown from "./PriceBreakdown";
import PromoCodeField, { promoResultFor } from "./PromoCodeField";
import { useBookingText } from "./useBookingText";
import { useTodayISO } from "./useToday";
import { useMediaQuery } from "./useMediaQuery";
import GuestStepper from "./GuestStepper";

type Field = "dates" | "fullName" | "email" | "phone" | "guests" | "arrivalTime" | "agree";
type Errors = Partial<Record<Field, string>>;

/** Values are sent to the owner in English; `key` (when set) translates the visible label. */
const ARRIVAL_TIMES: { value: string; key?: string }[] = [
  { value: "12:00 PM – 2:00 PM" },
  { value: "2:00 PM – 4:00 PM" },
  { value: "4:00 PM – 6:00 PM" },
  { value: "6:00 PM – 8:00 PM" },
  { value: "8:00 PM – 10:00 PM" },
  { value: "After 10:00 PM", key: "booking.form.arrivalLate" },
  { value: "Not sure yet", key: "booking.form.arrivalUnsure" },
];

const ERROR_TEXT = "text-[#9b3d2c]";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** PH mobile: 09XX XXX XXXX or +63 9XX XXX XXXX (spaces/dashes allowed). */
const PH_MOBILE_RE = /^(?:\+?63|0)9\d{9}$/;
const normalizePhone = (s: string) => s.replace(/[\s\-().]/g, "");

const errorId = (f: Field) => `${f}-error`;

function ErrorText({ field, message }: { field: Field; message?: string }) {
  if (!message) return null;
  return (
    <p id={errorId(field)} className={`mt-2 text-sm font-medium ${ERROR_TEXT}`}>
      {message}
    </p>
  );
}

const longDate = (d?: Date) => (d ? format(d, "EEE, MMM d, yyyy") : "—");

const inputBase =
  "mt-2 block w-full rounded-2xl border bg-ivory/60 px-4 py-3.5 text-night placeholder:text-ink-soft/60 transition-colors duration-300 focus:bg-pearl focus:outline-none focus:ring-2 focus:ring-gold/30";
const inputClass = (invalid: boolean) =>
  `${inputBase} ${invalid ? "border-[#9b3d2c] focus:border-[#9b3d2c]" : "border-line hover:border-gold/50 focus:border-gold"}`;
const labelClass = "text-[11px] font-semibold uppercase tracking-[0.2em] text-night";
const cardClass =
  "relative rounded-[2rem] border border-line bg-pearl p-6 shadow-[0_30px_60px_-50px_rgba(12,21,20,0.5)] sm:p-9";
const eyebrowClass = "text-[10px] font-semibold uppercase tracking-[0.3em] text-gold";

function SectionTitle({ step, title }: { step: string; title: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="font-display text-lg italic text-gold" aria-hidden="true">
        {step}
      </span>
      <h2 className="font-display text-3xl font-normal text-night sm:text-4xl">{title}</h2>
    </div>
  );
}

export default function BookingRequestForm({ property }: { property: Property }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const todayISO = useTodayISO();
  const today = useMemo(() => (todayISO ? toDate(todayISO) : undefined), [todayISO]);
  const isWide = useMediaQuery("(min-width: 768px)");
  const maxGuests = property.capacity.guests;
  const { t, tn, stayError: stayErrorText } = useBookingText();

  // Initial values from the URL (?checkIn=YYYY-MM-DD&checkOut=YYYY-MM-DD&guests=N).
  const initial = useMemo(() => {
    const from = toDate(searchParams.get("checkIn"));
    const to = toDate(searchParams.get("checkOut"));
    const g = Number.parseInt(searchParams.get("guests") ?? "", 10);
    return {
      range: { from, to } as StayRange,
      guests: Number.isFinite(g) ? Math.min(Math.max(g, 1), maxGuests) : 1,
      promo: normalizePromoCode(searchParams.get("promo")).slice(0, 32),
    };
  }, [searchParams, maxGuests]);

  const [range, setRange] = useState<StayRange>(initial.range);
  const [guests, setGuests] = useState(initial.guests);
  const [promoCode, setPromoCode] = useState(initial.promo);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [arrivalTime, setArrivalTime] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [editingDates, setEditingDates] = useState(false);


  const stayError = validateStay(property, { checkIn: range.from, checkOut: range.to }, todayISO ?? undefined);
  const datesValid = stayError === null;
  // Show the picker if the dates are missing/invalid (once we know "today"), or on request.
  const showPicker = editingDates || (today !== undefined && !datesValid);
  const q = datesValid && range.from && range.to ? quote(property, range.from, range.to, { promoCode }) : null;
  const promoResult = promoResultFor(property, promoCode, q);
  const promoApplies = promoResult?.status === "ok";

  const validate = (): Errors => {
    const e: Errors = {};
    if (stayError) e.dates = stayErrorText(property, stayError);
    if (fullName.trim().length < 2) e.fullName = t("booking.form.err.fullName");
    if (!email.trim()) e.email = t("booking.form.err.emailRequired");
    else if (!EMAIL_RE.test(email.trim())) e.email = t("booking.form.err.emailInvalid");
    if (!phone.trim()) e.phone = t("booking.form.err.phoneRequired");
    else if (!PH_MOBILE_RE.test(normalizePhone(phone))) e.phone = t("booking.form.err.phoneInvalid");
    if (!(guests >= 1 && guests <= maxGuests)) e.guests = stayErrorText(property, "guests");
    if (!arrivalTime) e.arrivalTime = t("booking.form.err.arrival");
    if (!agree) e.agree = t("booking.form.err.agree");
    return e;
  };

  const clearError = (f: Field) => setErrors((prev) => (prev[f] ? { ...prev, [f]: undefined } : prev));

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    setSubmitError(null);
    const e = validate();
    setErrors(e);
    const order: Field[] = ["dates", "fullName", "email", "phone", "guests", "arrivalTime", "agree"];
    const first = order.find((f) => e[f]);
    if (first) {
      if (first === "dates") setEditingDates(true);
      // Field ids match the Field names, so we can focus the first invalid one.
      document.getElementById(first)?.focus();
      return;
    }

    setSubmitting(true);
    const checkIn = toISODate(range.from!);
    const checkOut = toISODate(range.to!);
    try {
      const result = await submitBookingRequest({
        slug: property.slug,
        checkIn,
        checkOut,
        guests,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: normalizePhone(phone),
        arrivalTime,
        specialRequests: specialRequests.trim() || undefined,
        agreedToHouseRules: agree,
        promoCode: promoApplies ? promoCode : undefined,
        quotedTotal: q?.total ?? 0,
      });
      if (!result.ok) {
        setSubmitError(result.error);
        setSubmitting(false);
        return;
      }
      const params = new URLSearchParams({
        ref: result.reference,
        slug: property.slug,
        checkIn,
        checkOut,
        guests: String(guests),
      });
      if (promoApplies) params.set("promo", promoCode);
      router.push(`/book/confirmation?${params.toString()}`);
    } catch {
      setSubmitError(t("booking.form.submitFailed"));
      setSubmitting(false);
    }
  };


  const errorCount = Object.values(errors).filter(Boolean).length;
  const cover = property.images[0];
  const describedBy = (f: Field, hint?: string) => [errors[f] ? errorId(f) : null, hint].filter(Boolean).join(" ") || undefined;

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
      <form onSubmit={onSubmit} noValidate className="space-y-8" aria-describedby={submitError ? "submit-error" : undefined}>
        {errorCount > 0 && (
          <p role="alert" className={`rounded-2xl border border-[#9b3d2c]/30 bg-[#9b3d2c]/5 px-5 py-4 text-sm font-medium ${ERROR_TEXT}`}>
            {tn("booking.form.fix", errorCount)}
          </p>
        )}

        {/* 01 — Trip */}
        <section className={cardClass} aria-labelledby="trip-title">
          <div id="trip-title">
            <SectionTitle step="01" title={t("booking.form.trip")} />
          </div>
          <fieldset className="mt-6">
            <legend className={labelClass}>{t("booking.form.datesLegend")}</legend>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-ivory/60 px-5 py-4">
              <p className="font-display text-xl text-night">
                {longDate(range.from)} <span className="text-gold">→</span> {longDate(range.to)}
              </p>
              <button
                id="dates"
                type="button"
                onClick={() => setEditingDates((v) => !v)}
                aria-expanded={showPicker}
                className="rounded-full border border-night/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-night transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {showPicker ? t("booking.form.done") : t("booking.form.changeDates")}
              </button>
            </div>
            {showPicker && today && (
              <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-pearl p-3">
                {!datesValid && <p className="mb-2 px-2 text-sm text-ink-soft">{t("booking.form.chooseNewDates")}</p>}
                <StayDatePicker
                  property={property}
                  value={range}
                  onChange={(r) => {
                    setRange(r);
                    clearError("dates");
                  }}
                  today={today}
                  numberOfMonths={isWide ? 2 : 1}
                />
              </div>
            )}
            <ErrorText field="dates" message={errors.dates} />
          </fieldset>

          <div className="mt-6">
            <span className={labelClass} id="guests-label">{t("booking.form.guests")}</span>
            <div className="mt-2" id="guests" tabIndex={-1} aria-labelledby="guests-label">
              <GuestStepper value={guests} max={maxGuests} onChange={(n) => { setGuests(n); clearError("guests"); }} label={t("booking.form.guests")} />
            </div>
            <ErrorText field="guests" message={errors.guests} />
          </div>
        </section>

        {/* 02 — Details */}
        <section className={cardClass} aria-labelledby="details-title">
          <div id="details-title">
            <SectionTitle step="02" title={t("booking.form.details")} />
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="fullName" className={labelClass}>{t("booking.form.fullName")}</label>
              <input id="fullName" autoComplete="name" value={fullName} onChange={(e) => { setFullName(e.target.value); clearError("fullName"); }} aria-invalid={!!errors.fullName} aria-describedby={describedBy("fullName")} className={inputClass(!!errors.fullName)} />
              <ErrorText field="fullName" message={errors.fullName} />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>{t("booking.form.email")}</label>
              <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); clearError("email"); }} aria-invalid={!!errors.email} aria-describedby={describedBy("email")} className={inputClass(!!errors.email)} />
              <ErrorText field="email" message={errors.email} />
            </div>
            <div>
              <label htmlFor="phone" className={labelClass}>{t("booking.form.phone")}</label>
              <input id="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="0917 123 4567" value={phone} onChange={(e) => { setPhone(e.target.value); clearError("phone"); }} aria-invalid={!!errors.phone} aria-describedby={describedBy("phone", "phone-hint")} className={inputClass(!!errors.phone)} />
              <p id="phone-hint" className="mt-2 text-xs text-ink-soft">{t("booking.form.phoneHint")}</p>
              <ErrorText field="phone" message={errors.phone} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="arrivalTime" className={labelClass}>{t("booking.form.arrival")}</label>
              <select id="arrivalTime" value={arrivalTime} onChange={(e) => { setArrivalTime(e.target.value); clearError("arrivalTime"); }} aria-invalid={!!errors.arrivalTime} aria-describedby={describedBy("arrivalTime", "arrival-hint")} className={inputClass(!!errors.arrivalTime)}>
                <option value="">{t("booking.form.arrivalSelect")}</option>
                {ARRIVAL_TIMES.map((a) => (
                  <option key={a.value} value={a.value}>{a.key ? t(a.key) : a.value}</option>
                ))}
              </select>
              <p id="arrival-hint" className="mt-2 text-xs text-ink-soft">{t("booking.form.arrivalHint", { time: property.checkIn })}</p>
              <ErrorText field="arrivalTime" message={errors.arrivalTime} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="specialRequests" className={labelClass}>
                {t("booking.form.special")} <span className="font-normal normal-case tracking-normal text-ink-soft">{t("booking.form.optional")}</span>
              </label>
              <textarea id="specialRequests" rows={4} value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} placeholder={t("booking.form.specialPlaceholder")} className={inputClass(false)} />
            </div>
          </div>
        </section>

        {/* 03 — House rules */}
        <section className={cardClass} aria-labelledby="rules-title">
          <div id="rules-title">
            <SectionTitle step="03" title={t("booking.form.rules")} />
          </div>
          <ul className="mt-5 space-y-2 text-sm text-ink-soft">
            {property.houseRules.map((r) => (
              <li key={r} className="flex gap-3"><span className="mt-2 h-px w-4 shrink-0 bg-gold" aria-hidden="true" />{r}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-night">{t("booking.form.rulesTimes", { in: property.checkIn, out: property.checkOut })}</p>
          <label className="mt-6 flex cursor-pointer items-start gap-3">
            <input id="agree" type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); clearError("agree"); }} aria-invalid={!!errors.agree} aria-describedby={describedBy("agree")} className="mt-0.5 h-5 w-5 shrink-0 accent-emerald" />
            <span className="text-sm text-night">{t("booking.form.agree")}</span>
          </label>
          <ErrorText field="agree" message={errors.agree} />
        </section>

        <div>
          <button
            type="submit"
            disabled={submitting}
            className="group relative w-full overflow-hidden rounded-full bg-emerald px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-pearl transition-colors hover:bg-emerald-dark disabled:opacity-70 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <span className="absolute inset-0 -translate-x-full bg-gold/25 transition-transform duration-700 group-hover:translate-x-0" aria-hidden="true" />
            <span className="relative">{submitting ? t("booking.form.sending") : t("booking.form.submit")}</span>
          </button>
          <p className="mt-4 max-w-xl text-sm text-ink-soft">{t("booking.form.note")}</p>
          {submitError && <p id="submit-error" role="alert" className={`mt-3 text-sm font-medium ${ERROR_TEXT}`}>{submitError}</p>}
        </div>
      </form>

      {/* Summary */}
      <aside aria-label={t("booking.summary.aria")} className="lg:sticky lg:top-28 lg:self-start">
        <div className="overflow-hidden rounded-[2rem] border border-line bg-pearl shadow-[0_30px_60px_-40px_rgba(12,21,20,0.45)]">
          {cover && (
            <div className="relative aspect-[4/3]">
              <Image src={cover.src} alt={`${property.name} — ${cover.alt}`} fill sizes="400px" unoptimized={cover.src.endsWith(".svg")} className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-night/10 to-transparent" aria-hidden="true" />
              <div className="absolute bottom-5 left-6 right-6 text-pearl">
                <p className={eyebrowClass + " text-gold-light"}>{t("booking.summary.eyebrow")}</p>
                <p className="mt-1 font-display text-3xl">{property.name}</p>
                <p className="text-sm text-pearl/80">{property.location.area}, {property.location.city}</p>
              </div>
            </div>
          )}
          <div className="space-y-5 p-6 sm:p-7">
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className={eyebrowClass}>Check-in</dt>
                <dd className="mt-1 text-night">{longDate(range.from)}</dd>
              </div>
              <div>
                <dt className={eyebrowClass}>Check-out</dt>
                <dd className="mt-1 text-night">{longDate(range.to)}</dd>
              </div>
              <div className="col-span-2">
                <dt className={eyebrowClass}>{t("booking.form.guests")}</dt>
                <dd className="mt-1 text-night">{t("common.guests", { n: guests })}</dd>
              </div>
            </dl>
            <div className="h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" aria-hidden="true" />
            <PromoCodeField
              applied={promoCode}
              result={promoResult}
              onApply={(c) => setPromoCode(normalizePromoCode(c))}
              onRemove={() => setPromoCode("")}
              hasDates={datesValid}
            />
            {q ? <PriceBreakdown quote={q} /> : <p className="text-sm text-ink-soft">{t("booking.summary.chooseValidDates")}</p>}
            <p className="rounded-2xl bg-gold-tint px-4 py-3 text-xs leading-relaxed text-night">{t("booking.summary.noPayment")}</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
