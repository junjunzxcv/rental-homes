"use client";

/**
 * In-memory demo store for the owner dashboard. Everything resets on reload — there is no backend yet.
 * Screens read with `useAdmin()` and change data with its action functions.
 */
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { properties } from "@/data/properties";
import { promoCodes, longStayTiers } from "@/data/promos";
import { reviewsBySlug } from "@/data/extras";

const SAMPLE_REPLIES = [
  "Salamat, {name}! It was a joy hosting you. Come back anytime.",
  "Thank you so much, {name}. We're happy the place felt like home. See you again!",
  "Maraming salamat, {name}! Your kind words mean a lot to our team.",
];
import type { PromoCode, Review } from "@/lib/types";
import { demoBlocks, demoBookings, demoGuests, type DemoBlock, type DemoBooking, type DemoGuest } from "./demoData";

export interface HomeSettings {
  slug: string;
  listed: boolean;
  nightly: number;
  weekend: number;
  cleaningFee: number;
  minNights: number;
}
export interface DemoPromo extends PromoCode { id: string; active: boolean; uses: number }
export interface DemoReview extends Review { id: string; slug: string; reply?: string }
export type StaffRole = "Owner" | "Manager" | "Housekeeping";
export interface StaffMember { id: string; name: string; email: string; role: StaffRole; active: boolean }
export interface BusinessSettings {
  businessName: string;
  email: string;
  phone: string;
  gcashName: string;
  gcashNumber: string;
  bankName: string;
  bankAccountName: string;
  bankAccountNumber: string;
  autoReply: string;
}

interface AdminState {
  bookings: DemoBooking[];
  guests: DemoGuest[];
  blocks: DemoBlock[];
  homes: HomeSettings[];
  promos: DemoPromo[];
  longStay: typeof longStayTiers;
  reviews: DemoReview[];
  staff: StaffMember[];
  settings: BusinessSettings;
}

const initialState = (): AdminState => ({
  bookings: demoBookings.map((b) => ({ ...b })),
  guests: demoGuests,
  blocks: demoBlocks.map((b) => ({ ...b })),
  homes: properties.map((p) => ({
    slug: p.slug,
    listed: true,
    nightly: p.pricing.nightly,
    weekend: p.pricing.weekend,
    cleaningFee: p.pricing.cleaningFee,
    minNights: p.pricing.minNights,
  })),
  promos: promoCodes.map((p, i) => ({ ...p, id: `promo-${i + 1}`, active: true, uses: demoBookings.filter((b) => b.promoCode === p.code).length })),
  longStay: longStayTiers,
  reviews: Object.entries(reviewsBySlug).flatMap(([slug, list]) => list.map((r, i) => ({ ...r, slug, id: `${slug}-${i}`, reply: i >= 2 ? SAMPLE_REPLIES[i % SAMPLE_REPLIES.length].replace("{name}", r.name.split(" ")[0]) : undefined }))),
  staff: [
    { id: "s1", name: "Maria Santos", email: "owner@example.com", role: "Owner", active: true },
    { id: "s2", name: "Jun Dela Cruz", email: "manager@example.com", role: "Manager", active: true },
    { id: "s3", name: "Lorna Reyes", email: "housekeeping@example.com", role: "Housekeeping", active: true },
  ],
  settings: {
    businessName: "Tahanan Stays",
    email: "hello@example.com",
    phone: "+63 900 000 0000",
    gcashName: "Maria S.",
    gcashNumber: "0917 000 0000",
    bankName: "BPI",
    bankAccountName: "Tahanan Stays",
    bankAccountNumber: "0000-0000-00",
    autoReply: "Salamat for your request! We'll confirm your dates within 24 hours.",
  },
});

export interface Toast { id: number; message: string; tone: "success" | "info" | "danger" }

interface AdminCtx extends AdminState {
  updateBooking: (id: string, patch: Partial<DemoBooking>) => void;
  addBlock: (block: Omit<DemoBlock, "id">) => void;
  removeBlock: (id: string) => void;
  updateHome: (slug: string, patch: Partial<HomeSettings>) => void;
  upsertPromo: (promo: DemoPromo) => void;
  removePromo: (id: string) => void;
  replyToReview: (id: string, reply: string) => void;
  upsertStaff: (member: StaffMember) => void;
  updateSettings: (patch: Partial<BusinessSettings>) => void;
  resetDemo: () => void;
  toasts: Toast[];
  /** Show a short confirmation in the corner, e.g. toast("Booking approved"). */
  toast: (message: string, tone?: Toast["tone"]) => void;
  dismissToast: (id: number) => void;
  /** Lookups */
  guestById: (id: string) => DemoGuest | undefined;
}

const Ctx = createContext<AdminCtx | null>(null);
let toastSeq = 0;

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AdminState>(initialState);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismissToast = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const toast = useCallback(
    (message: string, tone: Toast["tone"] = "success") => {
      const id = ++toastSeq;
      setToasts((t) => [...t, { id, message, tone }]);
      setTimeout(() => dismissToast(id), 3500);
    },
    [dismissToast],
  );

  const value = useMemo<AdminCtx>(() => {
    const set = (fn: (s: AdminState) => Partial<AdminState>) => setState((s) => ({ ...s, ...fn(s) }));
    return {
      ...state,
      toasts,
      toast,
      dismissToast,
      guestById: (id) => state.guests.find((g) => g.id === id),
      updateBooking: (id, patch) => set((s) => ({ bookings: s.bookings.map((b) => (b.id === id ? { ...b, ...patch } : b)) })),
      addBlock: (block) => set((s) => ({ blocks: [...s.blocks, { ...block, id: `blk-${Date.now()}` }] })),
      removeBlock: (id) => set((s) => ({ blocks: s.blocks.filter((b) => b.id !== id) })),
      updateHome: (slug, patch) => set((s) => ({ homes: s.homes.map((h) => (h.slug === slug ? { ...h, ...patch } : h)) })),
      upsertPromo: (promo) =>
        set((s) => ({ promos: s.promos.some((p) => p.id === promo.id) ? s.promos.map((p) => (p.id === promo.id ? promo : p)) : [...s.promos, promo] })),
      removePromo: (id) => set((s) => ({ promos: s.promos.filter((p) => p.id !== id) })),
      replyToReview: (id, reply) => set((s) => ({ reviews: s.reviews.map((r) => (r.id === id ? { ...r, reply } : r)) })),
      upsertStaff: (m) => set((s) => ({ staff: s.staff.some((x) => x.id === m.id) ? s.staff.map((x) => (x.id === m.id ? m : x)) : [...s.staff, m] })),
      updateSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
      resetDemo: () => setState(initialState()),
    };
  }, [state, toasts, toast, dismissToast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAdmin() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAdmin must be used inside <AdminProvider>");
  return ctx;
}
