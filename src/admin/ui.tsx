"use client";

/** Shared building blocks for dashboard screens. Keep screens consistent by using these. */
import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { format, parseISO } from "date-fns";
import type { BookingStatus } from "./demoData";

export const peso = (n: number) =>
  new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", maximumFractionDigits: 0 }).format(n);
export const shortDate = (iso: string) => format(parseISO(iso), "MMM d");
export const longDate = (iso: string) => format(parseISO(iso), "EEE, MMM d, yyyy");

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold">{eyebrow}</p>}
        <h1 className="mt-1 font-display text-4xl font-normal tracking-tight text-night sm:text-5xl">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm text-ink-soft">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Card({ children, className = "", title, action }: { children: ReactNode; className?: string; title?: string; action?: ReactNode }) {
  return (
    <section className={`rounded-3xl border border-line bg-pearl p-5 shadow-[0_20px_40px_-36px_rgba(12,21,20,0.35)] sm:p-6 ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="font-display text-2xl text-night">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function StatCard({ label, value, delta, hint }: { label: string; value: string; delta?: { value: string; positive: boolean }; hint?: string }) {
  return (
    <div className="rounded-3xl border border-line bg-pearl p-5">
      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-ink-soft">{label}</p>
      <p className="mt-2 font-display text-4xl text-night">{value}</p>
      <div className="mt-1 flex items-center gap-2 text-xs">
        {delta && <span className={delta.positive ? "font-semibold text-emerald" : "font-semibold text-[#9b3d2c]"}>{delta.positive ? "▲" : "▼"} {delta.value}</span>}
        {hint && <span className="text-ink-soft">{hint}</span>}
      </div>
    </div>
  );
}

const STATUS_STYLE: Record<BookingStatus, string> = {
  pending: "bg-gold-tint text-[#7a5a2b] ring-gold/40",
  confirmed: "bg-emerald-tint text-emerald ring-emerald/25",
  paid: "bg-emerald text-pearl ring-emerald",
  "checked-in": "bg-night text-gold-light ring-night",
  completed: "bg-ivory text-ink-soft ring-line",
  cancelled: "bg-[#f6e6e2] text-[#9b3d2c] ring-[#9b3d2c]/25",
  declined: "bg-[#f6e6e2] text-[#9b3d2c] ring-[#9b3d2c]/25",
};
const STATUS_LABEL: Record<BookingStatus, string> = {
  pending: "New request", confirmed: "Confirmed", paid: "Paid", "checked-in": "Checked in", completed: "Completed", cancelled: "Cancelled", declined: "Declined",
};
export const statusLabel = (s: BookingStatus) => STATUS_LABEL[s];
/** Colors for calendar bars, matching the badges. */
export const STATUS_BAR: Record<BookingStatus, string> = {
  pending: "bg-gold", confirmed: "bg-emerald/70", paid: "bg-emerald", "checked-in": "bg-night", completed: "bg-ink-soft/40", cancelled: "bg-[#9b3d2c]/40", declined: "bg-[#9b3d2c]/40",
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  return <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[0.7rem] font-semibold ring-1 ${STATUS_STYLE[status]}`}>{STATUS_LABEL[status]}</span>;
}

type Variant = "primary" | "secondary" | "ghost" | "danger" | "gold";
const VARIANT: Record<Variant, string> = {
  primary: "bg-emerald text-pearl hover:bg-emerald-dark",
  secondary: "border border-line bg-pearl text-night hover:border-gold",
  ghost: "text-ink-soft hover:bg-ivory hover:text-night",
  danger: "border border-[#9b3d2c]/30 text-[#9b3d2c] hover:bg-[#f6e6e2]",
  gold: "bg-gold text-night hover:bg-gold-light",
};
export function Button({ variant = "primary", className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${VARIANT[variant]} ${className}`}
    />
  );
}

export const inputClass =
  "w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm text-night placeholder:text-ink-soft/60 focus:border-gold focus:bg-pearl focus:outline-none focus:ring-2 focus:ring-gold/25";
export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-night">{label}</span>
      <div className="mt-1.5">{children}</div>
      {hint && <span className="mt-1 block text-xs text-ink-soft">{hint}</span>}
    </label>
  );
}

/** Right-side slide-over panel. Closes on Esc and backdrop click. */
export function Drawer({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    ref.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-night/40 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} className="absolute inset-y-0 right-0 flex w-full max-w-lg flex-col bg-pearl shadow-2xl outline-none animate-[fade-up_0.4s_ease-out]">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="font-display text-2xl text-night">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-2 text-ink-soft hover:bg-ivory hover:text-night">✕</button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer && <div className="border-t border-line bg-ivory/60 px-6 py-4">{footer}</div>}
      </div>
    </div>
  );
}

export function EmptyState({ title, body }: { title: string; body?: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-line px-6 py-12 text-center">
      <p className="font-display text-2xl text-night">{title}</p>
      {body && <p className="mt-1 text-sm text-ink-soft">{body}</p>}
    </div>
  );
}
