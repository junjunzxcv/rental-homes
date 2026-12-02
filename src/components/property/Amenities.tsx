import type { ReactNode } from "react";
import type { Amenity } from "@/lib/types";
import { T } from "@/i18n/T";

/** Human labels and line icons (24px, stroke = currentColor) for every amenity. */
export const amenityMeta: Record<Amenity, { label: string; icon: ReactNode }> = {
  wifi: {
    label: "Fast Wi-Fi",
    icon: (
      <>
        <path d="M2.5 9a14 14 0 0 1 19 0" />
        <path d="M5.5 12.5a9.5 9.5 0 0 1 13 0" />
        <path d="M8.5 16a5 5 0 0 1 7 0" />
        <circle cx="12" cy="19.2" r="0.9" fill="currentColor" />
      </>
    ),
  },
  aircon: {
    label: "Air conditioning",
    icon: (
      <>
        <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" />
        <path d="M9.5 3.5L12 5.5l2.5-2M9.5 20.5L12 18.5l2.5 2" />
      </>
    ),
  },
  kitchen: {
    label: "Full kitchen",
    icon: (
      <>
        <path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10" />
        <path d="M17 21V3c-2 1.5-3 4-3 7v3h3" />
      </>
    ),
  },
  parking: {
    label: "Free parking",
    icon: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
        <path d="M10 17V7h3.2a3 3 0 0 1 0 6H10" />
      </>
    ),
  },
  pool: {
    label: "Swimming pool",
    icon: (
      <>
        <path d="M2 17c1.7 0 1.7 1 3.3 1s1.7-1 3.4-1 1.6 1 3.3 1 1.7-1 3.3-1 1.7 1 3.4 1 1.6-1 3.3-1" />
        <path d="M2 21c1.7 0 1.7 1 3.3 1s1.7-1 3.4-1 1.6 1 3.3 1 1.7-1 3.3-1 1.7 1 3.4 1 1.6-1 3.3-1" opacity=".55" />
        <path d="M8 14V5a2 2 0 0 1 4 0M16 14V5a2 2 0 0 0-4 0M8 8h8M8 11.5h8" />
      </>
    ),
  },
  tv: {
    label: "Smart TV",
    icon: (
      <>
        <rect x="2.5" y="4.5" width="19" height="12.5" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </>
    ),
  },
  washer: {
    label: "Washing machine",
    icon: (
      <>
        <rect x="4" y="2.5" width="16" height="19" rx="2.5" />
        <circle cx="12" cy="13.5" r="4.5" />
        <path d="M7.5 6h1.5M12 6h4.5" />
      </>
    ),
  },
  "hot-shower": {
    label: "Hot shower",
    icon: (
      <>
        <path d="M4 21V7a4 4 0 0 1 8 0" />
        <path d="M9 10h6a3 3 0 0 0-6 0z" />
        <path d="M10 14l-.5 1.5M12 14v1.5M14 14l.5 1.5M10.5 18l-.5 1.5M13.5 18l.5 1.5" />
      </>
    ),
  },
  workspace: {
    label: "Dedicated workspace",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="10.5" rx="1.5" />
        <path d="M2 18.5h20M9 14.5l-1 4M15 14.5l1 4" />
      </>
    ),
  },
  "beach-access": {
    label: "Beach access",
    icon: (
      <>
        <path d="M3 12a9 9 0 0 1 18 0z" />
        <path d="M12 12l-3.5 9M7.5 12C8 8 9.8 4.5 12 3c2.2 1.5 4 5 4.5 9" />
        <path d="M4 21h14" />
      </>
    ),
  },
  balcony: {
    label: "Balcony or deck",
    icon: (
      <>
        <path d="M7 11V4h10v7" />
        <path d="M3 11h18M4 11v10M20 11v10M3 21h18M8 11v10M12 11v10M16 11v10" />
      </>
    ),
  },
  "bbq-grill": {
    label: "BBQ grill",
    icon: (
      <>
        <path d="M4 9h16a8 8 0 0 1-16 0z" />
        <path d="M8 16l-2 5M16 16l2 5M12 17v4" />
        <path d="M9 5.5c0-1 1-1.5 1-2.5M13 5.5c0-1 1-1.5 1-2.5" />
      </>
    ),
  },
  "pet-friendly": {
    label: "Pet friendly",
    icon: (
      <>
        <circle cx="6" cy="10" r="1.8" />
        <circle cx="9.5" cy="5.5" r="1.8" />
        <circle cx="14.5" cy="5.5" r="1.8" />
        <circle cx="18" cy="10" r="1.8" />
        <path d="M12 12c-2.6 0-5 3.2-5 5.6 0 1.6 1.3 2.4 2.6 2.4 1 0 1.5-.5 2.4-.5s1.4.5 2.4.5c1.3 0 2.6-.8 2.6-2.4 0-2.4-2.4-5.6-5-5.6z" />
      </>
    ),
  },
  generator: {
    label: "Backup generator",
    icon: <path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z" />,
  },
  security: {
    label: "24/7 security",
    icon: (
      <>
        <path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z" />
        <path d="M8.5 12l2.5 2.5 4.5-5" />
      </>
    ),
  },
};

export function AmenityIcon({ amenity, className = "h-5 w-5" }: { amenity: Amenity; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {amenityMeta[amenity].icon}
    </svg>
  );
}

export default function Amenities({ amenities }: { amenities: Amenity[] }) {
  return (
    <ul className="grid grid-cols-1 border-t border-line sm:grid-cols-2 sm:gap-x-10">
      {amenities.map((a) => (
        <li key={a} className="group flex items-center gap-5 border-b border-line py-4 text-night">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors duration-500 group-hover:border-gold group-hover:bg-gold-tint">
            <AmenityIcon amenity={a} className="h-[1.3rem] w-[1.3rem]" />
          </span>
          <span className="text-[0.95rem] tracking-wide">
            <T k={`property.amenity.${a}`} />
          </span>
        </li>
      ))}
    </ul>
  );
}
