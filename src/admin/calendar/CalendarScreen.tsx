"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useMemo, useState, type FormEvent } from "react";
import { differenceInCalendarDays, format, getDaysInMonth, isWeekend, parseISO } from "date-fns";
import { properties, getProperty } from "@/data/properties";
import { useAdmin } from "../store";
import { DEMO_TODAY, type BookingStatus, type DemoBlock, type DemoBooking } from "../demoData";
import { Button, Drawer, Field, PageHeader, STATUS_BAR, StatusBadge, inputClass, longDate, peso, statusLabel } from "../ui";
import { OCCUPYING, isoAdd, monthStart, nightsWithin, shiftMonth } from "../overview/metrics";

/** Width of one day column in px. */
const DAY_W = 44;
const ROW_H = "h-16";
/** Text color that reads well on each STATUS_BAR fill. */
const BAR_TEXT: Record<BookingStatus, string> = {
  pending: "text-night",
  confirmed: "text-pearl",
  paid: "text-pearl",
  "checked-in": "text-gold-light",
  completed: "text-night",
  cancelled: "text-pearl",
  declined: "text-pearl",
};
const HATCH = { backgroundImage: "repeating-linear-gradient(135deg, rgba(95,103,99,0.22) 0 5px, transparent 5px 11px)" };
const nights = (from: string, to: string) => differenceInCalendarDays(parseISO(to), parseISO(from));

interface Span { left: number; width: number; clipStart: boolean; clipEnd: boolean }

/** Position a [start, end) range on a month track. Bars start and end mid-day, like hotel turnovers. */
function place(start: string, end: string, first: string, next: string, days: number): Span | null {
  if (end <= first || start >= next) return null;
  const clipStart = start < first;
  const clipEnd = end > next;
  const l = clipStart ? 0 : (nights(first, start) + 0.5) * DAY_W + 2;
  const r = clipEnd ? days * DAY_W : (nights(first, end) + 0.5) * DAY_W - 2;
  return { left: l, width: Math.max(r - l, 14), clipStart, clipEnd };
}

