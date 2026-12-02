"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAdmin } from "./store";

const NAV = [
  { href: "/admin", label: "Overview", icon: "M3 12l9-8 9 8M5 10v10h5v-6h4v6h5V10" },
  { href: "/admin/bookings", label: "Booking requests", icon: "M4 5h16v14H4zM4 9h16M9 5V3M15 5V3" },
  { href: "/admin/calendar", label: "Calendar", icon: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4" },
  { href: "/admin/homes", label: "Homes", icon: "M4 11l8-6 8 6v9H4zM10 20v-5h4v5" },
  { href: "/admin/guests", label: "Guests", icon: "M8 11a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 3-5 6-5s6 2 6 5M17 11a2.5 2.5 0 100-5M16 15c3 0 6 1.5 6 5" },
  { href: "/admin/reviews", label: "Reviews", icon: "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z" },
  { href: "/admin/promotions", label: "Promotions", icon: "M4 12V4h8l8 8-8 8zM8 8h.01" },
  { href: "/admin/settings", label: "Settings", icon: "M12 15a3 3 0 100-6 3 3 0 000 6zM19 12a7 7 0 00-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 00-2-1.2L14 3h-4l-.5 2.6a7 7 0 00-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 005 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 002 1.2L10 21h4l.5-2.6a7 7 0 002-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z" },
];

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { bookings, toasts, dismissToast, resetDemo, toast } = useAdmin();
  const pending = bookings.filter((b) => b.status === "pending").length;

  const nav = (
    <nav aria-label="Dashboard" className="flex flex-col gap-1">
      {NAV.map((n) => {
        const active = n.href === "/admin" ? pathname === "/admin" : pathname.startsWith(n.href);
        return (
          <Link
            key={n.href}
            href={n.href}
            onClick={() => setOpen(false)}
            aria-current={active ? "page" : undefined}
            className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${active ? "bg-pearl/10 text-gold-light" : "text-pearl/70 hover:bg-pearl/5 hover:text-pearl"}`}
          >
            <Icon d={n.icon} />
            <span className="flex-1">{n.label}</span>
            {n.href === "/admin/bookings" && pending > 0 && <span className="rounded-full bg-gold px-2 py-0.5 text-[0.65rem] font-bold text-night">{pending}</span>}
          </Link>
        );
      })}
    </nav>
  );

  const brand = (
    <Link href="/admin" className="flex items-center gap-2.5 px-3">
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/60 font-display text-lg text-gold-light">T</span>
      <span>
        <span className="block font-display text-xl leading-none text-pearl">Tahanan Stays</span>
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-gold">Owner console</span>
      </span>
    </Link>
  );

  return (
    <div className="flex min-h-screen bg-ivory">
      {/* Sidebar (desktop) */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-8 bg-night px-3 py-6 lg:flex">
        {brand}
        {nav}
        <div className="mt-auto space-y-3 px-3">
          <div className="rounded-2xl border border-pearl/10 p-3">
            <p className="text-xs font-semibold text-pearl">Maria Santos</p>
            <p className="text-[0.7rem] text-pearl/60">Owner · owner@example.com</p>
          </div>
          <Link href="/" className="block text-xs text-pearl/60 hover:text-gold-light">← View public website</Link>
        </div>
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-night/50" onClick={() => setOpen(false)} aria-hidden="true" />
          <aside className="absolute inset-y-0 left-0 flex w-72 flex-col gap-8 bg-night px-3 py-6">{brand}{nav}</aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-center gap-3 bg-gold-tint px-4 py-1.5 text-center text-xs text-night">
          <span><strong>Demo mode</strong> · sample data, nothing is saved.</span>
          <button type="button" onClick={() => { resetDemo(); toast("Demo data reset", "info"); }} className="underline underline-offset-2 hover:text-gold">Reset demo</button>
        </div>
        <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-line bg-ivory/85 px-4 py-3 backdrop-blur-md sm:px-8">
          <button type="button" onClick={() => setOpen(true)} className="rounded-full border border-line p-2 lg:hidden" aria-label="Open menu">
            <Icon d="M4 7h16M4 12h16M4 17h16" />
          </button>
          <div className="relative max-w-md flex-1">
            <input aria-label="Search" placeholder="Search guests, bookings, homes…" className="w-full rounded-full border border-line bg-pearl px-4 py-2 text-sm placeholder:text-ink-soft/60 focus:border-gold focus:outline-none" />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <Link href="/admin/bookings?status=pending" className="relative rounded-full border border-line bg-pearl p-2 text-night hover:border-gold" aria-label={`${pending} new requests`}>
              <Icon d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 004 0" />
              {pending > 0 && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-gold ring-2 ring-ivory" />}
            </Link>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald font-display text-lg text-pearl">M</span>
          </div>
        </header>
        <main className="flex-1 px-4 py-8 sm:px-8 lg:py-10">{children}</main>
      </div>

      {/* Toasts */}
      <div className="pointer-events-none fixed bottom-6 right-6 z-[70] flex flex-col gap-2" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`pointer-events-auto flex items-center gap-3 rounded-2xl px-4 py-3 text-sm shadow-xl animate-[fade-up_0.4s_ease-out] ${t.tone === "danger" ? "bg-[#9b3d2c] text-pearl" : t.tone === "info" ? "bg-night text-pearl" : "bg-emerald text-pearl"}`}>
            <span>{t.message}</span>
            <button type="button" onClick={() => dismissToast(t.id)} aria-label="Dismiss" className="opacity-70 hover:opacity-100">✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}
