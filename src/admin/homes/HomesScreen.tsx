"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { properties, getProperty } from "@/data/properties";
import type { Amenity } from "@/lib/types";
import { DEMO_TODAY } from "../demoData";
import { useAdmin, type HomeSettings } from "../store";
import { Button, Card, Drawer, Field, PageHeader, inputClass, peso } from "../ui";

const AMENITY_LABEL: Record<Amenity, string> = {
  wifi: "Wi-Fi", aircon: "Air conditioning", kitchen: "Kitchen", parking: "Free parking", pool: "Pool", tv: "TV",
  washer: "Washer", "hot-shower": "Hot shower", workspace: "Workspace", "beach-access": "Beach access", balcony: "Balcony",
  "bbq-grill": "BBQ grill", "pet-friendly": "Pet friendly", generator: "Backup generator", security: "24/7 security",
};
const ALL_AMENITIES = Object.keys(AMENITY_LABEL) as Amenity[];

const DAY = 86_400_000;
const toMs = (iso: string) => Date.parse(`${iso}T00:00:00Z`);

/** Occupancy % and revenue for the demo "this month", prorating bookings that cross month edges. */
function useMonthStats() {
  const { bookings } = useAdmin();
  return useMemo(() => {
    const [y, m] = DEMO_TODAY.split("-").map(Number);
    const start = Date.UTC(y, m - 1, 1);
    const end = Date.UTC(y, m, 1);
    const days = (end - start) / DAY;
    const out: Record<string, { occupancy: number; revenue: number }> = {};
    for (const p of properties) {
      let nights = 0;
      let revenue = 0;
      for (const b of bookings) {
        if (b.slug !== p.slug || b.status === "cancelled" || b.status === "declined") continue;
        const ci = toMs(b.checkIn);
        const co = toMs(b.checkOut);
        const overlap = Math.max(0, (Math.min(co, end) - Math.max(ci, start)) / DAY);
        if (!overlap) continue;
        const total = Math.max(1, (co - ci) / DAY);
        nights += overlap;
        revenue += (b.total * overlap) / total;
      }
      out[p.slug] = { occupancy: Math.round((Math.min(nights, days) / days) * 100), revenue: Math.round(revenue) };
    }
    return { out, monthLabel: new Date(start).toLocaleString("en-US", { month: "long", timeZone: "UTC" }) };
  }, [bookings]);
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${checked ? "bg-emerald" : "bg-line"}`}
    >
      <span className={`inline-block h-5 w-5 rounded-full bg-pearl shadow transition-transform ${checked ? "translate-x-[22px]" : "translate-x-0.5"}`} />
    </button>
  );
}

export default function HomesScreen() {
  const { homes, updateHome, toast } = useAdmin();
  const { out: stats, monthLabel } = useMonthStats();
  const [editing, setEditing] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const listedCount = homes.filter((h) => h.listed).length;
  const closeEdit = useCallback(() => setEditing(null), []);
  const closeAdd = useCallback(() => setAdding(false), []);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Portfolio"
        title="Homes"
        description={`${listedCount} of ${homes.length} homes are listed on your website. Occupancy and revenue are for ${monthLabel}.`}
        actions={<Button variant="gold" onClick={() => setAdding(true)}>+ Add a home</Button>}
      />

      <div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
        {homes.map((h) => {
          const p = getProperty(h.slug);
          if (!p) return null;
          const s = stats[h.slug] ?? { occupancy: 0, revenue: 0 };
          return (
            <article key={h.slug} className={`group overflow-hidden rounded-3xl border border-line bg-pearl shadow-[0_20px_40px_-36px_rgba(12,21,20,0.35)] transition-opacity ${h.listed ? "" : "opacity-80"}`}>
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={p.images[0].src} alt={`${p.name} — ${p.images[0].alt}`} fill sizes="(min-width: 1536px) 33vw, (min-width: 768px) 50vw, 100vw" className={`object-cover transition-transform duration-700 group-hover:scale-105 ${h.listed ? "" : "grayscale"}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-night/10 to-transparent" />
                <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] ${h.listed ? "bg-pearl/90 text-emerald" : "bg-night/80 text-gold-light"}`}>
                  {h.listed ? "Listed" : "Hidden"}
                </span>
                <span className="absolute right-4 top-4 rounded-full bg-night/70 px-2.5 py-1 text-xs font-semibold text-gold-light">★ {p.rating.toFixed(1)} <span className="font-normal text-pearl/70">({p.reviewCount})</span></span>
                <div className="absolute inset-x-4 bottom-3 text-pearl">
                  <h2 className="font-display text-3xl leading-tight">{p.name}</h2>
                  <p className="text-xs text-pearl/80">{p.location.area}, {p.location.city}</p>
                </div>
              </div>
              <div className="space-y-4 p-5">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-2xl bg-ivory px-2 py-3">
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">Nightly</p>
                    <p className="mt-0.5 font-display text-xl text-night">{peso(h.nightly)}</p>
                    <p className="text-[0.65rem] text-ink-soft">Wkd {peso(h.weekend)}</p>
                  </div>
                  <div className="rounded-2xl bg-ivory px-2 py-3">
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">Occupancy</p>
                    <p className="mt-0.5 font-display text-xl text-night">{s.occupancy}%</p>
                    <div className="mx-auto mt-1.5 h-1 w-14 overflow-hidden rounded-full bg-line" aria-hidden="true">
                      <div className="h-full rounded-full bg-gold" style={{ width: `${s.occupancy}%` }} />
                    </div>
                  </div>
                  <div className="rounded-2xl bg-ivory px-2 py-3">
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">Revenue</p>
                    <p className="mt-0.5 font-display text-xl text-night">{peso(s.revenue)}</p>
                    <p className="text-[0.65rem] text-ink-soft">{monthLabel}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-ink-soft">Min. {h.minNights} night{h.minNights > 1 ? "s" : ""} · cleaning {peso(h.cleaningFee)}</span>
                  <span className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-night">{h.listed ? "Listed" : "Hidden"}</span>
                    <Toggle
                      checked={h.listed}
                      label={`Show ${p.name} on website`}
                      onChange={(v) => {
                        updateHome(h.slug, { listed: v });
                        toast(v ? `${p.name} is now listed on your website` : `${p.name} is hidden from your website`, v ? "success" : "info");
                      }}
                    />
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
                  <Button onClick={() => setEditing(h.slug)}>Edit home</Button>
                  <Link href={`/properties/${p.slug}`} target="_blank" className="rounded-full px-4 py-2 text-sm font-semibold text-ink-soft hover:bg-ivory hover:text-night">
                    View on website ↗
                  </Link>
                </div>
              </div>
            </article>
          );
        })}

        <button
          type="button"
          onClick={() => setAdding(true)}
          className="flex min-h-72 flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-line bg-pearl/40 p-8 text-center transition-colors hover:border-gold hover:bg-gold-tint/40 focus-visible:outline-2 focus-visible:outline-gold"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/60 font-display text-3xl text-gold">+</span>
          <span className="font-display text-2xl text-night">Add a home</span>
          <span className="max-w-xs text-sm text-ink-soft">List a new property — add photos, prices and house rules.</span>
        </button>
      </div>

      {editing && <EditHomeDrawer key={editing} home={homes.find((h) => h.slug === editing)!} onClose={closeEdit} />}
      <AddHomeDrawer open={adding} onClose={closeAdd} />
    </div>
  );
}

function EditHomeDrawer({ home, onClose }: { home: HomeSettings; onClose: () => void }) {
  const { updateHome, toast } = useAdmin();
  const p = getProperty(home.slug)!;
  const [form, setForm] = useState(home);
  const [amenities, setAmenities] = useState<Amenity[]>(p.amenities);
  const [rules, setRules] = useState(p.houseRules.join("\n"));
  const [replaced, setReplaced] = useState<number[]>([]);
  const num = (k: keyof Pick<HomeSettings, "nightly" | "weekend" | "cleaningFee" | "minNights">) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: Math.max(0, Number(e.target.value) || 0) })),
  });

  const save = () => {
    updateHome(home.slug, { ...form, minNights: Math.max(1, form.minNights) });
    toast(`${p.name} saved`);
    onClose();
  };

  return (
    <Drawer
      open
      onClose={onClose}
      title={`Edit ${p.name}`}
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={save}>Save changes</Button>
        </div>
      }
    >
      <div className="space-y-6">
        <section className="space-y-4">
          <h3 className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold">Pricing</h3>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Nightly rate (₱)"><input type="number" min={0} step={100} className={inputClass} {...num("nightly")} /></Field>
            <Field label="Weekend rate (₱)" hint="Fri & Sat nights"><input type="number" min={0} step={100} className={inputClass} {...num("weekend")} /></Field>
            <Field label="Cleaning fee (₱)"><input type="number" min={0} step={50} className={inputClass} {...num("cleaningFee")} /></Field>
            <Field label="Minimum nights"><input type="number" min={1} max={30} className={inputClass} {...num("minNights")} /></Field>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-line bg-ivory/60 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-night">Listed on website</p>
              <p className="text-xs text-ink-soft">Hidden homes can&apos;t be found or booked by guests.</p>
            </div>
            <Toggle checked={form.listed} label="Listed on website" onChange={(v) => setForm((f) => ({ ...f, listed: v }))} />
          </div>
        </section>

        <section>
          <h3 className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold">Amenities</h3>
          <div className="grid grid-cols-2 gap-2">
            {ALL_AMENITIES.map((a) => (
              <label key={a} className="flex cursor-pointer items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm text-night has-[:checked]:border-emerald/40 has-[:checked]:bg-emerald-tint">
                <input
                  type="checkbox"
                  className="accent-emerald"
                  checked={amenities.includes(a)}
                  onChange={(e) => setAmenities((list) => (e.target.checked ? [...list, a] : list.filter((x) => x !== a)))}
                />
                {AMENITY_LABEL[a]}
              </label>
            ))}
          </div>
        </section>

        <section>
          <Field label="House rules" hint="One rule per line — shown on the home's page.">
            <textarea rows={4} className={inputClass} value={rules} onChange={(e) => setRules(e.target.value)} />
          </Field>
        </section>

        <section>
          <h3 className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold">Photos</h3>
          <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-2">
            {p.images.map((img, i) => (
              <figure key={img.src} className="w-36 shrink-0">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
                  <Image src={img.src} alt={`${p.name} — ${img.alt}`} fill sizes="144px" className="object-cover" />
                  {i === 0 && <span className="absolute left-1.5 top-1.5 rounded-full bg-night/75 px-2 py-0.5 text-[0.6rem] font-semibold text-gold-light">Cover</span>}
                  {replaced.includes(i) && <span className="absolute inset-x-0 bottom-0 bg-emerald/90 py-0.5 text-center text-[0.6rem] font-semibold text-pearl">New photo queued</span>}
                </div>
                <figcaption className="mt-1 text-xs text-ink-soft">{img.room}</figcaption>
                <button
                  type="button"
                  onClick={() => {
                    setReplaced((r) => (r.includes(i) ? r : [...r, i]));
                    toast(`${img.room} photo replaced (demo)`, "info");
                  }}
                  className="mt-1 text-xs font-semibold text-emerald underline-offset-2 hover:underline"
                >
                  Replace photo (demo)
                </button>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </Drawer>
  );
}

function AddHomeDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { toast } = useAdmin();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [type, setType] = useState("Villa");
  const [nightly, setNightly] = useState(5000);
  const [guests, setGuests] = useState(4);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Add a home"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button
            onClick={() => {
              toast("Draft saved (demo)");
              setName("");
              setCity("");
              onClose();
            }}
          >
            Save draft
          </Button>
        </div>
      }
    >
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <p className="rounded-2xl bg-gold-tint px-4 py-3 text-sm text-night">New homes start as drafts. Add photos and details, then list it when you&apos;re ready.</p>
        <Field label="Home name"><input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Villa Mabini" /></Field>
        <Field label="City"><input className={inputClass} value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. El Nido" /></Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Type">
            <select className={inputClass} value={type} onChange={(e) => setType(e.target.value)}>
              {["Villa", "House", "Cabin", "Condo", "Townhouse"].map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Max guests"><input type="number" min={1} className={inputClass} value={guests} onChange={(e) => setGuests(Number(e.target.value) || 1)} /></Field>
        </div>
        <Field label="Nightly rate (₱)"><input type="number" min={0} step={100} className={inputClass} value={nightly} onChange={(e) => setNightly(Number(e.target.value) || 0)} /></Field>
        <Card className="!p-4">
          <p className="text-sm text-ink-soft">Photos can be added after the draft is saved.</p>
        </Card>
      </form>
    </Drawer>
  );
}
