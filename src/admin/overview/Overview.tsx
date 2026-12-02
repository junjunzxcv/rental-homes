"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { format, parseISO } from "date-fns";
import { properties, getProperty } from "@/data/properties";
import { useAdmin } from "../store";
import { DEMO_TODAY, type DemoBooking } from "../demoData";
import { Button, Card, EmptyState, PageHeader, StatCard, StatusBadge, longDate, peso, shortDate } from "../ui";
import RevenueChart, { type MonthPoint } from "./RevenueChart";
import { EARNING, isoAdd, monthStart, nightsWithin, occupancy, pctChange, revenueForMonth, shiftMonth } from "./metrics";

const HOMES = properties.length;
const pct = (n: number) => `${Math.round(n * 100)}%`;
const deltaPct = (now: number, before: number) => {
  const c = pctChange(now, before);
  return { value: `${Math.abs(Math.round(c))}%`, positive: c >= 0 };
};
const homeName = (slug: string) => getProperty(slug)?.name ?? slug;

export default function Overview() {
  const { bookings, staff, guestById, updateBooking, toast } = useAdmin();
  const ownerFirst = (staff.find((s) => s.role === "Owner")?.name ?? "Maria").split(" ")[0];

  const stats = useMemo(() => {
    const thisMonth = monthStart(DEMO_TODAY);
    const revenueNow = revenueForMonth(bookings, thisMonth);
    const revenuePrev = revenueForMonth(bookings, shiftMonth(thisMonth, -1));

    const in30 = isoAdd(DEMO_TODAY, 30);
    const occNow = occupancy(bookings, DEMO_TODAY, in30, HOMES);
    const occPrev = occupancy(bookings, isoAdd(DEMO_TODAY, -30), DEMO_TODAY, HOMES);

    const active = (b: DemoBooking) => EARNING.includes(b.status);
    const in7 = isoAdd(DEMO_TODAY, 7);
    const ago7 = isoAdd(DEMO_TODAY, -7);
    const checkInsNext = bookings.filter((b) => active(b) && b.checkIn >= DEMO_TODAY && b.checkIn < in7).length;
    const checkInsPrev = bookings.filter((b) => active(b) && b.checkIn >= ago7 && b.checkIn < DEMO_TODAY).length;

    const pending = bookings.filter((b) => b.status === "pending");
    const newThisWeek = pending.filter((b) => b.createdAt > ago7).length;
    const ago14 = isoAdd(DEMO_TODAY, -14);
    const requestsThisWeek = bookings.filter((b) => b.createdAt > ago7 && b.createdAt <= DEMO_TODAY).length;
    const requestsLastWeek = bookings.filter((b) => b.createdAt > ago14 && b.createdAt <= ago7).length;

    return { revenueNow, revenuePrev, occNow, occPrev, checkInsNext, checkInsPrev, pending: pending.length, newThisWeek, requestsThisWeek, requestsLastWeek };
  }, [bookings]);

  const months = useMemo<MonthPoint[]>(() => {
    const first = "2026-07-01";
    return Array.from({ length: 7 }, (_, i) => {
      const m = shiftMonth(first, i);
      return { key: m, label: format(parseISO(m), "MMM"), value: revenueForMonth(bookings, m), current: m === monthStart(DEMO_TODAY) };
    });
  }, [bookings]);

  const homeOcc = useMemo(() => {
    const in30 = isoAdd(DEMO_TODAY, 30);
    return properties
      .map((p) => ({ slug: p.slug, name: p.name, city: p.location.city, value: occupancy(bookings, DEMO_TODAY, in30, 1, p.slug) }))
      .sort((a, b) => b.value - a.value);
  }, [bookings]);

  const topHome = useMemo(() => {
    // Best earner over the last 90 days and the coming month (check-in based).
    const from = isoAdd(DEMO_TODAY, -90);
    const to = isoAdd(DEMO_TODAY, 30);
    const ranked = properties.map((p) => {
      const list = bookings.filter((b) => b.slug === p.slug && EARNING.includes(b.status) && b.checkIn >= from && b.checkIn < to);
      return {
        property: p,
        revenue: list.reduce((s, b) => s + b.total, 0),
        stays: list.length,
        nights: list.reduce((s, b) => s + nightsWithin(b, from, to), 0),
      };
    });
    return ranked.sort((a, b) => b.revenue - a.revenue)[0];
  }, [bookings]);

  const days = useMemo(() => {
    const show = (b: DemoBooking) => !["cancelled", "declined"].includes(b.status);
    return Array.from({ length: 4 }, (_, i) => {
      const iso = isoAdd(DEMO_TODAY, i);
      return {
        iso,
        arrivals: bookings.filter((b) => show(b) && b.checkIn === iso),
        departures: bookings.filter((b) => show(b) && b.status !== "pending" && b.checkOut === iso),
      };
    });
  }, [bookings]);

  const pendingList = useMemo(
    () => bookings.filter((b) => b.status === "pending").sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4),
    [bookings],
  );

  const guestName = (b: DemoBooking) => guestById(b.guestId)?.name ?? "Guest";

  const checkIn = (b: DemoBooking) => {
    updateBooking(b.id, { status: "checked-in" });
    toast(`${guestName(b)} checked in at ${homeName(b.slug)}`);
  };
  const decide = (b: DemoBooking, approve: boolean) => {
    updateBooking(b.id, { status: approve ? "confirmed" : "declined" });
    toast(approve ? `Approved ${guestName(b)}'s stay at ${homeName(b.slug)}` : `Declined ${guestName(b)}'s request`, approve ? "success" : "info");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={longDate(DEMO_TODAY)}
        title={`Magandang hapon, ${ownerFirst}`}
        description="Here's how your homes are doing today — bookings, arrivals and anything waiting on you."
        actions={
          <>
            <Link href="/admin/calendar" className="inline-flex items-center rounded-full border border-line bg-pearl px-4 py-2 text-sm font-semibold text-night transition-colors hover:border-gold">
              Open calendar
            </Link>
            <Link href="/admin/bookings" className="inline-flex items-center rounded-full bg-emerald px-4 py-2 text-sm font-semibold text-pearl transition-colors hover:bg-emerald-dark">
              View bookings
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={`Revenue · ${format(parseISO(DEMO_TODAY), "MMMM")}`} value={peso(stats.revenueNow)} delta={deltaPct(stats.revenueNow, stats.revenuePrev)} hint="vs last month" />
        <StatCard label="Occupancy · next 30 days" value={pct(stats.occNow)} delta={deltaPct(stats.occNow, stats.occPrev)} hint={`vs ${pct(stats.occPrev)} last 30 days`} />
        <StatCard label="Check-ins · next 7 days" value={String(stats.checkInsNext)} delta={deltaPct(stats.checkInsNext, stats.checkInsPrev)} hint={`vs ${stats.checkInsPrev} past 7 days`} />
        <StatCard
          label="Pending requests"
          value={String(stats.pending)}
          delta={{ value: `${stats.newThisWeek} new`, positive: true }}
          hint={`${stats.requestsThisWeek} requests this week vs ${stats.requestsLastWeek} last week`}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card
          className="lg:col-span-2"
          title="Revenue"
          action={<span className="text-xs text-ink-soft">Jul 2026 – Jan 2027 · by check-in month</span>}
        >
          <RevenueChart data={months} />
        </Card>
        <Card title="Occupancy by home" action={<span className="text-xs text-ink-soft">Next 30 days</span>}>
          <ul className="space-y-4">
            {homeOcc.map((h) => (
              <li key={h.slug}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="truncate font-medium text-night">
                    {h.name} <span className="font-normal text-ink-soft">· {h.city}</span>
                  </span>
                  <span className="font-display text-lg text-night">{pct(h.value)}</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ivory" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(h.value * 100)} aria-label={`${h.name} occupancy`}>
                  <div className="h-full rounded-full bg-linear-to-r from-emerald to-emerald/70" style={{ width: pct(h.value) }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2" title="Today & next 3 days" action={<Link href="/admin/calendar" className="text-sm font-semibold text-emerald hover:text-gold">Calendar →</Link>}>
          <div className="space-y-5">
            {days.map((d, i) => (
              <div key={d.iso}>
                <p className="mb-2 flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                  {i === 0 && <span className="rounded-full bg-gold px-2 py-0.5 text-[0.6rem] text-night">Today</span>}
                  {format(parseISO(d.iso), "EEEE, MMM d")}
                </p>
                {d.arrivals.length + d.departures.length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-ink-soft">No arrivals or departures.</p>
                ) : (
                  <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-ivory/40">
                    {d.arrivals.map((b) => (
                      <MovementRow key={`a-${b.id}`} kind="arrival" b={b} guest={guestName(b)} time={b.arrival === "Not sure yet" ? `From ${getProperty(b.slug)?.checkIn ?? "2:00 PM"} · time TBC` : b.arrival}>
                        {(b.status === "confirmed" || b.status === "paid") && (
                          <Button variant="gold" className="px-3 py-1.5 text-xs" onClick={() => checkIn(b)}>
                            Mark checked in
                          </Button>
                        )}
                      </MovementRow>
                    ))}
                    {d.departures.map((b) => (
                      <MovementRow key={`d-${b.id}`} kind="departure" b={b} guest={guestName(b)} time={`By ${getProperty(b.slug)?.checkOut ?? "11:00 AM"}`} />
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card title="Needs your attention" action={<Link href="/admin/bookings" className="text-sm font-semibold text-emerald hover:text-gold">All →</Link>}>
            {pendingList.length === 0 ? (
              <EmptyState title="All caught up" body="No requests are waiting on you." />
            ) : (
              <ul className="space-y-3">
                {pendingList.map((b) => (
                  <li key={b.id} className="rounded-2xl border border-line bg-ivory/40 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-night">{guestName(b)}</p>
                        <p className="truncate text-xs text-ink-soft">
                          {homeName(b.slug)} · {shortDate(b.checkIn)} – {shortDate(b.checkOut)} · {b.guests} guests
                        </p>
                      </div>
                      <span className="shrink-0 font-display text-lg text-night">{peso(b.total)}</span>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button className="flex-1 px-3 py-1.5 text-xs" onClick={() => decide(b, true)} aria-label={`Approve ${guestName(b)}'s request`}>
                        Approve
                      </Button>
                      <Button variant="danger" className="flex-1 px-3 py-1.5 text-xs" onClick={() => decide(b, false)} aria-label={`Decline ${guestName(b)}'s request`}>
                        Decline
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <Link href="/admin/bookings" className="mt-4 block text-center text-sm font-semibold text-emerald hover:text-gold">
              Review all {stats.pending} requests
            </Link>
          </Card>

          {topHome && (
            <section className="overflow-hidden rounded-3xl border border-line bg-night text-pearl">
              <div className="relative aspect-[16/9]">
                <Image src={topHome.property.images[0].src} alt={topHome.property.name} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-night via-night/30 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-gold px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-night">Top performing home</span>
              </div>
              <div className="-mt-10 relative px-5 pb-5">
                <p className="font-display text-3xl">{topHome.property.name}</p>
                <p className="text-xs text-pearl/60">{topHome.property.location.city} · last 90 days</p>
                <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
                  {[
                    ["Revenue", peso(topHome.revenue)],
                    ["Stays", String(topHome.stays)],
                    ["Nights", String(topHome.nights)],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-2xl bg-pearl/5 px-2 py-2.5">
                      <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-gold">{k}</dt>
                      <dd className="mt-0.5 font-display text-lg text-pearl">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function MovementRow({ kind, b, guest, time, children }: { kind: "arrival" | "departure"; b: DemoBooking; guest: string; time: string; children?: React.ReactNode }) {
  const arrival = kind === "arrival";
  return (
    <li className="flex flex-wrap items-center gap-3 px-4 py-3">
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${arrival ? "bg-emerald-tint text-emerald" : "bg-gold-tint text-[#7a5a2b]"}`}
        aria-label={arrival ? "Arrival" : "Departure"}
        role="img"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {arrival ? <path d="M10 17l5-5-5-5M15 12H3M15 4h4a2 2 0 012 2v12a2 2 0 01-2 2h-4" /> : <path d="M14 17l5-5-5-5M19 12H7M9 4H5a2 2 0 00-2 2v12a2 2 0 002 2h4" />}
        </svg>
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-night">
          {guest} <span className="font-normal text-ink-soft">· {arrival ? "arriving" : "checking out"}</span>
        </p>
        <p className="truncate text-xs text-ink-soft">
          {homeName(b.slug)} · {time}
        </p>
      </div>
      <StatusBadge status={b.status} />
      {children}
    </li>
  );
}
