"use client";

import { useCallback, useState, type ReactNode } from "react";
import { useAdmin, type BusinessSettings, type StaffMember, type StaffRole } from "../store";
import { Button, Card, Drawer, Field, PageHeader, inputClass } from "../ui";

const TABS = [
  { id: "profile", label: "Business profile" },
  { id: "payments", label: "Payment details" },
  { id: "booking", label: "Booking rules" },
  { id: "staff", label: "Staff & roles" },
  { id: "notifications", label: "Notifications" },
] as const;
type TabId = (typeof TABS)[number]["id"];
const ROLES: StaffRole[] = ["Owner", "Manager", "Housekeeping"];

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

function ToggleRow({ title, body, checked, onChange }: { title: string; body: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line py-4 last:border-0">
      <div>
        <p className="text-sm font-semibold text-night">{title}</p>
        <p className="text-xs text-ink-soft">{body}</p>
      </div>
      <Switch checked={checked} onChange={onChange} label={title} />
    </div>
  );
}

export default function SettingsScreen() {
  const [tab, setTab] = useState<TabId>("profile");
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Workspace" title="Settings" description="Your business details, how guests pay you, booking rules and who on your team can do what." />
      <div className="-mx-1 overflow-x-auto px-1">
        <div role="tablist" aria-label="Settings sections" className="inline-flex gap-1 rounded-full border border-line bg-pearl p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setTab(t.id)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${tab === t.id ? "bg-night text-gold-light" : "text-ink-soft hover:text-night"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === "profile" && <ProfileSection />}
        {tab === "payments" && <PaymentsSection />}
        {tab === "booking" && <BookingRulesSection />}
        {tab === "staff" && <StaffSection />}
        {tab === "notifications" && <NotificationsSection />}
      </div>
    </div>
  );
}

/** Local copy of the store settings for a form, with a save that writes the given keys back. */
function useSettingsForm<K extends keyof BusinessSettings>(keys: K[]) {
  const { settings, updateSettings, toast } = useAdmin();
  const [form, setForm] = useState(() => Object.fromEntries(keys.map((k) => [k, settings[k]])) as Pick<BusinessSettings, K>);
  const bind = (k: K) => ({ value: form[k], onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value })) });
  const save = (msg: string) => {
    updateSettings(form as Partial<BusinessSettings>);
    toast(msg);
  };
  return { form, bind, save };
}

function SaveBar({ onSave, children }: { onSave: () => void; children?: ReactNode }) {
  return (
    <div className="mt-6 flex items-center justify-end gap-3 border-t border-line pt-5">
      {children}
      <Button onClick={onSave}>Save changes</Button>
    </div>
  );
}

function ProfileSection() {
  const { bind, save, form } = useSettingsForm(["businessName", "email", "phone"]);
  return (
    <Card title="Business profile" className="max-w-3xl">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2"><Field label="Business name"><input className={inputClass} {...bind("businessName")} /></Field></div>
        <Field label="Contact email" hint="Booking notices are sent here."><input type="email" className={inputClass} {...bind("email")} /></Field>
        <Field label="Phone / Viber"><input type="tel" className={inputClass} {...bind("phone")} /></Field>
      </div>
      <div className="mt-6 flex items-center gap-4 rounded-2xl bg-ivory p-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-night font-display text-2xl text-gold-light">{form.businessName.trim().charAt(0) || "T"}</span>
        <div>
          <p className="font-display text-xl text-night">{form.businessName || "Your business"}</p>
          <p className="text-xs text-ink-soft">{form.email} · {form.phone}</p>
        </div>
      </div>
      <SaveBar onSave={() => save("Business profile saved")} />
    </Card>
  );
}

