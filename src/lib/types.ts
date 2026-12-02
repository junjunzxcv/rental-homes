export type Amenity =
  | "wifi" | "aircon" | "kitchen" | "parking" | "pool" | "tv" | "washer"
  | "hot-shower" | "workspace" | "beach-access" | "balcony" | "bbq-grill"
  | "pet-friendly" | "generator" | "security";

export interface PropertyImage {
  src: string;      // path under /public, e.g. /placeholders/seaside-villa/1.svg
  alt: string;      // describes the room, e.g. "Living room"
  room: string;     // short label shown on gallery, e.g. "Living room"
}

export interface Property {
  slug: string;              // URL id, e.g. "seaside-villa"
  name: string;
  tagline: string;           // one short line for cards
  location: {
    area: string;            // e.g. "General Luna"
    city: string;            // e.g. "Siargao"
    province: string;        // e.g. "Surigao del Norte"
    mapQuery: string;        // text for a Google Maps link
  };
  pricing: {
    currency: "PHP";
    nightly: number;         // weekday nightly rate
    weekend: number;         // Fri & Sat nightly rate
    cleaningFee: number;     // once per stay
    minNights: number;
  };
  capacity: { guests: number; bedrooms: number; beds: number; baths: number };
  type: "Villa" | "House" | "Cabin" | "Condo" | "Townhouse";
  description: string[];     // paragraphs
  highlights: string[];      // 3-4 short bullets
  amenities: Amenity[];
  houseRules: string[];
  checkIn: string;           // "2:00 PM"
  checkOut: string;          // "11:00 AM"
  images: PropertyImage[];   // first image is the cover
  bookedRanges: { start: string; end: string }[]; // ISO dates, end exclusive (checkout day)
  rating: number;            // 0-5
  reviewCount: number;
  featured?: boolean;
  coordinates: { lat: number; lng: number }; // for the Google Map embed
  placeholder: true;         // marks demo data; remove when real data is added
}

export interface Review {
  name: string;        // guest first name + initial, e.g. "Mara L."
  from: string;        // e.g. "Quezon City"
  date: string;        // ISO month, e.g. "2026-10"
  rating: number;      // 1-5
  text: { en: string; tl: string };
}

export interface Attraction {
  name: string;
  kind: "beach" | "food" | "nature" | "shopping" | "activity" | "landmark";
  distance: string;    // e.g. "5 min walk", "12 min drive"
  description: { en: string; tl: string };
}

export interface PromoCode {
  code: string;                    // uppercase, e.g. "WELCOME10"
  kind: "percent" | "fixed";
  value: number;                   // 10 = 10% or ₱10 off depending on kind
  label: { en: string; tl: string };
  minNights?: number;
  validUntil?: string;             // ISO date inclusive
  slugs?: string[];                // limit to certain homes; omit = all homes
}