export default function CalendarScreen() {
  const { bookings, blocks, guestById, addBlock, removeBlock, toast } = useAdmin();
  const [month, setMonth] = useState(() => monthStart(DEMO_TODAY));
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [blockId, setBlockId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const first = month;
  const next = shiftMonth(month, 1);
  const dayCount = getDaysInMonth(parseISO(first));
  const days = useMemo(() => Array.from({ length: dayCount }, (_, i) => isoAdd(first, i)), [first, dayCount]);

  const visible = useMemo(() => bookings.filter((b) => OCCUPYING.includes(b.status) && b.checkOut > first && b.checkIn < next), [bookings, first, next]);
  const visibleBlocks = useMemo(() => blocks.filter((b) => b.end > first && b.start < next), [blocks, first, next]);

  const booking = bookingId ? bookings.find((b) => b.id === bookingId) : undefined;
  const block = blockId ? blocks.find((b) => b.id === blockId) : undefined;
  const closeBooking = useCallback(() => setBookingId(null), []);
  const closeBlock = useCallback(() => setBlockId(null), []);
  const closeForm = useCallback(() => setFormOpen(false), []);

  const guestName = (b: DemoBooking) => guestById(b.guestId)?.name ?? "Guest";
  const trackWidth = dayCount * DAY_W;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Availability"
        title="Calendar"
        description="Every home at a glance. Tap a stay for details, or block dates for maintenance and personal use."
        actions={
          <Button variant="gold" onClick={() => setFormOpen(true)}>
            <span aria-hidden="true">＋</span> Block dates
          </Button>
        }
      />

      <section className="overflow-hidden rounded-3xl border border-line bg-pearl shadow-[0_20px_40px_-36px_rgba(12,21,20,0.35)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-4 sm:px-6">
          <h2 className="font-display text-3xl text-night" aria-live="polite">
            {format(parseISO(first), "MMMM")} <span className="text-gold">{format(parseISO(first), "yyyy")}</span>
          </h2>
          <div className="flex items-center gap-2">
            <Button variant="secondary" className="h-9 w-9 px-0" aria-label="Previous month" onClick={() => setMonth((m) => shiftMonth(m, -1))}>
              ‹
            </Button>
            <Button variant="secondary" className="h-9 px-4" onClick={() => setMonth(monthStart(DEMO_TODAY))} disabled={month === monthStart(DEMO_TODAY)}>
              Today
            </Button>
            <Button variant="secondary" className="h-9 w-9 px-0" aria-label="Next month" onClick={() => setMonth((m) => shiftMonth(m, 1))}>
              ›
            </Button>
          </div>
        </div>

        <div className="max-h-[75vh] overflow-auto" role="region" aria-label="Booking timeline" tabIndex={0}>
          <div style={{ width: `calc(var(--home-col) + ${trackWidth}px)` }} className="[--home-col:8.5rem] sm:[--home-col:13rem]">
            {/* Header */}
            <div className="sticky top-0 z-20 flex border-b border-line bg-pearl/95 backdrop-blur">
              <div className="sticky left-0 z-10 flex w-(--home-col) shrink-0 items-end border-r border-line bg-pearl px-3 pb-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ink-soft sm:px-4">
                Home
              </div>
              {days.map((d) => {
                const date = parseISO(d);
                const today = d === DEMO_TODAY;
                return (
                  <div
                    key={d}
                    style={{ width: DAY_W }}
                    className={`flex shrink-0 flex-col items-center border-l border-line/60 py-2 ${isWeekend(date) ? "bg-gold-tint/50" : ""} ${today ? "bg-gold/15" : ""}`}
                  >
                    <span className={`text-[0.6rem] font-semibold uppercase ${today ? "text-gold" : "text-ink-soft"}`}>{format(date, "EEEEE")}</span>
                    <span className={`mt-0.5 flex h-7 w-7 items-center justify-center rounded-full font-display text-base ${today ? "bg-gold text-night" : "text-night"}`}>
                      {format(date, "d")}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Rows */}
            {properties.map((p) => {
              const rowBookings = visible.filter((b) => b.slug === p.slug);
              const rowBlocks = visibleBlocks.filter((b) => b.slug === p.slug);
              const booked = rowBookings.filter((b) => b.status !== "pending").reduce((s, b) => s + nightsWithin(b, first, next), 0);
              return (
                <div key={p.slug} className="flex border-b border-line last:border-b-0">
                  <div className={`sticky left-0 z-10 flex w-(--home-col) shrink-0 items-center gap-3 border-r border-line bg-pearl px-3 sm:px-4 ${ROW_H}`}>
                    <div className="relative hidden h-10 w-10 shrink-0 overflow-hidden rounded-xl sm:block">
                      <Image src={p.images[0].src} alt="" fill sizes="40px" className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-night">{p.name}</p>
                      <p className="truncate text-[0.68rem] text-ink-soft">
                        {p.location.city} · {Math.round((booked / dayCount) * 100)}% booked
                      </p>
                    </div>
                  </div>
                  <div className={`relative shrink-0 ${ROW_H}`} style={{ width: trackWidth }}>
                    <div className="absolute inset-0 flex" aria-hidden="true">
                      {days.map((d) => (
                        <div
                          key={d}
                          style={{ width: DAY_W }}
                          className={`h-full shrink-0 border-l border-line/60 ${isWeekend(parseISO(d)) ? "bg-gold-tint/40" : ""} ${d === DEMO_TODAY ? "bg-gold/15" : ""}`}
                        />
                      ))}
                    </div>
                    {days.includes(DEMO_TODAY) && (
                      <div className="pointer-events-none absolute inset-y-0 w-px bg-gold" style={{ left: (nights(first, DEMO_TODAY) + 0.5) * DAY_W }} aria-hidden="true" />
                    )}

                    {rowBlocks.map((bl) => {
                      const s = place(bl.start, bl.end, first, next, dayCount);
                      if (!s) return null;
                      return (
                        <button
                          key={bl.id}
                          type="button"
                          onClick={() => setBlockId(bl.id)}
                          aria-label={`Blocked ${longDate(bl.start)} to ${longDate(bl.end)}: ${bl.reason}`}
                          title={`Blocked · ${bl.reason}`}
                          style={{ left: s.left, width: s.width, ...HATCH }}
                          className={`absolute top-1/2 flex h-9 -translate-y-1/2 items-center overflow-hidden border border-dashed border-ink-soft/50 bg-pearl px-2.5 text-left text-xs font-semibold text-ink-soft transition hover:border-night hover:text-night focus-visible:outline-2 focus-visible:outline-gold ${
                            s.clipStart ? "rounded-l-none" : "rounded-l-full"
                          } ${s.clipEnd ? "rounded-r-none" : "rounded-r-full"}`}
                        >
                          <span className="truncate">{bl.reason}</span>
                        </button>
                      );
                    })}

                    {rowBookings.map((b) => {
                      const s = place(b.checkIn, b.checkOut, first, next, dayCount);
                      if (!s) return null;
                      const name = guestName(b);
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setBookingId(b.id)}
                          aria-label={`${name}, ${p.name}, ${longDate(b.checkIn)} to ${longDate(b.checkOut)}, ${statusLabel(b.status)}`}
                          title={`${name} · ${statusLabel(b.status)}`}
                          style={{ left: s.left, width: s.width }}
                          className={`absolute top-1/2 flex h-9 -translate-y-1/2 items-center gap-1.5 overflow-hidden px-2.5 text-left text-xs font-semibold shadow-sm transition hover:brightness-110 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${STATUS_BAR[b.status]} ${BAR_TEXT[b.status]} ${
                            s.clipStart ? "rounded-l-none" : "rounded-l-full"
                          } ${s.clipEnd ? "rounded-r-none" : "rounded-r-full"} ${b.status === "pending" ? "ring-2 ring-gold/40 ring-offset-1 ring-offset-pearl" : ""}`}
                        >
                          {s.clipStart && <span aria-hidden="true">‹</span>}
                          <span className="truncate">{name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <Legend />
      </section>

      <BookingDrawer booking={booking} guest={booking ? guestById(booking.guestId) : undefined} onClose={closeBooking} />

      <Drawer
        open={!!block}
        onClose={closeBlock}
        title="Blocked dates"
        footer={
          block && (
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={closeBlock}>
                Keep blocked
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  removeBlock(block.id);
                  toast(`${getProperty(block.slug)?.name ?? "Home"} is open again for ${format(parseISO(block.start), "MMM d")} – ${format(parseISO(block.end), "MMM d")}`);
                  closeBlock();
                }}
              >
                Unblock dates
              </Button>
            </div>
          )
        }
      >
        {block && <BlockDetails block={block} />}
      </Drawer>

      <BlockForm
        open={formOpen}
        onClose={closeForm}
        bookings={bookings}
        onSubmit={(blk) => {
          addBlock(blk);
          toast(`Blocked ${getProperty(blk.slug)?.name ?? "home"} · ${format(parseISO(blk.start), "MMM d")} – ${format(parseISO(blk.end), "MMM d")}`);
          setMonth(monthStart(blk.start));
          closeForm();
        }}
      />
    </div>
  );
}

function Legend() {
  const items: BookingStatus[] = ["pending", "confirmed", "paid", "checked-in", "completed"];
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line bg-ivory/50 px-4 py-4 text-xs text-ink-soft sm:px-6">
      {items.map((s) => (
        <span key={s} className="inline-flex items-center gap-2">
          <span className={`h-3 w-6 rounded-full ${STATUS_BAR[s]}`} aria-hidden="true" />
          {statusLabel(s)}
        </span>
      ))}
      <span className="inline-flex items-center gap-2">
        <span className="h-3 w-6 rounded-full border border-dashed border-ink-soft/50 bg-pearl" style={HATCH} aria-hidden="true" />
        Blocked
      </span>
      <span className="inline-flex items-center gap-2">
        <span className="h-3 w-3 rounded-sm bg-gold-tint" aria-hidden="true" />
        Weekend
      </span>
      <span className="inline-flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-gold" aria-hidden="true" />
        Today
      </span>
    </div>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">{label}</dt>
      <dd className="mt-1 text-sm text-night">{children}</dd>
    </div>
  );
}

function BookingDrawer({ booking, guest, onClose }: { booking?: DemoBooking; guest?: { name: string; email: string; phone: string; city: string }; onClose: () => void }) {
  const home = booking ? getProperty(booking.slug) : undefined;
  return (
    <Drawer
      open={!!booking}
      onClose={onClose}
      title={booking ? `Booking ${booking.id}` : "Booking"}
      footer={
        booking && (
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
            <Link
              href={`/admin/bookings?id=${encodeURIComponent(booking.id)}`}
              className="inline-flex items-center justify-center rounded-full bg-emerald px-4 py-2 text-sm font-semibold text-pearl transition-colors hover:bg-emerald-dark"
            >
              Open in bookings →
            </Link>
          </div>
        )
      }
    >
      {booking && (
        <div className="space-y-6">
          {home && (
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-2xl">
                <Image src={home.images[0].src} alt={home.name} fill sizes="80px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-2xl leading-tight text-night">{home.name}</p>
                <p className="text-xs text-ink-soft">{home.location.city}</p>
              </div>
              <div className="ml-auto">
                <StatusBadge status={booking.status} />
              </div>
            </div>
          )}
          <div className="rounded-2xl border border-line bg-ivory/50 p-4">
            <p className="font-semibold text-night">{guest?.name ?? "Guest"}</p>
            {guest && (
              <p className="mt-0.5 text-xs text-ink-soft">
                {guest.email} · {guest.phone} · {guest.city}
              </p>
            )}
          </div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-5">
            <Detail label="Check-in">{longDate(booking.checkIn)}</Detail>
            <Detail label="Check-out">{longDate(booking.checkOut)}</Detail>
            <Detail label="Nights">{nights(booking.checkIn, booking.checkOut)}</Detail>
            <Detail label="Guests">{booking.guests}</Detail>
            <Detail label="Arrival">{booking.arrival}</Detail>
            <Detail label="Payment">{booking.paymentMethod ?? "Not yet paid"}</Detail>
          </dl>
          <div className="space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between text-ink-soft">
              <span>Stay</span>
              <span>{peso(booking.subtotal)}</span>
            </div>
            {booking.discount > 0 && (
              <div className="flex justify-between text-emerald">
                <span>Discount{booking.promoCode ? ` (${booking.promoCode})` : ""}</span>
                <span>−{peso(booking.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-ink-soft">
              <span>Cleaning fee</span>
              <span>{peso(booking.cleaningFee)}</span>
            </div>
            <div className="flex items-baseline justify-between border-t border-line pt-2">
              <span className="font-semibold text-night">Total</span>
              <span className="font-display text-2xl text-night">{peso(booking.total)}</span>
            </div>
          </div>
          {booking.notes && (
            <div>
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">Guest note</p>
              <p className="mt-1 rounded-2xl bg-gold-tint/60 p-3 text-sm italic text-night">“{booking.notes}”</p>
            </div>
          )}
        </div>
      )}
    </Drawer>
  );
}

function BlockDetails({ block }: { block: DemoBlock }) {
  const home = getProperty(block.slug);
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-dashed border-ink-soft/40 p-4" style={HATCH}>
        <p className="font-display text-2xl text-night">{block.reason}</p>
        <p className="text-sm text-ink-soft">{home?.name}</p>
      </div>
      <dl className="grid grid-cols-2 gap-4">
        <Detail label="From">{longDate(block.start)}</Detail>
        <Detail label="Reopens">{longDate(block.end)}</Detail>
        <Detail label="Nights blocked">{nights(block.start, block.end)}</Detail>
      </dl>
      <p className="text-sm text-ink-soft">Guests can’t request these dates on the website while they’re blocked. Unblock to open them up again.</p>
    </div>
  );
}

function BlockForm({ open, onClose, onSubmit, bookings }: { open: boolean; onClose: () => void; onSubmit: (b: Omit<DemoBlock, "id">) => void; bookings: DemoBooking[] }) {
  const [slug, setSlug] = useState(properties[0].slug);
  const [start, setStart] = useState(DEMO_TODAY);
  const [end, setEnd] = useState(isoAdd(DEMO_TODAY, 2));
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!start || !end || end <= start) return setError("The end date must be after the start date.");
    const clash = bookings.find((b) => b.slug === slug && OCCUPYING.includes(b.status) && b.checkIn < end && b.checkOut > start);
    if (clash) return setError(`These dates overlap booking ${clash.id} (${format(parseISO(clash.checkIn), "MMM d")} – ${format(parseISO(clash.checkOut), "MMM d")}).`);
    setError(null);
    onSubmit({ slug, start, end, reason: reason.trim() || "Blocked by owner" });
    setReason("");
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Block dates"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="block-form">
            Block dates
          </Button>
        </div>
      }
    >
      <form id="block-form" onSubmit={submit} className="space-y-5">
        <Field label="Home">
          <select className={inputClass} value={slug} onChange={(e) => setSlug(e.target.value)}>
            {properties.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name} · {p.location.city}
              </option>
            ))}
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Start">
            <input
              type="date"
              className={inputClass}
              value={start}
              onChange={(e) => {
                setStart(e.target.value);
                if (end <= e.target.value) setEnd(isoAdd(e.target.value, 1));
              }}
              required
            />
          </Field>
          <Field label="End" hint="Guests can check in again on this day.">
            <input type="date" className={inputClass} value={end} min={start ? isoAdd(start, 1) : undefined} onChange={(e) => setEnd(e.target.value)} required />
          </Field>
        </div>
        <Field label="Reason" hint="Only you and your team see this.">
          <input className={inputClass} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Aircon servicing, family visit" />
        </Field>
        {error && (
          <p role="alert" className="rounded-xl bg-[#f6e6e2] px-3 py-2 text-sm text-[#9b3d2c]">
            {error}
          </p>
        )}
      </form>
    </Drawer>
  );
}
