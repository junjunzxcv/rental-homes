"use client";

import { useState } from "react";
import { getProperty } from "@/data/properties";
import { useAdmin } from "../store";
import type { BookingStatus, DemoBooking } from "../demoData";
import { Button, Drawer, Field, StatusBadge, inputClass, longDate, peso, shortDate } from "../ui";
import { ACTIVE_STATUSES, HomeThumb, homeName, nightsOf } from "./shared";
import MessageComposer from "./MessageComposer";

type Mode = "view" | "decline" | "pay" | "cancel" | "message";

/** Keyed by booking id so local UI state (mode, reason) resets when a different booking opens. */
export default function BookingDrawer({ booking, onClose }: { booking: DemoBooking | undefined; onClose: () => void }) {
  if (!booking) return null;
  return <BookingDetail key={booking.id} booking={booking} onClose={onClose} />;
}

/** Decline reasons live only in this session (the demo data has no field for them). */
const declineReasons = new Map<string, string>();

function BookingDetail({ booking: b, onClose }: { booking: DemoBooking; onClose: () => void }) {
  const { guestById, updateBooking, toast } = useAdmin();
  const [mode, setMode] = useState<Mode>("view");
  const [reason, setReason] = useState("");
  const [method, setMethod] = useState<"GCash" | "Bank transfer">("GCash");
  const g = guestById(b.guestId);
  const p = getProperty(b.slug);
  const n = nightsOf(b);
  const first = g?.name.split(" ")[0] ?? "the guest";

  const act = (status: BookingStatus, message: string, extra: Partial<DemoBooking> = {}) => {
    updateBooking(b.id, { status, ...extra });
    toast(message, status === "cancelled" || status === "declined" ? "info" : "success");
    setMode("view");
  };

  const footer = (() => {
    if (mode === "message") return null;
    if (mode === "decline")
      return (
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="ghost" onClick={() => setMode("view")}>Back</Button>
          <Button
            variant="danger"
            onClick={() => {
              if (reason.trim()) declineReasons.set(b.id, reason.trim());
              act("declined", `Request ${b.id} declined — ${first} has been notified`);
            }}
          >
            Decline request
          </Button>
        </div>
      );
    if (mode === "pay")
      return (
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="ghost" onClick={() => setMode("view")}>Back</Button>
          <Button onClick={() => act("paid", `${b.id} marked as paid via ${method}`, { paymentMethod: method })}>Confirm payment</Button>
        </div>
      );
    if (mode === "cancel")
      return (
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="ghost" onClick={() => setMode("view")}>Keep booking</Button>
          <Button variant="danger" onClick={() => act("cancelled", `Booking ${b.id} cancelled`)}>Yes, cancel booking</Button>
        </div>
      );
    return (
      <div className="flex flex-wrap items-center gap-2">
        {b.status === "pending" && (
          <>
            <Button onClick={() => act("confirmed", `Request ${b.id} approved — dates are now held for ${first}`)}>Approve</Button>
            <Button variant="danger" onClick={() => setMode("decline")}>Decline</Button>
          </>
        )}
        {b.status === "confirmed" && <Button onClick={() => setMode("pay")}>Mark as paid</Button>}
        {b.status === "paid" && <Button onClick={() => act("checked-in", `${g?.name ?? "Guest"} checked in at ${homeName(b.slug)}`)}>Check in</Button>}
        {b.status === "checked-in" && <Button onClick={() => act("completed", `Stay ${b.id} completed — checked out`)}>Check out</Button>}
        <Button variant="secondary" onClick={() => setMode("message")}>Message guest</Button>
        {ACTIVE_STATUSES.includes(b.status) && b.status !== "pending" && (
          <Button variant="ghost" className="ml-auto text-[#9b3d2c]" onClick={() => setMode("cancel")}>Cancel booking</Button>
        )}
      </div>
    );
  })();

  return (
    <Drawer open onClose={onClose} title={mode === "message" ? `Message ${first}` : `Booking ${b.id}`} footer={footer}>
      {mode === "message" ? (
        <MessageComposer booking={b} onBack={() => setMode("view")} />
      ) : (
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start gap-4">
            <HomeThumb slug={b.slug} size={64} />
            <div className="min-w-0 flex-1">
              <StatusBadge status={b.status} />
              <p className="mt-1.5 font-display text-2xl leading-tight text-night">{homeName(b.slug)}</p>
              <p className="text-xs text-ink-soft">{p ? `${p.location.area}, ${p.location.city}` : ""}</p>
            </div>
            <p className="text-right font-display text-3xl text-night">{peso(b.total)}</p>
          </div>

          {mode === "decline" && (
            <div className="rounded-2xl border border-[#9b3d2c]/25 bg-[#f6e6e2]/50 p-4">
              <Field label="Reason (optional)" hint={`Shared with ${first} in the decline message.`}>
                <textarea
                  className={`${inputClass} min-h-24`}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="e.g. Sorry, the home is under maintenance on those dates."
                  autoFocus
                />
              </Field>
            </div>
          )}

          {mode === "pay" && (
            <fieldset className="rounded-2xl border border-emerald/20 bg-emerald-tint/60 p-4">
              <legend className="px-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-night">Payment received via</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(["GCash", "Bank transfer"] as const).map((m) => (
                  <label
                    key={m}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-sm transition-colors ${method === m ? "border-emerald bg-pearl font-semibold text-night" : "border-line bg-pearl/60 text-ink-soft"}`}
                  >
                    <input type="radio" name="method" value={m} checked={method === m} onChange={() => setMethod(m)} className="accent-emerald" />
                    {m}
                  </label>
                ))}
              </div>
              <p className="mt-2 text-xs text-ink-soft">Amount: {peso(b.total)}</p>
            </fieldset>
          )}

          {mode === "cancel" && (
            <div role="alert" className="rounded-2xl border border-[#9b3d2c]/25 bg-[#f6e6e2]/60 p-4 text-sm text-[#7a2f22]">
              <p className="font-semibold">Cancel this booking?</p>
              <p className="mt-1">
                {shortDate(b.checkIn)} – {shortDate(b.checkOut)} will open up on the calendar again. {b.status === "paid" ? "Remember to arrange the refund with the guest." : ""}
              </p>
            </div>
          )}

          {b.status === "declined" && declineReasons.get(b.id) && (
            <p className="rounded-2xl bg-[#f6e6e2]/60 p-3 text-sm text-[#7a2f22]">Decline reason: {declineReasons.get(b.id)}</p>
          )}

          <Timeline booking={b} />

          <Section title="Guest">
            <p className="font-semibold text-night">{g?.name ?? "Unknown guest"}</p>
            {g && (
              <dl className="mt-2 space-y-1.5 text-sm">
                <Row label="Email"><a href={`mailto:${g.email}`} className="text-emerald underline-offset-4 hover:underline">{g.email}</a></Row>
                <Row label="Phone"><a href={`tel:${g.phone.replace(/\s/g, "")}`} className="text-emerald underline-offset-4 hover:underline">{g.phone}</a></Row>
                <Row label="City">{g.city}</Row>
              </dl>
            )}
          </Section>

          <Section title="Stay">
            <dl className="space-y-1.5 text-sm">
              <Row label="Check-in">{longDate(b.checkIn)}{p ? ` · from ${p.checkIn}` : ""}</Row>
              <Row label="Check-out">{longDate(b.checkOut)}{p ? ` · by ${p.checkOut}` : ""}</Row>
              <Row label="Nights">{n}</Row>
              <Row label="Guests">{b.guests}</Row>
              <Row label="Arrival time">{b.arrival}</Row>
              <Row label="Requested">{longDate(b.createdAt)}</Row>
            </dl>
            {b.notes && (
              <blockquote className="mt-3 rounded-2xl border-l-2 border-gold bg-gold-tint/50 px-4 py-3 text-sm italic text-night">&ldquo;{b.notes}&rdquo;</blockquote>
            )}
          </Section>

          <Section title="Price">
            <dl className="space-y-1.5 text-sm">
              <Row label={`${n} night${n === 1 ? "" : "s"}`}>{peso(b.subtotal)}</Row>
              {b.discount > 0 && (
                <Row label={b.promoCode ? `Discount · ${b.promoCode}` : "Discount"}>
                  <span className="text-emerald">−{peso(b.discount)}</span>
                </Row>
              )}
              <Row label="Cleaning fee">{peso(b.cleaningFee)}</Row>
            </dl>
            <div className="mt-3 flex items-baseline justify-between border-t border-line pt-3">
              <span className="text-sm font-semibold text-night">Total</span>
              <span className="font-display text-2xl text-night">{peso(b.total)}</span>
            </div>
            <p className="mt-2 text-xs text-ink-soft">
              Payment method: <span className="font-semibold text-night">{b.paymentMethod ?? "Not paid yet"}</span>
            </p>
          </Section>
        </div>
      )}
    </Drawer>
  );
}

const STEPS: { label: string; reached: BookingStatus[] }[] = [
  { label: "Requested", reached: ["pending", "confirmed", "paid", "checked-in", "completed", "cancelled", "declined"] },
  { label: "Confirmed", reached: ["confirmed", "paid", "checked-in", "completed"] },
  { label: "Paid", reached: ["paid", "checked-in", "completed"] },
  { label: "Checked in", reached: ["checked-in", "completed"] },
];

function Timeline({ booking: b }: { booking: DemoBooking }) {
  const closed = b.status === "cancelled" || b.status === "declined";
  const steps = closed ? [STEPS[0], { label: b.status === "cancelled" ? "Cancelled" : "Declined", reached: [b.status] }] : STEPS;
  const sub = (label: string) =>
    label === "Requested" ? shortDate(b.createdAt) : label === "Checked in" ? shortDate(b.checkIn) : label === "Paid" && b.paymentMethod ? b.paymentMethod : "";
  return (
    <ol className="flex items-start" aria-label="Booking progress">
      {steps.map((s, i) => {
        const done = s.reached.includes(b.status);
        const bad = closed && i === steps.length - 1;
        return (
          <li key={s.label} className="relative flex flex-1 flex-col items-center text-center">
            {i > 0 && <span className={`absolute right-1/2 top-3 h-px w-full ${done ? (bad ? "bg-[#9b3d2c]/40" : "bg-emerald") : "bg-line"}`} aria-hidden="true" />}
            <span
              className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full text-[0.65rem] font-bold ring-4 ring-pearl ${
                bad ? "bg-[#9b3d2c] text-pearl" : done ? "bg-emerald text-pearl" : "border border-line bg-ivory text-ink-soft"
              }`}
            >
              {bad ? "✕" : done ? "✓" : i + 1}
            </span>
            <span className={`mt-1.5 text-[0.7rem] font-semibold ${done ? "text-night" : "text-ink-soft"}`}>
              {s.label}
              <span className="sr-only">{done ? " (done)" : " (not yet)"}</span>
            </span>
            {done && sub(s.label) && <span className="text-[0.65rem] text-ink-soft">{sub(s.label)}</span>}
          </li>
        );
      })}
    </ol>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-ivory/40 p-4">
      <h3 className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold">{title}</h3>
      {children}
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-ink-soft">{label}</dt>
      <dd className="text-right text-night">{children}</dd>
    </div>
  );
}
