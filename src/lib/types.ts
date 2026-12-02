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
  placeholder: true;         // marks demo data; remove when real data is added
}
