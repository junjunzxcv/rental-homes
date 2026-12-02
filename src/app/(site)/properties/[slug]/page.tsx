import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProperty, properties } from "@/data/properties";
import { getAttractions, getReviews } from "@/data/extras";
import { formatPHP } from "@/lib/format";
import Gallery from "@/components/property/Gallery";
import Amenities from "@/components/property/Amenities";
import Reviews, { Stars } from "@/components/property/Reviews";
import LocationMap from "@/components/property/LocationMap";
import Nearby from "@/components/property/Nearby";
import SectionNav from "@/components/property/SectionNav";
import { PropertyDescription, PropertyHighlights, PropertyTagline } from "@/components/property/PropertyCopy";
import BookingWidget from "@/components/booking/BookingWidget";
import AvailabilityCalendar from "@/components/booking/AvailabilityCalendar";
import PropertyCard from "@/components/PropertyCard";
import Reveal from "@/components/motion/Reveal";
import { T } from "@/i18n/T";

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
    openGraph: { title: property.name, description, type: "website", images: cover ? [{ url: cover.src, alt: cover.alt }] : undefined },
  };
}

function Eyebrow({ k }: { k: string }) {
  return (
    <p className="flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-gold">
      <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
      <T k={k} />
    </p>
  );
}

function Heading({ k, vars }: { k: string; vars?: Record<string, string | number> }) {
  return (
    <h2 className="mt-3 font-display text-4xl font-normal leading-tight tracking-tight text-night sm:text-5xl">
      <T k={k} vars={vars} />
    </h2>
  );
}

const Hairline = () => <div className="my-14 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent sm:my-20" aria-hidden="true" />;

