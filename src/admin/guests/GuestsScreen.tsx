"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useAdmin } from "../store";
import { DEMO_TODAY, type DemoBooking, type DemoGuest } from "../demoData";
import { Button, Drawer, EmptyState, PageHeader, StatCard, StatusBadge, inputClass, longDate, peso, shortDate } from "../ui";
import { Avatar, HomeThumb, STAY_STATUSES, homeName, nightsOf } from "../bookings/shared";

type Tag = "Repeat guest" | "VIP" | "Upcoming";
const TAGS: Tag[] = ["Repeat guest", "VIP", "Upcoming"];
const TAG_STYLE: Record<Tag, string> = {
  "Repeat guest": "bg-emerald-tint text-emerald ring-emerald/25",
  VIP: "bg-night text-gold-light ring-night",
  Upcoming: "bg-gold-tint text-[#7a5a2b] ring-gold/40",
};

interface GuestRow {
  guest: DemoGuest;
  bookings: DemoBooking[];
  stays: number;
  nights: number;
  spent: number;
  lastStay: string | null;
  tags: Tag[];
}

type Sort = "spent" | "recent" | "stays" | "name";

function TagPill({ tag }: { tag: Tag }) {
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2 py-0.5 text-[0.65rem] font-semibold ring-1 ${TAG_STYLE[tag]}`}>{tag}</span>;
}

export default function GuestsScreen() {
  const { guests, bookings, toast } = useAdmin();
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<Tag | "all">("all");
  const [sort, setSort] = useState<Sort>("spent");
  const [openId, setOpenId] = useState<string | null>(null);

  const rows = useMemo<GuestRow[]>(() => {
    const byGuest = new Map<string, DemoBooking[]>();
    for (const b of bookings) byGuest.set(b.guestId, [...(byGuest.get(b.guestId) ?? []), b]);
    return guests.map((guest) => {
      const list = (byGuest.get(guest.id) ?? []).slice().sort((a, b) => b.checkIn.localeCompare(a.checkIn));
      const real = list.filter((b) => STAY_STATUSES.includes(b.status));
      const spent = real.reduce((s, b) => s + b.total, 0);
      const past = real.filter((b) => b.checkIn <= DEMO_TODAY);
      const tags: Tag[] = [];
      if (real.length >= 2) tags.push("Repeat guest");
      if (spent > 60000) tags.push("VIP");
      if (list.some((b) => b.checkIn > DEMO_TODAY && ["pending", "confirmed", "paid"].includes(b.status))) tags.push("Upcoming");
      return {
        guest,
        bookings: list,
        stays: real.length,
        nights: real.reduce((s, b) => s + nightsOf(b), 0),
        spent,
        lastStay: past[0]?.checkIn ?? null,
        tags,
      };
    });
  }, [guests, bookings]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = rows.filter(
      (r) =>
        (tag === "all" || r.tags.includes(tag)) &&
        (!q || [r.guest.name, r.guest.city, r.guest.email, r.guest.phone].some((v) => v.toLowerCase().includes(q))),
    );
    const cmp: Record<Sort, (a: GuestRow, b: GuestRow) => number> = {
      spent: (a, b) => b.spent - a.spent,
      recent: (a, b) => (b.lastStay ?? "").localeCompare(a.lastStay ?? ""),
      stays: (a, b) => b.stays - a.stays || b.spent - a.spent,
      name: (a, b) => a.guest.name.localeCompare(b.guest.name),
    };
    return list.sort(cmp[sort]);
  }, [rows, query, tag, sort]);

  const tagCount = (t: Tag) => rows.filter((r) => r.tags.includes(t)).length;
  const lifetime = rows.reduce((s, r) => s + r.spent, 0);
  const open = openId ? rows.find((r) => r.guest.id === openId) : undefined;

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Relationships" title="Guests" description="Everyone who has requested or stayed in your homes, with their history and value." />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Guests" value={String(rows.length)} hint="all time" />
        <StatCard label="Repeat guests" value={String(tagCount("Repeat guest"))} hint={`${Math.round((tagCount("Repeat guest") / Math.max(rows.length, 1)) * 100)}% come back`} />
        <StatCard label="VIP" value={String(tagCount("VIP"))} hint="spent over ₱60,000" />
        <StatCard label="Avg. lifetime value" value={peso(lifetime / Math.max(rows.filter((r) => r.stays > 0).length, 1))} hint="per paying guest" />
      </div>

      <div className="flex flex-col gap-3 rounded-3xl border border-line bg-pearl p-4 md:flex-row md:items-center">
        <label className="block md:max-w-xs md:flex-1">
          <span className="sr-only">Search guests</span>
          <input type="search" className={inputClass} placeholder="Search name, city, email or phone…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <div role="radiogroup" aria-label="Filter by tag" className="flex flex-wrap gap-2">
          {(["all", ...TAGS] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={tag === t}
              onClick={() => setTag(t)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${tag === t ? "bg-night text-gold-light" : "border border-line bg-pearl text-ink-soft hover:border-gold hover:text-night"}`}
            >
              {t === "all" ? `All · ${rows.length}` : `${t} · ${tagCount(t)}`}
            </button>
          ))}
        </div>
        <label className="block md:ml-auto md:w-48">
          <span className="sr-only">Sort guests</span>
          <select className={inputClass} value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="spent">Sort: Total spent</option>
            <option value="recent">Sort: Last stay</option>
            <option value="stays">Sort: Most stays</option>
            <option value="name">Sort: Name</option>
          </select>
        </label>
      </div>

      {visible.length === 0 ? (
        <EmptyState title="No guests found" body="Try a different search or tag." />
      ) : (
        <div className="overflow-hidden rounded-3xl border border-line bg-pearl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[880px] text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-ivory/70 text-[0.65rem] uppercase tracking-[0.18em] text-ink-soft">
                  <th scope="col" className="px-5 py-3 font-semibold">Guest</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Contact</th>
                  <th scope="col" className="px-3 py-3 text-center font-semibold">Stays</th>
                  <th scope="col" className="px-3 py-3 text-center font-semibold">Nights</th>
                  <th scope="col" className="px-3 py-3 text-right font-semibold">Total spent</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Last stay</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Tags</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((r) => (
                  <tr key={r.guest.id} onClick={() => setOpenId(r.guest.id)} className="cursor-pointer border-b border-line/70 transition-colors last:border-0 hover:bg-gold-tint/40">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar name={r.guest.name} />
                        <div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenId(r.guest.id);
                            }}
                            className="text-left font-semibold text-night underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-gold"
                          >
                            {r.guest.name}
                          </button>
                          <p className="text-xs text-ink-soft">{r.guest.city}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3.5">
                      <p className="text-night">{r.guest.email}</p>
                      <p className="text-xs text-ink-soft">{r.guest.phone}</p>
                    </td>
                    <td className="px-3 py-3.5 text-center tabular-nums text-night">{r.stays}</td>
                    <td className="px-3 py-3.5 text-center tabular-nums text-night">{r.nights}</td>
                    <td className="whitespace-nowrap px-3 py-3.5 text-right font-display text-lg tabular-nums text-night">{peso(r.spent)}</td>
                    <td className="whitespace-nowrap px-3 py-3.5 text-ink-soft">{r.lastStay ? shortDate(r.lastStay) : "—"}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex flex-wrap gap-1">
                        {r.tags.length ? r.tags.map((t) => <TagPill key={t} tag={t} />) : <span className="text-xs text-ink-soft">—</span>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Drawer
        open={!!open}
        onClose={() => setOpenId(null)}
        title={open?.guest.name ?? "Guest"}
        footer={
          open && (
            <div className="flex flex-wrap justify-end gap-2">
              <Button variant="ghost" onClick={() => setOpenId(null)}>Close</Button>
              <Button onClick={() => toast(`Message sent to ${open.guest.name} (demo)`)}>Message</Button>
            </div>
          )
        }
      >
        {open && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Avatar name={open.guest.name} className="h-14 w-14 text-2xl" />
              <div className="min-w-0">
                <p className="text-sm text-ink-soft">{open.guest.city}</p>
                <div className="mt-1 flex flex-wrap gap-1">{open.tags.map((t) => <TagPill key={t} tag={t} />)}</div>
              </div>
            </div>

            <dl className="space-y-1.5 rounded-2xl border border-line bg-ivory/40 p-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-soft">Email</dt>
                <dd><a className="text-emerald underline-offset-4 hover:underline" href={`mailto:${open.guest.email}`}>{open.guest.email}</a></dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-soft">Phone</dt>
                <dd><a className="text-emerald underline-offset-4 hover:underline" href={`tel:${open.guest.phone.replace(/\s/g, "")}`}>{open.guest.phone}</a></dd>
              </div>
            </dl>

            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                ["Stays", String(open.stays)],
                ["Nights", String(open.nights)],
                ["Spent", peso(open.spent)],
              ].map(([l, v]) => (
                <div key={l} className="rounded-2xl border border-line bg-pearl px-2 py-3">
                  <p className="font-display text-2xl text-night">{v}</p>
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">{l}</p>
                </div>
              ))}
            </div>

            <section>
              <h3 className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold">Booking history</h3>
              {open.bookings.length === 0 ? (
                <p className="text-sm text-ink-soft">No bookings yet.</p>
              ) : (
                <ul className="space-y-2">
                  {open.bookings.map((b) => (
                    <li key={b.id}>
                      <Link
                        href={`/admin/bookings?id=${b.id}`}
                        className="flex items-center gap-3 rounded-2xl border border-line bg-pearl p-3 transition-colors hover:border-gold focus-visible:outline-2 focus-visible:outline-gold"
                      >
                        <HomeThumb slug={b.slug} size={44} />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold text-night">{homeName(b.slug)}</p>
                          <p className="text-xs text-ink-soft">
                            {longDate(b.checkIn)} · {nightsOf(b)} nights · <span className="font-mono">{b.id}</span>
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-display text-lg text-night">{peso(b.total)}</p>
                          <StatusBadge status={b.status} />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}
      </Drawer>
    </div>
  );
}
