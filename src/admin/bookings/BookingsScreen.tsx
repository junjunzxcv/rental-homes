"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { properties } from "@/data/properties";
import { useAdmin } from "../store";
import { DEMO_TODAY, type BookingStatus, type DemoBooking } from "../demoData";
import { Button, EmptyState, PageHeader, StatusBadge, inputClass, peso, shortDate, statusLabel } from "../ui";
import { HomeThumb, homeName, nightsOf } from "./shared";
import { downloadCsv } from "./csv";
import BookingDrawer from "./BookingDrawer";

type Tab = "all" | "pending" | "confirmed" | "paid" | "checked-in" | "completed" | "closed";
const TABS: { id: Tab; label: string; match: (s: BookingStatus) => boolean }[] = [
  { id: "all", label: "All", match: () => true },
  { id: "pending", label: "New requests", match: (s) => s === "pending" },
  { id: "confirmed", label: "Confirmed", match: (s) => s === "confirmed" },
  { id: "paid", label: "Paid", match: (s) => s === "paid" },
  { id: "checked-in", label: "Checked in", match: (s) => s === "checked-in" },
  { id: "completed", label: "Completed", match: (s) => s === "completed" },
  { id: "closed", label: "Cancelled / Declined", match: (s) => s === "cancelled" || s === "declined" },
];
const toTab = (v: string | null): Tab => {
  if (v === "cancelled" || v === "declined") return "closed";
  return TABS.some((t) => t.id === v) ? (v as Tab) : "all";
};

type Sort = "upcoming" | "newest" | "checkin";
const PAGE = 25;

/** Default order: new requests pinned on top, then upcoming stays (soonest first), then past stays (latest first). */
function upcomingFirst(a: DemoBooking, b: DemoBooking) {
  const rank = (x: DemoBooking) => (x.status === "pending" ? 0 : x.checkIn >= DEMO_TODAY || x.status === "checked-in" ? 1 : 2);
  const ra = rank(a);
  const rb = rank(b);
  if (ra !== rb) return ra - rb;
  if (ra === 2) return b.checkIn.localeCompare(a.checkIn);
  return a.checkIn.localeCompare(b.checkIn);
}

