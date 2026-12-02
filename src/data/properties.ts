/**
 * PLACEHOLDER DATA — replace with the client's real homes.
 * To add or edit a home: copy one object below, change the fields, and put its photos in
 * /public/properties/<slug>/ (then update the `images` paths). See README "Editing homes".
 */
import type { Property, PropertyImage } from "@/lib/types";

const rooms = ["Exterior", "Living room", "Bedroom", "Kitchen", "Bathroom", "View"] as const;
/**
 * SAMPLE PHOTOS from Unsplash (free to use under the Unsplash License) — stand-ins until the
 * client's own photos arrive. To use real photos: put them in /public/properties/<slug>/ and
 * replace the list for that home with local paths, e.g. "/properties/casa-alon-siargao/1.jpg".
 */
const samplePhotos: Record<string, string[]> = {
  "casa-alon-siargao": ["1745761320791-5ae142edee8c", "1721222203415-69033eaf3bd1", "1616486029423-aaa4789e8c9a", "1556912173-3bb406ef7e77", "1584622650111-993a426fbf0a", "1695051702427-1c24ce3682e7"],
  "pine-ridge-cabin-baguio": ["1725304578757-7fed2a612431", "1633330977020-2bdfb8530cc2", "1586105251261-72a756497a11", "1656402887556-e727ffe1f6d7", "1733426107854-ee00a25d72a7", "1583606638441-b9c746100447"],
  "the-loft-bgc": ["1769053273416-2beaa2883987", "1633505899118-4ca6bd143043", "1566665797739-1674de7a421a", "1588854337236-6889d631faa8", "1742134131017-44d377a611b1", "1588458977838-bdf7b9d8700e"],
  "bahay-kubo-retreat-batangas": ["1499793983690-e29da59ef1c2", "1618221195710-dd6b41faaea6", "1595526114035-0d45ed16cfbf", "1771372125074-5c7c4332095f", "1781344334947-60c704bafd51", "1531761535209-180857e963b9"],
  "lakeview-house-tagaytay": ["1766603636700-e9d80473f40f", "1628744876497-eb30460be9f6", "1770941633927-b7a15557e0e1", "1771371854543-bb274762389e", "1776525433347-13ffc965601a", "1760982274405-5f3286a46a37"],
  "coral-townhouse-cebu": ["1625283518755-6047df2fb180", "1567767292278-a4f21aa2d36e", "1560185893-a55cbc8c57e8", "1507089947368-19c1da9775ae", "1631889993959-41b4e9c6e3c5", "1764099906694-966ae25c748b"],
};
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

const placeholderImages = (slug: string): PropertyImage[] =>
  rooms.map((room, i) => {
    const id = samplePhotos[slug]?.[i];
    return { src: id ? unsplash(id) : `/placeholders/${slug}/${i + 1}.svg`, alt: room, room };
  });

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
    coordinates: { lat: 9.813, lng: 126.161 },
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
    coordinates: { lat: 16.3976, lng: 120.6156 },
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
    coordinates: { lat: 14.5509, lng: 121.0503 },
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
    coordinates: { lat: 13.665, lng: 121.406 },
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
    coordinates: { lat: 14.11, lng: 120.96 },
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
    coordinates: { lat: 10.327, lng: 124.019 },
    bookedRanges: [{ start: "2026-12-08", end: "2026-12-11" }, { start: "2026-12-23", end: "2026-12-26" }],
    rating: 4.6, reviewCount: 33, placeholder: true,
  },
];

export const getProperty = (slug: string) => properties.find((p) => p.slug === slug);
export const cities = Array.from(new Set(properties.map((p) => p.location.city)));
