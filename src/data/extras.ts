/**
 * PLACEHOLDER reviews, nearby attractions and Tagalog copy for each home (fictional sample content).
 * Keyed by property slug.
 */
import type { Attraction, Review } from "@/lib/types";

export const reviewsBySlug: Record<string, Review[]> = {
  "casa-alon-siargao": [
    { name: "Mara L.", from: "Quezon City", date: "2026-10", rating: 5, text: { en: "Waking up to the waves was magical. The pool was spotless and the host replied within minutes.", tl: "Ang sarap gumising sa tunog ng alon. Malinis ang pool at mabilis sumagot ang host." } },
  ],
};

export const attractionsBySlug: Record<string, Attraction[]> = {
  "casa-alon-siargao": [
    { name: "Cloud 9 Boardwalk", kind: "beach", distance: "5 min walk", description: { en: "Siargao's famous surf break and sunset boardwalk.", tl: "Ang sikat na surf spot at boardwalk ng Siargao." } },
  ],
};

/** Optional Tagalog versions of each home's tagline and description. Falls back to English. */
export const tagalogBySlug: Record<string, { tagline: string; description: string[]; highlights?: string[] }> = {};

export const getReviews = (slug: string) => reviewsBySlug[slug] ?? [];
export const getAttractions = (slug: string) => attractionsBySlug[slug] ?? [];
