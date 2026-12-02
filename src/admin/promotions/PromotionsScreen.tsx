"use client";

import { useCallback, useState } from "react";
import { properties } from "@/data/properties";
import { useAdmin, type DemoPromo } from "../store";
import { Button, Card, Drawer, EmptyState, Field, PageHeader, inputClass, longDate, peso } from "../ui";

const homeName = (slug: string) => properties.find((p) => p.slug === slug)?.name ?? slug;
const discountText = (p: Pick<DemoPromo, "kind" | "value">) => (p.kind === "percent" ? `${p.value}% off` : `${peso(p.value)} off`);

function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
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

function Conditions({ p }: { p: DemoPromo }) {
  const parts: string[] = [];
  if (p.minNights) parts.push(`${p.minNights}+ nights`);
  if (p.validUntil) parts.push(`until ${longDate(p.validUntil)}`);
  parts.push(p.slugs?.length ? p.slugs.map(homeName).join(", ") : "All homes");
  return <span className="text-ink-soft">{parts.join(" · ")}</span>;
}

export default function PromotionsScreen() {
  const { promos, upsertPromo, removePromo, toast } = useAdmin();
  const [editing, setEditing] = useState<DemoPromo | "new" | null>(null);
  const close = useCallback(() => setEditing(null), []);

  const remove = (p: DemoPromo) => {
    if (!window.confirm(`Delete promo code ${p.code}? Guests will no longer be able to use it.`)) return;
    removePromo(p.id);
    toast(`${p.code} deleted`, "info");
  };
  const toggle = (p: DemoPromo, active: boolean) => {
    upsertPromo({ ...p, active });
    toast(active ? `${p.code} is active` : `${p.code} paused`, active ? "success" : "info");
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Marketing"
        title="Promotions"
        description="Reward longer stays automatically and share promo codes with returning guests, barkadas and partners."
        actions={<Button variant="gold" onClick={() => setEditing("new")}>+ New promo code</Button>}
      />

      <LongStayCard />

      <Card title="Promo codes" action={<span className="text-xs text-ink-soft">{promos.filter((p) => p.active).length} active</span>}>
        {promos.length === 0 ? (
          <EmptyState title="No promo codes yet" body="Create one to offer a discount at checkout." />
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-[0.65rem] uppercase tracking-[0.18em] text-ink-soft">
                    <th scope="col" className="py-3 pr-4 font-semibold">Code</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">Discount</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">Conditions</th>
                    <th scope="col" className="py-3 pr-4 text-right font-semibold">Uses</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">Active</th>
                    <th scope="col" className="py-3 text-right font-semibold"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {promos.map((p) => (
                    <tr key={p.id} className={`border-b border-line/70 last:border-0 ${p.active ? "" : "opacity-60"}`}>
                      <td className="py-4 pr-4">
                        <span className="rounded-lg border border-dashed border-gold/60 bg-gold-tint px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-night">{p.code}</span>
                        <p className="mt-1.5 text-xs text-ink-soft">{p.label.en}</p>
                      </td>
                      <td className="py-4 pr-4 font-display text-xl text-night">{discountText(p)}</td>
                      <td className="py-4 pr-4"><Conditions p={p} /></td>
                      <td className="py-4 pr-4 text-right font-display text-xl text-night">{p.uses}</td>
                      <td className="py-4 pr-4"><Switch checked={p.active} label={`${p.code} active`} onChange={(v) => toggle(p, v)} /></td>
                      <td className="py-4 text-right whitespace-nowrap">
                        <Button variant="ghost" onClick={() => setEditing(p)} aria-label={`Edit ${p.code}`}>Edit</Button>
                        <Button variant="ghost" onClick={() => remove(p)} aria-label={`Delete ${p.code}`} className="!text-[#9b3d2c]">Delete</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Mobile cards */}
            <ul className="space-y-3 md:hidden">
              {promos.map((p) => (
                <li key={p.id} className={`rounded-2xl border border-line bg-ivory/50 p-4 ${p.active ? "" : "opacity-60"}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="rounded-lg border border-dashed border-gold/60 bg-gold-tint px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-night">{p.code}</span>
                      <p className="mt-2 font-display text-2xl text-night">{discountText(p)}</p>
                    </div>
                    <Switch checked={p.active} label={`${p.code} active`} onChange={(v) => toggle(p, v)} />
                  </div>
                  <p className="mt-1 text-xs"><Conditions p={p} /></p>
                  <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-xs">
                    <span className="text-ink-soft">{p.uses} uses</span>
                    <span>
                      <Button variant="ghost" onClick={() => setEditing(p)}>Edit</Button>
                      <Button variant="ghost" onClick={() => remove(p)} className="!text-[#9b3d2c]">Delete</Button>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </Card>

      {editing && <PromoDrawer key={editing === "new" ? "new" : editing.id} promo={editing === "new" ? null : editing} onClose={close} />}
    </div>
  );
}

function LongStayCard() {
  const { longStay, toast } = useAdmin();
  const [tiers, setTiers] = useState(() => [...longStay].sort((a, b) => a.minNights - b.minNights).map((t) => ({ ...t })));
  return (
    <Card
      title="Long-stay discounts"
      action={<Button onClick={() => toast("Long-stay discounts saved")}>Save</Button>}
    >
      <p className="-mt-2 mb-5 text-sm text-ink-soft">Applied automatically to the nightly total (not the cleaning fee). The highest matching tier wins.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {tiers.map((t, i) => (
          <div key={t.minNights} className="flex items-center gap-4 rounded-2xl border border-line bg-ivory/60 p-4">
            <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border border-gold/50 bg-pearl">
              <span className="font-display text-2xl leading-none text-night">{t.minNights}+</span>
              <span className="text-[0.55rem] font-semibold uppercase tracking-[0.15em] text-ink-soft">nights</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-night">{t.label.en}</p>
              <label className="mt-2 flex items-center gap-2 text-sm text-ink-soft">
                <span className="sr-only">Discount percent for {t.minNights}+ nights</span>
                <input
                  type="number"
                  min={0}
                  max={90}
                  value={t.percent}
                  onChange={(e) => setTiers((list) => list.map((x, j) => (j === i ? { ...x, percent: Math.min(90, Math.max(0, Number(e.target.value) || 0)) } : x)))}
                  className={`${inputClass} !w-20 text-center font-semibold`}
                />
                % off
              </label>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function PromoDrawer({ promo, onClose }: { promo: DemoPromo | null; onClose: () => void }) {
  const { upsertPromo, toast } = useAdmin();
  const [code, setCode] = useState(promo?.code ?? "");
  const [kind, setKind] = useState<DemoPromo["kind"]>(promo?.kind ?? "percent");
  const [value, setValue] = useState(promo?.value ?? 10);
  const [minNights, setMinNights] = useState(promo?.minNights ?? 0);
  const [validUntil, setValidUntil] = useState(promo?.validUntil ?? "");
  const [slugs, setSlugs] = useState<string[]>(promo?.slugs ?? []);
  const [label, setLabel] = useState(promo?.label.en ?? "");
  const [error, setError] = useState("");

  const save = () => {
    const clean = code.trim().toUpperCase().replace(/\s+/g, "");
    if (!clean) return setError("Enter a code.");
    if (value <= 0) return setError("Enter a discount above zero.");
    const en = label.trim() || (kind === "percent" ? `${value}% off your stay` : `${peso(value)} off your stay`);
    upsertPromo({
      id: promo?.id ?? `promo-${Date.now()}`,
      code: clean,
      kind,
      value,
      label: { en, tl: promo?.label.tl ?? en },
      minNights: minNights > 0 ? minNights : undefined,
      validUntil: validUntil || undefined,
      slugs: slugs.length ? slugs : undefined,
      active: promo?.active ?? true,
      uses: promo?.uses ?? 0,
    });
    toast(promo ? `${clean} updated` : `${clean} created`);
    onClose();
  };

  return (
    <Drawer
      open
      onClose={onClose}
      title={promo ? `Edit ${promo.code}` : "New promo code"}
      footer={
        <div className="flex items-center justify-between gap-2">
          <span role="alert" className="text-xs text-[#9b3d2c]">{error}</span>
          <span className="flex gap-2">
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
            <Button onClick={save}>{promo ? "Save changes" : "Create code"}</Button>
          </span>
        </div>
      }
    >
      <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); save(); }}>
        <Field label="Code" hint="Letters and numbers, shown to guests in uppercase.">
          <input className={`${inputClass} font-mono uppercase tracking-wider`} value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="e.g. BALIKBAYAN" />
        </Field>
        <fieldset>
          <legend className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-night">Discount type</legend>
          <div className="mt-1.5 grid grid-cols-2 gap-2">
            {(["percent", "fixed"] as const).map((k) => (
              <label key={k} className="flex cursor-pointer items-center gap-2 rounded-xl border border-line px-3 py-2.5 text-sm has-[:checked]:border-emerald/40 has-[:checked]:bg-emerald-tint">
                <input type="radio" name="kind" className="accent-emerald" checked={kind === k} onChange={() => setKind(k)} />
                {k === "percent" ? "Percent (%)" : "Fixed amount (₱)"}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid grid-cols-2 gap-4">
          <Field label={kind === "percent" ? "Value (%)" : "Value (₱)"}>
            <input type="number" min={1} max={kind === "percent" ? 90 : undefined} className={inputClass} value={value} onChange={(e) => setValue(Number(e.target.value) || 0)} />
          </Field>
          <Field label="Min. nights" hint="0 = no minimum">
            <input type="number" min={0} className={inputClass} value={minNights} onChange={(e) => setMinNights(Number(e.target.value) || 0)} />
          </Field>
        </div>
        <Field label="Valid until" hint="Leave empty for no end date.">
          <input type="date" className={inputClass} value={validUntil} onChange={(e) => setValidUntil(e.target.value)} />
        </Field>
        <fieldset>
          <legend className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-night">Limit to homes</legend>
          <p className="mt-0.5 text-xs text-ink-soft">None selected = valid for all homes.</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {properties.map((p) => (
              <label key={p.slug} className="flex cursor-pointer items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm has-[:checked]:border-emerald/40 has-[:checked]:bg-emerald-tint">
                <input
                  type="checkbox"
                  className="accent-emerald"
                  checked={slugs.includes(p.slug)}
                  onChange={(e) => setSlugs((s) => (e.target.checked ? [...s, p.slug] : s.filter((x) => x !== p.slug)))}
                />
                {p.name}
              </label>
            ))}
          </div>
        </fieldset>
        <Field label="Label shown to guests (English)">
          <input className={inputClass} value={label} onChange={(e) => setLabel(e.target.value)} placeholder="e.g. ₱1,500 off for returning guests" />
        </Field>
        <div className="rounded-2xl border border-dashed border-gold/60 bg-gold-tint/60 px-4 py-3 text-sm">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-gold">Guest preview</p>
          <p className="mt-1 text-night"><span className="font-mono font-bold">{code || "CODE"}</span> — {label || discountText({ kind, value })}</p>
        </div>
      </form>
    </Drawer>
  );
}
