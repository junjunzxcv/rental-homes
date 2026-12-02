"use client";

import { useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { format } from "date-fns";
import type { Property } from "@/lib/types";
import { quote, stayErrorMessage, toDate, toISODate, validateStay } from "@/lib/pricing";
import { submitBookingRequest } from "@/lib/bookingClient";
import StayDatePicker, { type StayRange } from "./StayDatePicker";
import PriceBreakdown from "./PriceBreakdown";
import { useTodayISO } from "./useToday";
import { useMediaQuery } from "./useMediaQuery";

type Field = "dates" | "fullName" | "email" | "phone" | "guests" | "arrivalTime" | "agree";
type Errors = Partial<Record<Field, string>>;

const ARRIVAL_TIMES = [
  "12:00 PM – 2:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 6:00 PM",
  "6:00 PM – 8:00 PM",
  "8:00 PM – 10:00 PM",
  "After 10:00 PM",
  "Not sure yet",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** PH mobile: 09XX XXX XXXX or +63 9XX XXX XXXX (spaces/dashes allowed). */
const PH_MOBILE_RE = /^(?:\+?63|0)9\d{9}$/;
const normalizePhone = (s: string) => s.replace(/[\s\-().]/g, "");

const errorId = (f: Field) => `${f}-error`;

function ErrorText({ field, message }: { field: Field; message?: string }) {
  if (!message) return null;
  return (
    <p id={errorId(field)} className="mt-1.5 text-sm font-medium text-terracotta">
      {message}
    </p>
  );
}

const longDate = (d?: Date) => (d ? format(d, "EEE, MMM d, yyyy") : "—");

const inputBase =
  "mt-1.5 block w-full rounded-xl border bg-shell px-4 py-3 text-ink placeholder:text-ink-soft/60 transition focus:outline-none focus:ring-2 focus:ring-lagoon/40";
const inputClass = (invalid: boolean) =>
  `${inputBase} ${invalid ? "border-terracotta focus:border-terracotta" : "border-line focus:border-lagoon"}`;

export default function BookingRequestForm({ property }: { property: Property }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const todayISO = useTodayISO();
  const today = useMemo(() => (todayISO ? toDate(todayISO) : undefined), [todayISO]);
  const isWide = useMediaQuery("(min-width: 768px)");
  const maxGuests = property.capacity.guests;

  // Initial values from the URL (?checkIn=YYYY-MM-DD&checkOut=YYYY-MM-DD&guests=N).
  const initial = useMemo(() => {
    const from = toDate(searchParams.get("checkIn"));
    const to = toDate(searchParams.get("checkOut"));
    const g = Number.parseInt(searchParams.get("guests") ?? "", 10);
    return { range: { from, to } as StayRange, guests: Number.isFinite(g) ? Math.min(Math.max(g, 1), maxGuests) : 1 };
  }, [searchParams, maxGuests]);

  const [range, setRange] = useState<StayRange>(initial.range);
  const [guests, setGuests] = useState(initial.guests);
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
  const q = datesValid && range.from && range.to ? quote(property, range.from, range.to) : null;

  const validate = (): Errors => {
    const e: Errors = {};
    if (stayError) e.dates = stayErrorMessage(property, stayError);
    if (fullName.trim().length < 2) e.fullName = "Please enter your full name.";
    if (!email.trim()) e.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(email.trim())) e.email = "That email address doesn't look right.";
    if (!phone.trim()) e.phone = "Please enter a mobile number so the owner can reach you.";
    else if (!PH_MOBILE_RE.test(normalizePhone(phone))) e.phone = "Use a PH mobile number, e.g. 0917 123 4567 or +63 917 123 4567.";
    if (!(guests >= 1 && guests <= maxGuests)) e.guests = stayErrorMessage(property, "guests");
    if (!arrivalTime) e.arrivalTime = "Please choose an estimated arrival time.";
    if (!agree) e.agree = "Please confirm you agree to the house rules.";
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
      router.push(`/book/confirmation?${params.toString()}`);
    } catch {
      setSubmitError("We couldn't send your request. Please check your connection and try again.");
      setSubmitting(false);
    }
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  const cover = property.images[0];

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
      {/* ---------------- Form ---------------- */}
      <form onSubmit={onSubmit} noValidate className="order-2 space-y-8 lg:order-1" aria-describedby="form-note">
        {errorCount > 0 && (
          <div role="alert" className="rounded-2xl border border-terracotta/40 bg-terracotta-tint px-5 py-4 text-sm text-ink">
            <p className="font-semibold">Please fix {errorCount === 1 ? "1 thing" : `${errorCount} things`} below.</p>
          </div>
        )}

        {/* Dates */}
        <fieldset className="rounded-2xl border border-line bg-shell p-5 sm:p-6">
          <legend className="sr-only">Your dates</legend>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl text-ink">Your trip</h2>
              {datesValid && range.from && range.to && (
                <p className="mt-1 text-ink-soft">
                  {longDate(range.from)} → {longDate(range.to)}
                </p>
              )}
            </div>
            {datesValid && (
              <button
                type="button"
                onClick={() => setEditingDates((v) => !v)}
                aria-expanded={showPicker}
                className="rounded-lg text-sm font-semibold text-lagoon underline underline-offset-4 hover:text-lagoon-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon"
              >
                {showPicker ? "Done" : "Change dates"}
              </button>
            )}
          </div>

          <div
            id="dates"
            tabIndex={-1}
            aria-describedby={errors.dates ? errorId("dates") : undefined}
            className="focus:outline-none"
          >
            {showPicker && (
              <div className="mt-4">
                {stayError && stayError !== "missing-dates" && range.from && range.to && (
                  <p className="mb-3 rounded-xl bg-terracotta-tint px-4 py-2.5 text-sm text-ink">
                    {stayErrorMessage(property, stayError)} Please choose new dates.
                  </p>
                )}
                {today && (
                  <div className="overflow-x-auto">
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
              </div>
            )}
          </div>
          <ErrorText field="dates" message={errors.dates} />
        </fieldset>

        {/* Guest details */}
        <fieldset className="rounded-2xl border border-line bg-shell p-5 sm:p-6">
          <legend className="sr-only">Your details</legend>
          <h2 className="font-display text-2xl text-ink">Your details</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="fullName" className="text-sm font-medium text-ink">
                Full name
              </label>
              <input
                id="fullName"
                name="fullName"
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  clearError("fullName");
                }}
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? errorId("fullName") : undefined}
                className={inputClass(!!errors.fullName)}
                placeholder="Juan dela Cruz"
              />
              <ErrorText field="fullName" message={errors.fullName} />
            </div>

            <div>
              <label htmlFor="email" className="text-sm font-medium text-ink">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearError("email");
                }}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? errorId("email") : undefined}
                className={inputClass(!!errors.email)}
                placeholder="you@example.com"
              />
              <ErrorText field="email" message={errors.email} />
            </div>

            <div>
              <label htmlFor="phone" className="text-sm font-medium text-ink">
                Mobile number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  clearError("phone");
                }}
                aria-invalid={!!errors.phone}
                aria-describedby={`phone-hint${errors.phone ? ` ${errorId("phone")}` : ""}`}
                className={inputClass(!!errors.phone)}
                placeholder="0917 123 4567"
              />
              <p id="phone-hint" className="mt-1.5 text-xs text-ink-soft">
                PH mobile, e.g. 0917 123 4567 or +63 917 123 4567. Viber/WhatsApp friendly.
              </p>
              <ErrorText field="phone" message={errors.phone} />
            </div>

            <div>
              <label htmlFor="guests" className="text-sm font-medium text-ink">
                Number of guests
              </label>
              <select
                id="guests"
                name="guests"
                value={guests}
                onChange={(e) => {
                  setGuests(Number(e.target.value));
                  clearError("guests");
                }}
                aria-invalid={!!errors.guests}
                aria-describedby={errors.guests ? errorId("guests") : undefined}
                className={inputClass(!!errors.guests)}
              >
                {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
              <ErrorText field="guests" message={errors.guests} />
            </div>

            <div>
              <label htmlFor="arrivalTime" className="text-sm font-medium text-ink">
                Estimated arrival
              </label>
              <select
                id="arrivalTime"
                name="arrivalTime"
                value={arrivalTime}
                onChange={(e) => {
                  setArrivalTime(e.target.value);
                  clearError("arrivalTime");
                }}
                aria-invalid={!!errors.arrivalTime}
                aria-describedby={`arrival-hint${errors.arrivalTime ? ` ${errorId("arrivalTime")}` : ""}`}
                className={inputClass(!!errors.arrivalTime)}
              >
                <option value="" disabled>
                  Select a time
                </option>
                {ARRIVAL_TIMES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <p id="arrival-hint" className="mt-1.5 text-xs text-ink-soft">
                Check-in from {property.checkIn}.
              </p>
              <ErrorText field="arrivalTime" message={errors.arrivalTime} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="specialRequests" className="text-sm font-medium text-ink">
                Special requests <span className="font-normal text-ink-soft">(optional)</span>
              </label>
              <textarea
                id="specialRequests"
                name="specialRequests"
                rows={4}
                maxLength={1000}
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                className={inputClass(false)}
                placeholder="Early check-in, airport pickup, celebrating a birthday…"
              />
            </div>
          </div>
        </fieldset>

        {/* House rules */}
        <fieldset className="rounded-2xl border border-line bg-shell p-5 sm:p-6">
          <legend className="sr-only">House rules</legend>
          <h2 className="font-display text-2xl text-ink">House rules</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink-soft">
            <li>
              Check-in from {property.checkIn} · Check-out by {property.checkOut}
            </li>
            {property.houseRules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-ink">
            <input
              id="agree"
              type="checkbox"
              name="agree"
              checked={agree}
              onChange={(e) => {
                setAgree(e.target.checked);
                clearError("agree");
              }}
              aria-invalid={!!errors.agree}
              aria-describedby={errors.agree ? errorId("agree") : undefined}
              className="mt-0.5 h-5 w-5 shrink-0 rounded accent-lagoon"
            />
            <span>I&apos;ve read and agree to the house rules.</span>
          </label>
          <ErrorText field="agree" message={errors.agree} />
        </fieldset>

        {submitError && (
          <p role="alert" className="rounded-xl bg-terracotta-tint px-4 py-3 text-sm font-medium text-ink">
            {submitError}
          </p>
        )}

        <div>
          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-lagoon px-8 py-4 text-base font-semibold text-shell transition hover:bg-lagoon-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon disabled:cursor-wait disabled:opacity-75 sm:w-auto"
          >
            {submitting && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-shell/40 border-t-shell" aria-hidden="true" />
            )}
            {submitting ? "Sending request…" : "Send booking request"}
          </button>
          <p id="form-note" className="mt-3 text-sm text-ink-soft">
            You won&apos;t be charged yet. The owner confirms availability first, then sends GCash or bank
            transfer details.
          </p>
        </div>
      </form>

      {/* ---------------- Summary ---------------- */}
      <aside className="order-1 lg:order-2" aria-label="Booking summary">
        <div className="overflow-hidden rounded-2xl border border-line bg-shell lg:sticky lg:top-24">
          {cover && (
            <div className="relative aspect-[16/10] bg-sand">
              <Image
                src={cover.src}
                alt={`${property.name} — ${cover.alt}`}
                fill
                unoptimized
                sizes="(min-width: 1024px) 400px, 100vw"
                className="object-cover"
              />
            </div>
          )}
          <div className="p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">{property.type}</p>
            <h2 className="mt-1 font-display text-2xl text-ink">{property.name}</h2>
            <p className="text-sm text-ink-soft">
              {property.location.area}, {property.location.city}
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Check-in</dt>
                <dd className="mt-0.5 text-ink">{datesValid ? longDate(range.from) : "—"}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Check-out</dt>
                <dd className="mt-0.5 text-ink">{datesValid ? longDate(range.to) : "—"}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Guests</dt>
                <dd className="mt-0.5 text-ink">
                  {guests} {guests === 1 ? "guest" : "guests"}
                </dd>
              </div>
            </dl>

            {q ? (
              <PriceBreakdown quote={q} className="mt-5 border-t border-line pt-5" />
            ) : (
              <p className="mt-5 border-t border-line pt-5 text-sm text-ink-soft">
                Choose valid dates to see your total.
              </p>
            )}
            <p className="mt-4 rounded-xl bg-lagoon-tint px-4 py-3 text-xs leading-relaxed text-lagoon-dark">
              No payment now. Pay by GCash or bank transfer after the owner confirms.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
