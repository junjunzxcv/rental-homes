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