export default async function PropertyPage({ params }: Props) {
  const { slug } = await params;
  const property = getProperty(slug);
  if (!property) notFound();

  const { location, capacity, pricing } = property;
  const reviews = getReviews(slug);
  const attractions = getAttractions(slug);
  const more = properties.filter((p) => p.slug !== slug).slice(0, 3);

  const facts = [
    { k: "property.fact.guests", v: <T k="property.fact.guestsValue" vars={{ n: capacity.guests }} /> },
    { k: "property.fact.bedrooms", v: capacity.bedrooms },
    { k: "property.fact.beds", v: capacity.beds },
    { k: "property.fact.baths", v: capacity.baths },
  ];

  return (
    <article>
      <Gallery images={property.images} name={property.name}>
        <nav aria-label="Breadcrumb" className="text-xs font-medium uppercase tracking-[0.25em] text-pearl/75">
          <Link href="/" className="hover:text-gold-light"><T k="property.crumb.home" /></Link>
          <span className="mx-2 text-gold-light" aria-hidden="true">/</span>
          <Link href="/properties" className="hover:text-gold-light"><T k="property.crumb.homes" /></Link>
        </nav>
        <h1 className="mt-4 font-display text-5xl font-normal leading-[1.02] tracking-tight text-pearl sm:text-7xl lg:text-8xl">{property.name}</h1>
        <p className="mt-3 max-w-2xl font-display text-xl italic text-pearl/85 sm:text-2xl">
          <PropertyTagline property={property} />
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-pearl/85">
          <span className="flex items-center gap-2 text-gold-light">
            <Stars value={property.rating} />
            <span className="font-semibold text-pearl">{property.rating.toFixed(1)}</span>
            <span className="text-pearl/70">(<T k="property.reviews.count" vars={{ n: property.reviewCount }} />)</span>
          </span>
          <span aria-hidden="true" className="h-4 w-px bg-pearl/30" />
          <span>{location.area}, {location.city}, {location.province}</span>
          <span aria-hidden="true" className="h-4 w-px bg-pearl/30" />
          <span className="rounded-full border border-gold-light/50 px-3 py-0.5 text-xs uppercase tracking-[0.2em] text-gold-light">
            <T k={`property.type.${property.type}`} />
          </span>
        </div>
      </Gallery>

      <SectionNav />

      <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 pb-32 pt-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-20 lg:pt-20">
        <div className="min-w-0">
          {/* Overview */}
          <section id="overview" className="scroll-mt-24">
            <Reveal>
              <Eyebrow k="property.overview.eyebrow" />
              <Heading k="property.overview.title" vars={{ type: property.type.toLowerCase() }} />
            </Reveal>
            <Reveal delay={100}>
              <dl className="mt-10 grid grid-cols-2 border-y border-line sm:grid-cols-4">
                {facts.map((f, i) => (
                  <div key={f.k} className={`py-6 ${i > 0 ? "sm:border-l sm:border-line sm:pl-6" : ""} ${i % 2 === 1 ? "border-l border-line pl-6 sm:pl-6" : ""}`}>
                    <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-ink-soft"><T k={f.k} /></dt>
                    <dd className="mt-2 font-display text-3xl text-night">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={150} className="mt-12">
              <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-gold"><T k="property.highlights.title" /></h3>
              <div className="mt-5"><PropertyHighlights property={property} /></div>
            </Reveal>
            <Reveal className="mt-14">
              <Eyebrow k="property.about.eyebrow" />
              <h3 className="mt-3 font-display text-3xl text-night sm:text-4xl"><T k="property.about.title" /></h3>
              <div className="mt-6 max-w-2xl text-[1.05rem] leading-8 text-ink-soft"><PropertyDescription property={property} /></div>
            </Reveal>
          </section>

          <Hairline />

          {/* Amenities */}
          <section id="amenities" className="scroll-mt-24">
            <Reveal>
              <Eyebrow k="property.amenities.eyebrow" />
              <Heading k="property.amenities.title" />
            </Reveal>
            <Reveal delay={100} className="mt-10"><Amenities amenities={property.amenities} /></Reveal>
          </section>

          <Hairline />

          {/* Availability */}
          <section aria-labelledby="availability-title">
            <Reveal>
              <Eyebrow k="property.availability.eyebrow" />
              <h2 id="availability-title" className="mt-3 font-display text-4xl text-night sm:text-5xl"><T k="property.availability.title" /></h2>
              <p className="mt-4 text-sm text-ink-soft"><T k="property.availability.note" vars={{ n: pricing.minNights }} /></p>
            </Reveal>
            <Reveal delay={100} className="mt-8"><AvailabilityCalendar property={property} /></Reveal>
          </section>

          <Hairline />

          {/* Reviews */}
          <section id="reviews" className="scroll-mt-24">
            <Reveal>
              <Eyebrow k="property.reviews.eyebrow" />
              <Heading k="property.reviews.title" />
            </Reveal>
            <div className="mt-10"><Reviews reviews={reviews} rating={property.rating} reviewCount={property.reviewCount} /></div>
          </section>

          <Hairline />

          {/* Location */}
          <section id="location" className="scroll-mt-24">
            <Reveal>
              <Eyebrow k="property.location.eyebrow" />
              <Heading k="property.location.title" />
              <p className="mt-4 text-ink-soft">{location.area}, {location.city}, {location.province}</p>
            </Reveal>
            <Reveal delay={100} className="mt-8">
              <LocationMap name={property.name} label={`${location.area}, ${location.city}`} lat={property.coordinates.lat} lng={property.coordinates.lng} mapQuery={location.mapQuery} />
            </Reveal>
          </section>

          <Hairline />

          {/* Nearby */}
          <section id="nearby" className="scroll-mt-24">
            <Reveal>
              <Eyebrow k="property.nearby.eyebrow" />
              <Heading k="property.nearby.title" />
            </Reveal>
            <div className="mt-10"><Nearby attractions={attractions} /></div>
          </section>

          <Hairline />

          {/* House rules */}
          <section aria-labelledby="rules-title">
            <Reveal>
              <Eyebrow k="property.rules.eyebrow" />
              <h2 id="rules-title" className="mt-3 font-display text-4xl text-night sm:text-5xl"><T k="property.rules.title" /></h2>
            </Reveal>
            <Reveal delay={100} className="mt-8 grid gap-8 sm:grid-cols-[220px_minmax(0,1fr)]">
              <dl className="space-y-5 border-l border-gold/50 pl-5">
                <div>
                  <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-ink-soft"><T k="property.rules.checkIn" /></dt>
                  <dd className="mt-1 font-display text-2xl text-night"><T k="property.rules.after" vars={{ time: property.checkIn }} /></dd>
                </div>
                <div>
                  <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-ink-soft"><T k="property.rules.checkOut" /></dt>
                  <dd className="mt-1 font-display text-2xl text-night"><T k="property.rules.before" vars={{ time: property.checkOut }} /></dd>
                </div>
              </dl>
              <ul className="space-y-3 text-ink-soft">
                {property.houseRules.map((r) => (
                  <li key={r} className="flex gap-4"><span className="mt-3 h-px w-5 shrink-0 bg-gold" aria-hidden="true" />{r}</li>
                ))}
              </ul>
            </Reveal>
          </section>
        </div>

        {/* Booking column */}
        <aside id="book" aria-label="Book" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
          <BookingWidget property={property} />
        </aside>
      </div>

      {/* More homes */}
      <section className="bg-night py-20 text-pearl sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-gold-light"><T k="property.more.eyebrow" /></p>
              <h2 className="mt-3 font-display text-4xl sm:text-6xl"><T k="property.more.title" /></h2>
            </div>
            <Link href="/properties" className="border-b border-gold-light/60 pb-1 text-sm font-semibold uppercase tracking-[0.2em] text-gold-light transition-colors hover:text-pearl">
              <T k="property.more.all" /> →
            </Link>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p, i) => (
              <Reveal key={p.slug} delay={i * 120}><PropertyCard property={p} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile booking bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-pearl/90 px-5 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-4">
          <div>
            <p className="font-display text-2xl text-night">
              {formatPHP(pricing.nightly)} <span className="font-sans text-sm text-ink-soft"><T k="property.mobile.perNight" /></span>
            </p>
            <p className="text-xs text-ink-soft"><T k="property.mobile.min" vars={{ n: pricing.minNights }} /></p>
          </div>
          <a href="#book" className="rounded-full bg-emerald px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-pearl transition-colors hover:bg-emerald-dark">
            <T k="property.mobile.cta" />
          </a>
        </div>
      </div>
    </article>
  );
}
