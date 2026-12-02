/**
 * PLACEHOLDER DATA — replace with the client's real homes.
 * To add or edit a home: copy one object below, change the fields, and put its photos in
 * /public/properties/<slug>/ (then update the `images` paths). See README "Editing homes".
 */
import type { Property, PropertyImage } from "@/lib/types";

const rooms = ["Exterior", "Living room", "Bedroom", "Kitchen", "Bathroom", "View"] as const;
const placeholderImages = (slug: string): PropertyImage[] =>
  rooms.map((room, i) => ({ src: `/placeholders/${slug}/${i + 1}.svg`, alt: room, room }));

export const properties: Property[] = [
  {
    slug: "casa-alon-siargao",
    name: "Casa Alon",
    tagline: "Surf-side villa steps from Cloud 9",
    location: { area: "General Luna", city: "Siargao", province: "Surigao del Norte", mapQuery: "General Luna, Siargao" },
    pricing: { currency: "PHP", nightly: 8500, weekend: 9800, cleaningFee: 1500, minNights: 2 },
    capacity: { guests: 6, bedrooms: 3, beds: 4, baths: 2 },
    type: "Villa",
    description: [
      "A breezy three-bedroom villa wrapped in coconut palms, a short bike ride from Cloud 9 and the cafés of Tourism Road.",
      "Wake up to the sound of the sea, rinse off in the outdoor shower after a surf, and end the day on the wide lanai with the grill going.",
    ],
    highlights: ["5-minute walk to the beach", "Private plunge pool", "Surfboard rack and outdoor shower"],
    amenities: ["wifi", "aircon", "kitchen", "pool", "parking", "hot-shower", "bbq-grill", "beach-access", "generator"],
    houseRules: ["No smoking indoors", "Quiet hours 10 PM to 7 AM", "No parties or events"],
    checkIn: "2:00 PM", checkOut: "11:00 AM",
    images: placeholderImages("casa-alon-siargao"),
    bookedRanges: [{ start: "2026-12-18", end: "2026-12-22" }, { start: "2026-12-28", end: "2027-01-02" }],
    rating: 4.9, reviewCount: 38, featured: true, placeholder: true,
  },
  {
    slug: "pine-ridge-cabin-baguio",
    name: "Pine Ridge Cabin",
    tagline: "Cozy timber cabin among Baguio pines",
    location: { area: "Camp John Hay", city: "Baguio", province: "Benguet", mapQuery: "Camp John Hay, Baguio" },
    pricing: { currency: "PHP", nightly: 5200, weekend: 6400, cleaningFee: 900, minNights: 1 },
    capacity: { guests: 4, bedrooms: 2, beds: 2, baths: 1 },
    type: "Cabin",
    description: [
      "A warm two-bedroom timber cabin tucked into the pine forest, ten minutes from Session Road.",
      "Light the fireplace, brew local coffee, and watch the fog roll through the trees from the deck.",
    ],
    highlights: ["Wood-burning fireplace", "Forest-view deck", "Free parking for 2 cars"],
    amenities: ["wifi", "kitchen", "parking", "tv", "hot-shower", "workspace", "balcony"],
    houseRules: ["No smoking", "Pets on request", "Quiet hours 10 PM to 7 AM"],
    checkIn: "3:00 PM", checkOut: "12:00 PM",
    images: placeholderImages("pine-ridge-cabin-baguio"),
    bookedRanges: [{ start: "2026-12-11", end: "2026-12-14" }, { start: "2026-12-24", end: "2026-12-27" }],
    rating: 4.8, reviewCount: 52, featured: true, placeholder: true,
  },
  {
    slug: "the-loft-bgc",
    name: "The Loft BGC",
    tagline: "Skyline loft in the heart of Bonifacio Global City",
    location: { area: "Bonifacio Global City", city: "Taguig", province: "Metro Manila", mapQuery: "Bonifacio Global City, Taguig" },
    pricing: { currency: "PHP", nightly: 4800, weekend: 5500, cleaningFee: 800, minNights: 1 },
    capacity: { guests: 3, bedrooms: 1, beds: 2, baths: 1 },
    type: "Condo",
    description: [
      "A high-ceilinged loft on the 32nd floor with floor-to-ceiling windows over the BGC skyline.",
      "Walk to High Street, restaurants and offices. Fast fiber internet and a proper desk make it ideal for work trips.",
    ],
    highlights: ["Fiber internet, 300 Mbps", "Building pool and gym", "Walk to High Street"],
    amenities: ["wifi", "aircon", "kitchen", "pool", "tv", "washer", "workspace", "security", "hot-shower"],
    houseRules: ["No smoking", "No pets", "Register guests with building security"],
    checkIn: "2:00 PM", checkOut: "12:00 PM",
    images: placeholderImages("the-loft-bgc"),
    bookedRanges: [{ start: "2026-12-05", end: "2026-12-08" }, { start: "2026-12-15", end: "2026-12-17" }],
    rating: 4.7, reviewCount: 91, placeholder: true,
  },
  {
    slug: "bahay-kubo-retreat-batangas",
    name: "Bahay Kubo Retreat",
    tagline: "Family beach house on the Batangas coast",
    location: { area: "Laiya", city: "San Juan", province: "Batangas", mapQuery: "Laiya, San Juan, Batangas" },
    pricing: { currency: "PHP", nightly: 12000, weekend: 14500, cleaningFee: 2000, minNights: 2 },
    capacity: { guests: 12, bedrooms: 4, beds: 7, baths: 3 },
    type: "House",
    description: [
      "A big, easygoing beach house built for family reunions and barkada trips, right on the sand at Laiya.",
      "A full kitchen, a long dining table under the trees, and a pool for the kids make it easy to stay in all weekend.",
    ],
    highlights: ["Beachfront, direct sand access", "Sleeps 12", "Videoke and outdoor dining area"],
    amenities: ["wifi", "aircon", "kitchen", "pool", "parking", "tv", "bbq-grill", "beach-access", "generator", "security"],
    houseRules: ["No smoking indoors", "Videoke until 10 PM", "Max 12 overnight guests"],
    checkIn: "2:00 PM", checkOut: "11:00 AM",
    images: placeholderImages("bahay-kubo-retreat-batangas"),
    bookedRanges: [{ start: "2026-12-12", end: "2026-12-14" }, { start: "2026-12-30", end: "2027-01-03" }],
    rating: 4.9, reviewCount: 27, featured: true, placeholder: true,
  },
  {
    slug: "lakeview-house-tagaytay",
    name: "Lakeview House",
    tagline: "Taal Lake views and cool Tagaytay air",
    location: { area: "Tagaytay Ridge", city: "Tagaytay", province: "Cavite", mapQuery: "Tagaytay Ridge, Tagaytay" },
    pricing: { currency: "PHP", nightly: 7500, weekend: 8900, cleaningFee: 1200, minNights: 1 },
    capacity: { guests: 8, bedrooms: 3, beds: 4, baths: 2 },
    type: "House",
    description: [
      "A modern three-bedroom house on the ridge with a wide garden facing Taal Volcano and the lake.",
      "Close to the best bulalo spots and cafés, yet quiet enough for a slow weekend away from the city.",
    ],
    highlights: ["Unblocked Taal Lake view", "Garden with fire pit", "One hour from Manila"],
    amenities: ["wifi", "kitchen", "parking", "tv", "washer", "hot-shower", "bbq-grill", "balcony", "pet-friendly"],
    houseRules: ["No smoking indoors", "Pets welcome (max 2)", "Quiet hours 10 PM to 7 AM"],
    checkIn: "2:00 PM", checkOut: "11:00 AM",
    images: placeholderImages("lakeview-house-tagaytay"),
    bookedRanges: [{ start: "2026-12-19", end: "2026-12-21" }],
    rating: 4.8, reviewCount: 64, placeholder: true,
  },
  {
    slug: "coral-townhouse-cebu",
    name: "Coral Townhouse",
    tagline: "Island townhouse near Mactan's dive spots",
    location: { area: "Punta Engaño", city: "Lapu-Lapu", province: "Cebu", mapQuery: "Punta Engaño, Lapu-Lapu, Cebu" },
    pricing: { currency: "PHP", nightly: 6200, weekend: 7200, cleaningFee: 1000, minNights: 2 },
    capacity: { guests: 6, bedrooms: 2, beds: 3, baths: 2 },
    type: "Townhouse",
    description: [
      "A bright two-storey townhouse 20 minutes from Mactan airport, close to island-hopping and dive shops.",
      "Roof deck sunsets, a full kitchen for fresh seafood from the market, and secure parking inside the gate.",
    ],
    highlights: ["20 minutes from the airport", "Roof deck with sunset view", "Near dive and island-hopping tours"],
    amenities: ["wifi", "aircon", "kitchen", "parking", "tv", "washer", "hot-shower", "balcony", "security"],
    houseRules: ["No smoking", "No pets", "Quiet hours 10 PM to 7 AM"],
    checkIn: "2:00 PM", checkOut: "11:00 AM",
    images: placeholderImages("coral-townhouse-cebu"),
    bookedRanges: [{ start: "2026-12-08", end: "2026-12-11" }, { start: "2026-12-23", end: "2026-12-26" }],
    rating: 4.6, reviewCount: 33, placeholder: true,
  },
];

export const getProperty = (slug: string) => properties.find((p) => p.slug === slug);
export const cities = Array.from(new Set(properties.map((p) => p.location.city)));
