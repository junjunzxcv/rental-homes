/**
 * Client-side booking request submission.
 *
 * There is NO online payment: a guest sends a request, the owner confirms by email/phone,
 * and the guest pays via GCash or bank transfer afterwards.
 */

export interface BookingRequestPayload {
  slug: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  guests: number;
  fullName: string;
  email: string;
  phone: string;
  arrivalTime: string;
  specialRequests?: string;
  agreedToHouseRules: boolean;
  /** Promo code the guest applied (uppercase). The server must re-validate it. */
  promoCode?: string;
  /** Quoted total shown to the guest (server must recompute — never trust this). */
  quotedTotal: number;
}

export type BookingRequestResult =
  | { ok: true; reference: string }
  | { ok: false; error: string };

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I

function makeReference(): string {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  return "TS-" + Array.from(bytes, (b) => REF_ALPHABET[b % REF_ALPHABET.length]).join("");
}

/**
 * Submit a booking request.
 *
 * TODO(backend): replace the mock below with a real call once POST /api/bookings exists, e.g.
 *
 *   const res = await fetch("/api/bookings", {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify(payload),
 *   });
 *   const data = await res.json();
 *   return res.ok ? { ok: true, reference: data.reference } : { ok: false, error: data.error ?? "Something went wrong." };
 */
export async function submitBookingRequest(payload: BookingRequestPayload): Promise<BookingRequestResult> {
  void payload;
  await new Promise((resolve) => setTimeout(resolve, 800));
  return { ok: true, reference: makeReference() };
}