function PaymentsSection() {
  const { settings } = useAdmin();
  const { bind, save, form } = useSettingsForm(["gcashName", "gcashNumber", "bankName", "bankAccountName", "bankAccountNumber"]);
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_minmax(0,26rem)]">
      <Card title="Payment details shown to guests">
        <p className="-mt-2 mb-5 text-sm text-ink-soft">Guests see these after you confirm their booking, so they can send the down payment.</p>
        <h3 className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold">GCash</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Account name"><input className={inputClass} {...bind("gcashName")} /></Field>
          <Field label="GCash number"><input className={inputClass} {...bind("gcashNumber")} /></Field>
        </div>
        <h3 className="mb-3 mt-6 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold">Bank transfer</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Bank"><input className={inputClass} {...bind("bankName")} /></Field>
          <Field label="Account name"><input className={inputClass} {...bind("bankAccountName")} /></Field>
          <Field label="Account number"><input className={inputClass} {...bind("bankAccountNumber")} /></Field>
        </div>
        <SaveBar onSave={() => save("Payment details saved")} />
      </Card>

      <div aria-live="polite">
        <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-ink-soft">Live preview · what guests receive</p>
        <div className="overflow-hidden rounded-3xl border border-line bg-pearl shadow-[0_30px_60px_-40px_rgba(12,21,20,0.5)]">
          <div className="bg-night px-6 py-5">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-gold">{settings.businessName}</p>
            <p className="mt-1 font-display text-2xl text-pearl">Your booking is confirmed</p>
          </div>
          <div className="space-y-4 px-6 py-5 text-sm text-night">
            <p>Hi Nicole, salamat! To secure your dates, please send the 50% down payment within 24 hours to either account below:</p>
            <div className="rounded-2xl border border-line bg-ivory/60 p-4">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-emerald">GCash</p>
              <p className="mt-1 font-semibold">{form.gcashName || "—"}</p>
              <p className="font-mono text-ink-soft">{form.gcashNumber || "—"}</p>
            </div>
            <div className="rounded-2xl border border-line bg-ivory/60 p-4">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-emerald">{form.bankName || "Bank"} transfer</p>
              <p className="mt-1 font-semibold">{form.bankAccountName || "—"}</p>
              <p className="font-mono text-ink-soft">{form.bankAccountNumber || "—"}</p>
            </div>
            <p className="text-xs text-ink-soft">Reply with a screenshot of your receipt and we&apos;ll mark your booking as paid.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingRulesSection() {
  const { bind, save } = useSettingsForm(["autoReply"]);
  const [checkIn, setCheckIn] = useState("14:00");
  const [checkOut, setCheckOut] = useState("11:00");
  const [requireRules, setRequireRules] = useState(true);
  const [instantConfirm, setInstantConfirm] = useState(false);
  return (
    <Card title="Booking rules" className="max-w-3xl">
      <div className="space-y-5">
        <Field label="Auto-reply to new requests" hint="Sent to the guest right after they submit a booking request.">
          <textarea rows={3} className={inputClass} {...bind("autoReply")} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Default check-in"><input type="time" className={inputClass} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} /></Field>
          <Field label="Default check-out"><input type="time" className={inputClass} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} /></Field>
        </div>
        <div className="rounded-2xl border border-line px-4">
          <ToggleRow title="Require house-rules agreement" body="Guests must tick a box agreeing to the house rules before they can request." checked={requireRules} onChange={setRequireRules} />
          <ToggleRow title="Confirm returning guests instantly" body="Skip manual approval for guests with a completed stay." checked={instantConfirm} onChange={setInstantConfirm} />
        </div>
      </div>
      <SaveBar onSave={() => save("Booking rules saved")} />
    </Card>
  );
}

const PERMISSIONS: { label: string; roles: StaffRole[] }[] = [
  { label: "Approve & decline booking requests", roles: ["Owner", "Manager"] },
  { label: "See revenue and payouts", roles: ["Owner"] },
  { label: "Edit prices, promos and homes", roles: ["Owner", "Manager"] },
  { label: "Block dates on the calendar", roles: ["Owner", "Manager", "Housekeeping"] },
  { label: "See today's check-ins & check-outs", roles: ["Owner", "Manager", "Housekeeping"] },
  { label: "Reply to guest reviews", roles: ["Owner", "Manager"] },
  { label: "Manage staff & settings", roles: ["Owner"] },
];

