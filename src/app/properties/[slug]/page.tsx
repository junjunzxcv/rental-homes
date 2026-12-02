import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProperty, properties } from "@/data/properties";
import { formatPHP } from "@/lib/format";
import type { Property } from "@/lib/types";
import Gallery from "@/components/property/Gallery";
import Amenities from "@/components/property/Amenities";
import BookingWidget from "@/components/booking/BookingWidget";
import AvailabilityCalendar from "@/components/booking/AvailabilityCalendar";
import PropertyCard from "@/components/PropertyCard";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const property = getProperty(slug);
  if (!property) return { title: "Home not found" };

  const { location } = property;
  const description = `${property.tagline}. ${property.type} for up to ${property.capacity.guests} guests in ${location.area}, ${location.city}. From ${formatPHP(property.pricing.nightly)} per night.`;
  const cover = property.images[0];

  return {
    title: `${property.name} · ${location.city}`,
    description,
    openGraph: {
      title: property.name,
      description,
      type: "website",
      images: cover ? [{ url: cover.src, alt: cover.alt }] : undefined,
    },
  };
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function SectionHeading({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-display text-2xl font-medium tracking-tight text-ink sm:text-[1.75rem]">
      {children}
    </h2>
  );
}

function Star({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="currentColor" aria-hidden="true">
      <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" />
    </svg>
  );
}

function Fact({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-shell px-4 py-3">
      <span className="text-lagoon">{icon}</span>
      <div className="leading-tight">
        <dt className="text-xs uppercase tracking-wider text-ink-soft">{label}</dt>
        <dd className="font-medium text-ink">{value}</dd>
      </div>
    </div>
  );
}