export default function BookingsScreen() {
  const { bookings, guestById } = useAdmin();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const paramId = params.get("id");
  const paramStatus = params.get("status");
  const [tab, setTab] = useState<Tab>(toTab(paramStatus));
  const [openId, setOpenId] = useState<string | null>(paramId);
  // Follow the URL if it changes while this screen is open (e.g. a link from the guests drawer).
  const [seen, setSeen] = useState({ id: paramId, status: paramStatus });
  if (seen.id !== paramId || seen.status !== paramStatus) {
    setSeen({ id: paramId, status: paramStatus });
    if (paramId !== seen.id) setOpenId(paramId);
    if (paramStatus !== seen.status) setTab(toTab(paramStatus));
  }

  const [home, setHome] = useState("all");
  const [query, setQuery] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sort, setSort] = useState<Sort>("upcoming");
  const [limit, setLimit] = useState(PAGE);
  const resetPage = () => setLimit(PAGE);

  // Everything except the status tab, so tab counts reflect the other filters.
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bookings.filter((b) => {
      if (home !== "all" && b.slug !== home) return false;
      if (from && b.checkIn < from) return false;
      if (to && b.checkIn > to) return false;
      if (q) {
        const g = guestById(b.guestId);
        if (!b.id.toLowerCase().includes(q) && !(g?.name.toLowerCase().includes(q) ?? false)) return false;
      }
      return true;
    });
  }, [bookings, home, from, to, query, guestById]);

  const counts = useMemo(() => Object.fromEntries(TABS.map((t) => [t.id, filtered.filter((b) => t.match(b.status)).length])) as Record<Tab, number>, [filtered]);

  const rows = useMemo(() => {
    const match = TABS.find((t) => t.id === tab)!.match;
    const list = filtered.filter((b) => match(b.status));
    if (sort === "newest") return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id));
    if (sort === "checkin") return list.sort((a, b) => a.checkIn.localeCompare(b.checkIn));
    return list.sort(upcomingFirst);
  }, [filtered, tab, sort]);

  const setUrl = (next: { id?: string | null; status?: string | null }) => {
    const sp = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      if (v) sp.set(k, v);
      else sp.delete(k);
    }
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const openBooking = (id: string) => {
    setOpenId(id);
    setUrl({ id });
  };
  const closeBooking = () => {
    setOpenId(null);
    setUrl({ id: null });
  };
  const chooseTab = (t: Tab) => {
    setTab(t);
    resetPage();
    setUrl({ status: t === "all" ? null : t === "closed" ? "cancelled" : t });
  };

  const filtersActive = home !== "all" || query || from || to;
  const clearFilters = () => {
    setHome("all");
    setQuery("");
    setFrom("");
    setTo("");
    resetPage();
  };

  const exportCsv = () => {
    downloadCsv(
      `bookings-${DEMO_TODAY}.csv`,
      ["Booking ID", "Guest", "Email", "Phone", "City", "Home", "Check-in", "Check-out", "Nights", "Guests", "Subtotal", "Discount", "Promo code", "Cleaning fee", "Total", "Status", "Payment method", "Requested"],
      rows.map((b) => {
        const g = guestById(b.guestId);
        return [b.id, g?.name, g?.email, g?.phone, g?.city, homeName(b.slug), b.checkIn, b.checkOut, nightsOf(b), b.guests, b.subtotal, b.discount, b.promoCode, b.cleaningFee, b.total, statusLabel(b.status), b.paymentMethod, b.createdAt];
      }),
    );
  };

  const openBookingData = openId ? bookings.find((b) => b.id === openId) : undefined;
  const visible = rows.slice(0, limit);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Reservations"
        title="Booking requests"
        description="Approve new requests, record payments and keep every stay on track."
        actions={
          <Button variant="secondary" onClick={exportCsv} disabled={rows.length === 0}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Export CSV
          </Button>
        }
      />

      {/* Status tabs */}
      <div className="-mx-1 overflow-x-auto px-1" role="tablist" aria-label="Booking status">
        <div className="flex min-w-max gap-1 border-b border-line">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => chooseTab(t.id)}
                className={`relative -mb-px flex items-center gap-2 border-b-2 px-3.5 py-3 text-sm transition-colors ${active ? "border-gold font-semibold text-night" : "border-transparent text-ink-soft hover:text-night"}`}
              >
                {t.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-[0.68rem] font-semibold tabular-nums ${
                    t.id === "pending" && counts[t.id] > 0 ? "bg-gold text-night" : active ? "bg-night text-pearl" : "bg-ivory text-ink-soft ring-1 ring-line"
                  }`}
                >
                  {counts[t.id]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-3xl border border-line bg-pearl p-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.8fr_0.8fr_0.9fr]">
        <label className="block">
          <span className="sr-only">Search by guest name or booking ID</span>
          <input
            type="search"
            className={inputClass}
            placeholder="Search guest or booking ID…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              resetPage();
            }}
          />
        </label>
        <label className="block">
          <span className="sr-only">Home</span>
          <select
            className={inputClass}
            value={home}
            onChange={(e) => {
              setHome(e.target.value);
              resetPage();
            }}
          >
            <option value="all">All homes</option>
            {properties.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="sr-only">Check-in from</span>
          <input
            type="date"
            className={inputClass}
            value={from}
            max={to || undefined}
            aria-label="Check-in from"
            title="Check-in from"
            onChange={(e) => {
              setFrom(e.target.value);
              resetPage();
            }}
          />
        </label>
        <label className="block">
          <span className="sr-only">Check-in to</span>
          <input
            type="date"
            className={inputClass}
            value={to}
            min={from || undefined}
            aria-label="Check-in to"
            title="Check-in to"
            onChange={(e) => {
              setTo(e.target.value);
              resetPage();
            }}
          />
        </label>
        <label className="block">
          <span className="sr-only">Sort</span>
          <select className={inputClass} value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="upcoming">Sort: Upcoming first</option>
            <option value="newest">Sort: Newest request</option>
            <option value="checkin">Sort: Check-in date</option>
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-ink-soft">
        <p aria-live="polite">
          Showing <span className="font-semibold text-night">{Math.min(limit, rows.length)}</span> of {rows.length} booking{rows.length === 1 ? "" : "s"}
        </p>
        {filtersActive && (
          <button type="button" onClick={clearFilters} className="font-semibold text-emerald underline-offset-4 hover:underline">
            Clear filters
          </button>
        )}
      </div>

      {rows.length === 0 ? (
        <EmptyState title="No bookings match" body="Try another status tab or clear the filters." />
      ) : (
        <div className="overflow-hidden rounded-3xl border border-line bg-pearl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-ivory/70 text-[0.65rem] uppercase tracking-[0.18em] text-ink-soft">
                  <th scope="col" className="px-5 py-3 font-semibold">ID</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Guest</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Home</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Dates</th>
                  <th scope="col" className="px-3 py-3 text-center font-semibold">Guests</th>
                  <th scope="col" className="px-3 py-3 text-right font-semibold">Total</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-5 py-3 text-right font-semibold">Requested</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((b) => {
                  const g = guestById(b.guestId);
                  const n = nightsOf(b);
                  return (
                    <tr
                      key={b.id}
                      onClick={() => openBooking(b.id)}
                      className={`cursor-pointer border-b border-line/70 transition-colors last:border-0 hover:bg-gold-tint/40 ${b.status === "pending" ? "bg-gold-tint/25" : ""}`}
                    >
                      <td className="px-5 py-3.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openBooking(b.id);
                          }}
                          className="font-mono text-xs font-semibold text-emerald underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-gold"
                          aria-label={`Open booking ${b.id}`}
                        >
                          {b.id}
                        </button>
                      </td>
                      <td className="px-3 py-3.5">
                        <p className="font-semibold text-night">{g?.name ?? "Unknown guest"}</p>
                        <p className="text-xs text-ink-soft">{g?.city}</p>
                      </td>
                      <td className="px-3 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <HomeThumb slug={b.slug} size={36} />
                          <span className="text-night">{homeName(b.slug)}</span>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5">
                        <p className="text-night">
                          {shortDate(b.checkIn)} – {shortDate(b.checkOut)}
                        </p>
                        <p className="text-xs text-ink-soft">
                          {n} night{n === 1 ? "" : "s"}
                        </p>
                      </td>
                      <td className="px-3 py-3.5 text-center tabular-nums text-night">{b.guests}</td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-right font-display text-lg text-night tabular-nums">{peso(b.total)}</td>
                      <td className="px-3 py-3.5">
                        <StatusBadge status={b.status} />
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right text-xs text-ink-soft">{shortDate(b.createdAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {rows.length > limit && (
            <div className="flex justify-center border-t border-line bg-ivory/50 p-4">
              <Button variant="secondary" onClick={() => setLimit((l) => l + PAGE)}>
                Show {Math.min(PAGE, rows.length - limit)} more
              </Button>
            </div>
          )}
        </div>
      )}

      <BookingDrawer booking={openBookingData} onClose={closeBooking} />
    </div>
  );
}