function StaffSection() {
  const { staff, upsertStaff, toast } = useAdmin();
  const [inviting, setInviting] = useState(false);
  const close = useCallback(() => setInviting(false), []);
  const update = (m: StaffMember, patch: Partial<StaffMember>, msg: string) => {
    upsertStaff({ ...m, ...patch });
    toast(msg, "info");
  };
  return (
    <div className="space-y-6">
      <Card title="Staff & roles" action={<Button variant="gold" onClick={() => setInviting(true)}>+ Invite staff</Button>}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-[0.65rem] uppercase tracking-[0.18em] text-ink-soft">
                <th scope="col" className="py-3 pr-4 font-semibold">Name</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Role</th>
                <th scope="col" className="py-3 font-semibold">Active</th>
              </tr>
            </thead>
            <tbody>
              {staff.map((m) => (
                <tr key={m.id} className={`border-b border-line/70 last:border-0 ${m.active ? "" : "opacity-60"}`}>
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-tint font-display text-lg text-emerald">{m.name.charAt(0)}</span>
                      <span>
                        <span className="block font-semibold text-night">{m.name}</span>
                        <span className="text-xs text-ink-soft">{m.email}</span>
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 pr-4">
                    <select
                      aria-label={`Role for ${m.name}`}
                      className={`${inputClass} !w-40 !py-2`}
                      value={m.role}
                      onChange={(e) => update(m, { role: e.target.value as StaffRole }, `${m.name} is now ${e.target.value}`)}
                    >
                      {ROLES.map((r) => <option key={r}>{r}</option>)}
                    </select>
                  </td>
                  <td className="py-3.5">
                    <Switch checked={m.active} label={`${m.name} active`} onChange={(v) => update(m, { active: v }, v ? `${m.name} re-activated` : `${m.name} deactivated`)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="What each role can do">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] text-sm">
            <thead>
              <tr className="border-b border-line text-[0.65rem] uppercase tracking-[0.18em] text-ink-soft">
                <th scope="col" className="py-3 pr-4 text-left font-semibold">Permission</th>
                {ROLES.map((r) => <th key={r} scope="col" className="px-3 py-3 text-center font-semibold">{r}</th>)}
              </tr>
            </thead>
            <tbody>
              {PERMISSIONS.map((p) => (
                <tr key={p.label} className="border-b border-line/70 last:border-0">
                  <th scope="row" className="py-3 pr-4 text-left font-normal text-night">{p.label}</th>
                  {ROLES.map((r) => (
                    <td key={r} className="px-3 py-3 text-center">
                      {p.roles.includes(r) ? (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald text-xs text-pearl" aria-label="Allowed">✓</span>
                      ) : (
                        <span className="text-line" aria-label="Not allowed">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <InviteDrawer open={inviting} onClose={close} />
    </div>
  );
}

function InviteDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { upsertStaff, toast } = useAdmin();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<StaffRole>("Housekeeping");
  const [error, setError] = useState("");
  const send = () => {
    if (!name.trim() || !email.includes("@")) return setError("Enter a name and a valid email.");
    upsertStaff({ id: `s-${Date.now()}`, name: name.trim(), email: email.trim(), role, active: true });
    toast(`Invite sent to ${email.trim()}`);
    setName("");
    setEmail("");
    setError("");
    onClose();
  };
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Invite staff"
      footer={
        <div className="flex items-center justify-between gap-2">
          <span role="alert" className="text-xs text-[#9b3d2c]">{error}</span>
          <span className="flex gap-2">
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
            <Button onClick={send}>Send invite</Button>
          </span>
        </div>
      }
    >
      <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <Field label="Full name"><input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ana Bautista" /></Field>
        <Field label="Email"><input type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" /></Field>
        <fieldset>
          <legend className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-night">Role</legend>
          <div className="mt-1.5 space-y-2">
            {ROLES.map((r) => (
              <label key={r} className="flex cursor-pointer items-start gap-3 rounded-xl border border-line px-3 py-2.5 text-sm has-[:checked]:border-emerald/40 has-[:checked]:bg-emerald-tint">
                <input type="radio" name="role" className="mt-0.5 accent-emerald" checked={role === r} onChange={() => setRole(r)} />
                <span>
                  <span className="block font-semibold text-night">{r}</span>
                  <span className="text-xs text-ink-soft">{PERMISSIONS.filter((p) => p.roles.includes(r)).length} of {PERMISSIONS.length} permissions</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </form>
    </Drawer>
  );
}

const CHANNELS = ["Email", "SMS", "Messenger"] as const;
const EVENTS = ["New booking request", "Payment received", "Guest checking in today", "New review"] as const;

function NotificationsSection() {
  const { updateSettings, settings, toast } = useAdmin();
  const [prefs, setPrefs] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(EVENTS.flatMap((e, i) => CHANNELS.map((c, j) => [`${e}|${c}`, j === 0 || (j === 1 && i < 2) || (j === 2 && i === 0)]))),
  );
  return (
    <Card title="Notifications" className="max-w-3xl">
      <p className="-mt-2 mb-4 text-sm text-ink-soft">Choose how you hear about activity. Sent to {settings.email} and {settings.phone}.</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[30rem] text-sm">
          <thead>
            <tr className="border-b border-line text-[0.65rem] uppercase tracking-[0.18em] text-ink-soft">
              <th scope="col" className="py-3 pr-4 text-left font-semibold">Event</th>
              {CHANNELS.map((c) => <th key={c} scope="col" className="px-3 py-3 text-center font-semibold">{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {EVENTS.map((e) => (
              <tr key={e} className="border-b border-line/70 last:border-0">
                <th scope="row" className="py-3.5 pr-4 text-left font-normal text-night">{e}</th>
                {CHANNELS.map((c) => (
                  <td key={c} className="px-3 py-3.5 text-center">
                    <span className="inline-flex">
                      <Switch checked={prefs[`${e}|${c}`]} label={`${e} by ${c}`} onChange={(v) => setPrefs((p) => ({ ...p, [`${e}|${c}`]: v }))} />
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <SaveBar onSave={() => { updateSettings({}); toast("Notification preferences saved"); }} />
    </Card>
  );
}