const iconProps = {
  viewBox: "0 0 24 24",
  className: "h-5 w-5",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export default async function PropertyPage({ params }: Props) {
  const { slug } = await params;
  const property = getProperty(slug);
  if (!property) notFound();

  const { location, capacity, pricing } = property;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.mapQuery)}`;
  const more = moreHomes(property);

  return (
    <main className="flex-1 pb-28 lg:pb-0">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="pt-6 text-sm text-ink-soft">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-ink hover:underline underline-offset-4">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/properties" className="hover:text-ink hover:underline underline-offset-4">
                Homes
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {property.name}
            </li>
          </ol>
        </nav>

        {/* Title */}
        <header className="pb-6 pt-4 sm:pt-6">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-terracotta">
            {property.type} · {location.city}
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium leading-[1.05] tracking-tight text-ink sm:text-5xl">
            {property.name}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-soft">
            <span className="inline-flex items-center gap-1 font-medium text-ink">
              <Star className="h-4 w-4 text-terracotta" />
              {property.rating.toFixed(1)}
              <span className="sr-only">out of 5 stars,</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{plural(property.reviewCount, "review")}</span>
            <span aria-hidden="true">·</span>
            <span>
              {location.area}, {location.city}, {location.province}
            </span>
          </div>
        </header>

        <Gallery images={property.images} name={property.name} />

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
          {/* Left column */}
          <div className="min-w-0 space-y-12">
            {/* Overview */}
            <section aria-labelledby="overview">
              <SectionHeading id="overview">
                Entire {property.type.toLowerCase()} hosted by the owner
              </SectionHeading>
              <p className="mt-2 text-lg text-ink-soft">{property.tagline}</p>
              <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Fact
                  label="Guests"
                  value={`Up to ${capacity.guests}`}
                  icon={
                    <svg {...iconProps}>
                      <circle cx="9" cy="8" r="3.5" />
                      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6" />
                    </svg>
                  }
                />
                <Fact
                  label="Bedrooms"
                  value={String(capacity.bedrooms)}
                  icon={
                    <svg {...iconProps}>
                      <path d="M3 20V5M3 15h18v5M21 15v-3a3 3 0 0 0-3-3h-8v6" />
                      <circle cx="6.5" cy="11" r="1.8" />
                    </svg>
                  }
                />
                <Fact
                  label="Beds"
                  value={String(capacity.beds)}
                  icon={
                    <svg {...iconProps}>
                      <path d="M2 19v-6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6M2 16h20M5 11V6.5A1.5 1.5 0 0 1 6.5 5h11A1.5 1.5 0 0 1 19 6.5V11" />
                      <rect x="6.5" y="8" width="4" height="3" rx="1" />
                      <rect x="13.5" y="8" width="4" height="3" rx="1" />
                    </svg>
                  }
                />
                <Fact
                  label="Baths"
                  value={String(capacity.baths)}
                  icon={
                    <svg {...iconProps}>
                      <path d="M3 12h18v2a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM6 12V5.5A2.5 2.5 0 0 1 10.5 4M7 20l-1 2M17 20l1 2" />
                    </svg>
                  }
                />
              </dl>
            </section>

            {/* Highlights */}
            {property.highlights.length > 0 && (
              <section aria-labelledby="highlights" className="rounded-2xl bg-terracotta-tint/60 p-6 sm:p-8">
                <h2 id="highlights" className="sr-only">
                  Highlights
                </h2>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {property.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-ink">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terracotta text-white">
                        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                          <path d="M5 10.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="font-medium">{h}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Description */}
            <section aria-labelledby="about" className="border-t border-line pt-12">
              <SectionHeading id="about">About this home</SectionHeading>
              <div className="mt-5 max-w-prose space-y-4 text-[1.0625rem] leading-relaxed text-ink-soft">
                {property.description.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>

            {/* Amenities */}
            <section aria-labelledby="amenities" className="border-t border-line pt-12">
              <SectionHeading id="amenities">What this place offers</SectionHeading>
              <div className="mt-6">
                <Amenities amenities={property.amenities} />
              </div>
            </section>

            {/* Availability */}
            <section aria-labelledby="availability" className="border-t border-line pt-12">
              <SectionHeading id="availability">Availability</SectionHeading>
              <p className="mt-2 text-ink-soft">
                Minimum stay of {plural(pricing.minNights, "night")}. Greyed-out dates are already booked.
              </p>
              <div className="mt-6">
                <AvailabilityCalendar property={property} />
              </div>
            </section>

            {/* House rules */}
            <section aria-labelledby="rules" className="border-t border-line pt-12">
              <SectionHeading id="rules">House rules</SectionHeading>
              <dl className="mt-6 grid grid-cols-2 gap-3 sm:max-w-md">
                <div className="rounded-2xl border border-line bg-shell px-4 py-3">
                  <dt className="text-xs uppercase tracking-wider text-ink-soft">Check-in</dt>
                  <dd className="mt-0.5 font-display text-xl text-ink">After {property.checkIn}</dd>
                </div>
                <div className="rounded-2xl border border-line bg-shell px-4 py-3">
                  <dt className="text-xs uppercase tracking-wider text-ink-soft">Check-out</dt>
                  <dd className="mt-0.5 font-display text-xl text-ink">Before {property.checkOut}</dd>
                </div>
              </dl>
              <ul className="mt-6 space-y-3 text-ink">
                {property.houseRules.map((rule) => (
                  <li key={rule} className="flex items-start gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" aria-hidden="true" />
                    {rule}
                  </li>
                ))}
              </ul>
            </section>

            {/* Location */}
            <section aria-labelledby="location" className="border-t border-line pt-12">
              <SectionHeading id="location">Where you&apos;ll be</SectionHeading>
              <p className="mt-2 text-ink-soft">
                {location.area}, {location.city}, {location.province}
              </p>
              <MapPlaceholder label={`${location.area}, ${location.city}`} href={mapsUrl} />
              <p className="mt-3 text-sm text-ink-soft">
                The exact address is shared after your booking is confirmed.
              </p>
            </section>
          </div>

          {/* Right column: booking */}
          <aside aria-label="Book this home" className="lg:relative">
            <div id="book" className="scroll-mt-24 lg:sticky lg:top-24">
              <BookingWidget property={property} />
            </div>
          </aside>
        </div>

        {/* More homes */}
        {more.length > 0 && (
          <section aria-labelledby="more-homes" className="mt-20 border-t border-line pb-20 pt-14">
            <div className="flex items-end justify-between gap-4">
              <SectionHeading id="more-homes">More homes you may like</SectionHeading>
              <Link
                href="/properties"
                className="hidden shrink-0 text-sm font-medium text-lagoon underline-offset-4 hover:underline sm:inline"
              >
                View all homes
              </Link>
            </div>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <PropertyCard key={p.slug} property={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile booking bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-shell/95 px-4 py-3 shadow-[0_-8px_24px_-12px_rgba(29,43,42,0.25)] backdrop-blur pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="leading-tight">
            <p>
              <span className="font-display text-xl font-semibold text-terracotta">{formatPHP(pricing.nightly)}</span>
              <span className="text-sm text-ink-soft"> / night</span>
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-soft">
              <Star className="h-3 w-3 text-terracotta" />
              {property.rating.toFixed(1)} · {plural(pricing.minNights, "night")} min
            </p>
          </div>
          <a
            href="#book"
            className="rounded-full bg-lagoon px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-lagoon-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon"
          >
            Check availability
          </a>
        </div>
      </div>
    </main>
  );
}

/** Up to 3 other homes, starting after the current one so each page shows a different mix. */
function moreHomes(current: Property): Property[] {
  const i = properties.findIndex((p) => p.slug === current.slug);
  const rotated = [...properties.slice(i + 1), ...properties.slice(0, i)];
  return rotated.slice(0, 3);
}

function MapPlaceholder({ label, href }: { label: string; href: string }) {
  return (
    <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-lagoon-tint sm:aspect-[2/1]">
      {/* Stylised map: coastline, roads and contour lines */}
      <svg
        viewBox="0 0 800 400"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="800" height="400" fill="#e3eeec" />
        <path d="M520 0C560 80 500 140 560 210s170 70 160 190h80V0z" fill="#c9e0dc" />
        <path d="M540 0C575 80 520 140 578 205s160 75 150 195" fill="none" stroke="#fffdf9" strokeWidth="3" />
        <g fill="none" stroke="#1f5c57" strokeOpacity="0.09" strokeWidth="1.5">
          <path d="M40 330c80-40 120-130 210-120s110 90 200 60" />
          <path d="M20 280c90-50 130-140 230-135s120 80 210 45" />
          <path d="M60 120c60-30 130-60 200-20s90 70 150 40" />
          <path d="M80 80c50-20 110-40 170-10s80 50 130 30" />
        </g>
        <g fill="none" stroke="#fffdf9" strokeLinecap="round">
          <path d="M0 250C150 230 260 260 400 200s200-40 260-120" strokeWidth="10" />
          <path d="M210 0c20 120-10 210 40 400" strokeWidth="6" />
          <path d="M400 200c30 60 30 120 90 200" strokeWidth="5" />
          <path d="M0 110c120 20 220-10 330 20" strokeWidth="4" />
        </g>
      </svg>

      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-terracotta text-white shadow-lg ring-8 ring-terracotta/20">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 11.5L12 4l9 7.5M5.5 9.5V20h13V9.5" />
            <path d="M10 20v-5h4v5" />
          </svg>
        </span>
        <span className="-mt-1 h-3 w-3 rotate-45 bg-terracotta" aria-hidden="true" />
      </div>

      <div className="absolute inset-x-3 bottom-3 flex flex-col gap-2 rounded-xl bg-shell/95 p-3 shadow-sm backdrop-blur sm:inset-x-auto sm:left-4 sm:right-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-ink">{label}</p>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-lagoon px-4 py-2 text-sm font-semibold text-white transition hover:bg-lagoon-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon"
        >
          Open in Google Maps
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M8 4H4v12h12v-4M11 3h6v6M17 3l-8 8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
