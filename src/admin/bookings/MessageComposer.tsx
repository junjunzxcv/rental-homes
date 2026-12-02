"use client";

import { useState } from "react";
import { getProperty } from "@/data/properties";
import { useAdmin, type BusinessSettings } from "../store";
import type { DemoBooking, DemoGuest } from "../demoData";
import { Button, Field, inputClass, longDate, peso } from "../ui";
import { nightsOf } from "./shared";

type Template = "confirmation" | "payment" | "checkin";
const TEMPLATES: { id: Template; label: string }[] = [
  { id: "confirmation", label: "Confirmation" },
  { id: "payment", label: "Payment details" },
  { id: "checkin", label: "Check-in instructions" },
];

function compose(t: Template, b: DemoBooking, g: DemoGuest | undefined, s: BusinessSettings): { subject: string; body: string } {
  const p = getProperty(b.slug);
  const home = p?.name ?? b.slug;
  const first = g?.name.split(" ")[0] ?? "there";
  const n = nightsOf(b);
  const dates = `${longDate(b.checkIn)} to ${longDate(b.checkOut)} (${n} night${n === 1 ? "" : "s"})`;
  const sign = `Warmly,\n${s.businessName}\n${s.phone}`;
  if (t === "confirmation")
    return {
      subject: `Your stay at ${home} is confirmed — ${b.id}`,
      body: `Hi ${first},\n\nGreat news — your stay at ${home} is confirmed!\n\nDates: ${dates}\nGuests: ${b.guests}\nTotal: ${peso(b.total)}${b.promoCode ? ` (with promo ${b.promoCode})` : ""}\n\nWe'll send payment details next. Your dates are held for 24 hours while we wait for payment.\n\n${sign}`,
    };
  if (t === "payment")
    return {
      subject: `Payment details for booking ${b.id}`,
      body: `Hi ${first},\n\nTo secure your stay at ${home} (${dates}), please send ${peso(b.total)} using either option below:\n\nGCash\n  Name: ${s.gcashName}\n  Number: ${s.gcashNumber}\n\nBank transfer\n  Bank: ${s.bankName}\n  Account name: ${s.bankAccountName}\n  Account number: ${s.bankAccountNumber}\n\nPlease reply with a screenshot of your receipt and use ${b.id} as the reference. Thank you!\n\n${sign}`,
    };
  return {
    subject: `Check-in details for ${home}`,
    body: `Hi ${first},\n\nWe're excited to welcome you to ${home}!\n\nCheck-in: ${longDate(b.checkIn)}, from ${p?.checkIn ?? "2:00 PM"}\nCheck-out: ${longDate(b.checkOut)}, by ${p?.checkOut ?? "11:00 AM"}\nLocation: ${p ? `${p.location.area}, ${p.location.city}, ${p.location.province}` : ""}\nYour arrival window: ${b.arrival}\n\nOur caretaker will meet you at the gate and walk you through the house. Message us on ${s.phone} when you're about 30 minutes away.\n\n${sign}`,
  };
}

export default function MessageComposer({ booking, onBack }: { booking: DemoBooking; onBack: () => void }) {
  const { guestById, settings, toast } = useAdmin();
  const g = guestById(booking.guestId);
  const initial: Template = booking.status === "pending" || booking.status === "confirmed" ? (booking.status === "pending" ? "confirmation" : "payment") : "checkin";
  const [template, setTemplate] = useState<Template>(initial);
  const [draft, setDraft] = useState(() => compose(initial, booking, g, settings));

  const pick = (t: Template) => {
    setTemplate(t);
    setDraft(compose(t, booking, g, settings));
  };

  return (
    <div className="space-y-4">
      <button type="button" onClick={onBack} className="text-sm font-semibold text-emerald underline-offset-4 hover:underline">
        ← Back to booking
      </button>
      <div className="rounded-2xl border border-line bg-ivory/40 px-4 py-3 text-sm">
        <span className="text-ink-soft">To:</span> <span className="font-semibold text-night">{g?.name}</span> <span className="text-ink-soft">&lt;{g?.email}&gt;</span>
      </div>

      <div role="radiogroup" aria-label="Message template" className="flex flex-wrap gap-2">
        {TEMPLATES.map((t) => (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={template === t.id}
            onClick={() => pick(t.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${template === t.id ? "bg-night text-gold-light" : "border border-line bg-pearl text-ink-soft hover:border-gold hover:text-night"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <Field label="Subject">
        <input className={inputClass} value={draft.subject} onChange={(e) => setDraft({ ...draft, subject: e.target.value })} />
      </Field>
      <Field label="Message">
        <textarea className={`${inputClass} min-h-[320px] font-sans leading-relaxed`} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} />
      </Field>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-ink-soft">Demo only — nothing is actually sent.</p>
        <Button
          onClick={() => {
            toast(`Message sent to ${g?.name ?? "guest"} (demo)`);
            onBack();
          }}
          disabled={!draft.body.trim()}
        >
          Send (demo)
        </Button>
      </div>
    </div>
  );
}
