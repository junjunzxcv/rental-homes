/**
 * PLACEHOLDER promo codes and long-stay discounts — edit freely.
 * Promo codes are checked in the browser only for now; once bookings are saved on a server,
 * the server must re-check them.
 */
import type { PromoCode } from "@/lib/types";

export const promoCodes: PromoCode[] = [
  { code: "WELCOME10", kind: "percent", value: 10, label: { en: "10% off your first stay", tl: "10% diskwento sa unang stay mo" } },
  { code: "BARKADA2K", kind: "fixed", value: 2000, minNights: 3, label: { en: "₱2,000 off stays of 3+ nights", tl: "₱2,000 bawas sa 3+ gabi" } },
  { code: "SUMMER15", kind: "percent", value: 15, validUntil: "2027-05-31", label: { en: "15% off until May 31, 2027", tl: "15% diskwento hanggang Mayo 31, 2027" } },
];

/** Automatic long-stay discounts, applied to the nightly total (not the cleaning fee). Highest matching tier wins. */
export const longStayTiers = [
  { minNights: 28, percent: 20, label: { en: "Monthly stay discount", tl: "Diskwento sa buwanang stay" } },
  { minNights: 7, percent: 10, label: { en: "Weekly stay discount", tl: "Diskwento sa lingguhang stay" } },
];
