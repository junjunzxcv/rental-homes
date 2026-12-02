import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import PropertyCard from "@/components/PropertyCard";
import SearchBar from "@/components/SearchBar";
import { cities, properties } from "@/data/properties";
import { formatPHP } from "@/lib/format";
import { site } from "@/lib/site";

const isSvg = (src: string) => src.endsWith(".svg");

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">{children}</p>
  );
}

const benefits: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: "No booking fees",
    body: "The price you see is the price you pay — no platform service charges added at checkout.",
    icon: (
      <>
        <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-9Z" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M4 4l16 16" />
      </>
    ),
  },
  {
    title: "Talk to the owner",
    body: "Message us directly on Messenger, Viber or email. Real answers from the people who look after the home.",
    icon: (
      <>
        <path d="M20 11.5c0 4-3.6 7-8 7-1 0-2-.2-2.9-.5L5 19.5l1.1-3.3C4.8 15 4 13.3 4 11.5c0-4 3.6-7 8-7s8 3 8 7Z" />
        <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" strokeWidth="2.4" />
      </>
    ),
  },
  {
    title: "Flexible check-in",
    body: "Early arrival or a late flight? Tell us your plans and we'll do our best to work around them.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
  },
  {
    title: "Verified homes",
    body: "Every home is one we manage ourselves — cleaned, checked and stocked before you arrive.",
    icon: (
      <>
        <path d="M12 3.5 5 6v5.5c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6l-7-2.5Z" />
        <path d="m9 12 2.2 2.2L15.5 10" />
      </>
    ),
  },
];

const steps = [
  {
    title: "Pick your dates",
    body: "Browse the homes, check the availability calendar and choose the nights that work for you.",
  },
  {
    title: "Send a booking request",
    body: "Tell us who's coming and any special requests. No payment is taken at this step.",
  },
  {
    title: "Owner confirms, you pay",
    body: "We confirm within a few hours, then you secure the stay via GCash or bank transfer.",
  },
];

const testimonials = [
  {
    quote:
      "Sample review: the house was spotless and the owner sent us a list of their favorite places to eat. We're already planning to come back.",
    name: "Sample Guest A.",
    stay: "Family trip · Batangas",
  },
  {
    quote:
      "Sample review: booking direct was so easy — a quick chat, a GCash transfer, and we were set. Waking up to the pines was the best part.",
    name: "Sample Guest B.",
    stay: "Weekend getaway · Baguio",
  },
  {
    quote:
      "Sample review: fast Wi-Fi, a real desk and a view that made working remotely feel like a holiday. Exactly as described.",
    name: "Sample Guest C.",
    stay: "Work trip · Taguig",
  },
];

export default function Home() {
  const featured = properties.filter((p) => p.featured);
  const collage = properties.slice(0, 3).map((p) => ({ ...p.images[0], name: p.name, city: p.location.city }));
  const lowest = Math.min(...properties.map((p) => p.pricing.nightly));
  const totalReviews = properties.reduce((n, p) => n + p.reviewCount, 0);
  const avgRating = properties.reduce((n, p) => n + p.rating * p.reviewCount, 0) / totalReviews;

  const destinations = cities.map((city) => {
    const homes = properties.filter((p) => p.location.city === city);
    return {
      city,
      province: homes[0].location.province,
      count: homes.length,
      from: Math.min(...homes.map((h) => h.pricing.nightly)),
      image: homes[0].images[homes[0].images.length - 1] ?? homes[0].images[0],
    };
  });

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-terracotta-tint/70 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-10 sm:px-8 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
          <div className="lg:col-span-6 lg:pt-10">
            <Eyebrow>{site.tagline}</Eyebrow>
            <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Slow mornings, <em className="font-normal italic text-lagoon">your own</em> place by the sea.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
              A handful of private homes in {cities.length} of our favorite places — from surf towns to
              pine forests. Book directly with the owner and skip the platform fees.
            </p>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm">
              <div>
                <dt className="text-ink-soft">Homes</dt>
                <dd className="font-display text-2xl text-ink">{properties.length}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Destinations</dt>
                <dd className="font-display text-2xl text-ink">{cities.length}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Nightly from</dt>
                <dd className="font-display text-2xl text-terracotta">{formatPHP(lowest)}</dd>
              </div>
            </dl>
          </div>

          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-5 grid-rows-6 gap-3 sm:gap-4 aspect-[5/4]">
              {collage[0] && (
                <figure className="relative col-span-3 row-span-6 overflow-hidden rounded-[1.75rem] bg-lagoon-tint shadow-lg">
                  <Image
                    src={collage[0].src}
                    alt={`${collage[0].name} in ${collage[0].city}`}
                    fill
                    preload
                    sizes="(min-width: 1024px) 380px, 60vw"
                    unoptimized={isSvg(collage[0].src)}
                    className="object-cover"
                  />
                </figure>
              )}
              {collage.slice(1).map((img, i) => (
                <figure
                  key={img.src}
                  className={`relative col-span-2 overflow-hidden rounded-[1.5rem] bg-lagoon-tint shadow-md ${i === 0 ? "row-span-3 mt-6" : "row-span-3 -mt-6 mb-6"}`}
                >
                  <Image
                    src={img.src}
                    alt={`${img.name} in ${img.city}`}
                    fill
                    sizes="(min-width: 1024px) 250px, 40vw"
                    unoptimized={isSvg(img.src)}
                    className="object-cover"
                  />
                </figure>
              ))}
            </div>
            <div className="absolute -bottom-4 left-4 hidden rounded-2xl bg-shell/95 px-4 py-3 text-sm shadow-lg backdrop-blur sm:block">
              <p className="flex items-center gap-1.5 font-medium text-ink">
                <span className="text-terracotta" aria-hidden="true">★</span> {avgRating.toFixed(1)} average guest rating
              </p>
              <p className="text-xs text-ink-soft">Across {totalReviews} sample reviews</p>
            </div>
          </div>

          <div className="lg:col-span-12 lg:-mt-2">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* ---------- Featured ---------- */}
      <section aria-labelledby="featured-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Guest favorites</Eyebrow>
            <h2 id="featured-title" className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
              Homes people come back to
            </h2>
          </div>
          <Link
            href="/properties"
            className="group inline-flex items-center gap-2 rounded-full text-sm font-semibold text-lagoon hover:text-lagoon-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lagoon"
          >
            View all {properties.length} homes
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {featured.map((p) => (
            <PropertyCard key={p.slug} property={p} />
          ))}
        </div>
      </section>

      {/* ---------- Destinations ---------- */}
      <section id="destinations" aria-labelledby="destinations-title" className="scroll-mt-24 bg-shell py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <Eyebrow>Destinations</Eyebrow>
            <h2 id="destinations-title" className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
              Beach, mountain or city — pick your mood
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              Each of our homes is somewhere we love to stay ourselves.
            </p>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
            {destinations.map((d) => (
              <li key={d.city}>
                <Link
                  href={`/properties?city=${encodeURIComponent(d.city)}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-lagoon-tint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lagoon sm:aspect-[4/3]"
                >
                  <Image
                    src={d.image.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    unoptimized={isSvg(d.image.src)}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-shell sm:p-5">
                    <p className="font-display text-2xl leading-tight sm:text-3xl">{d.city}</p>
                    <p className="mt-1 text-xs text-shell/80 sm:text-sm">
                      {d.province} · {d.count} {d.count === 1 ? "home" : "homes"} · from {formatPHP(d.from)}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Why book direct ---------- */}
      <section aria-labelledby="why-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Why book direct</Eyebrow>
            <h2 id="why-title" className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
              Fewer middlemen, warmer welcomes
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              You deal with us — the people who own and care for these homes — from first message to checkout.
            </p>
          </div>
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {benefits.map((b) => (
              <li key={b.title} className="border-t border-line pt-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-lagoon-tint text-lagoon">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {b.icon}
                  </svg>
                </span>
                <h3 className="mt-4 font-display text-2xl text-ink">{b.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- How booking works ---------- */}
      <section aria-labelledby="how-title" className="bg-lagoon text-shell">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-tint">How booking works</p>
          <h2 id="how-title" className="mt-3 max-w-2xl font-display text-4xl tracking-tight sm:text-5xl">
            Three simple steps to your stay
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="font-display text-6xl italic text-shell/30" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-display text-2xl">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 max-w-sm leading-relaxed text-shell/75">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap items-center gap-3 text-sm text-shell/80">
            <span>We accept</span>
            <span className="rounded-full border border-shell/25 px-3 py-1 font-medium text-shell">GCash</span>
            <span className="rounded-full border border-shell/25 px-3 py-1 font-medium text-shell">Bank transfer</span>
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section aria-labelledby="reviews-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <div className="max-w-2xl">
          <Eyebrow>Guest notes</Eyebrow>
          <h2 id="reviews-title" className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
            Kind words from past stays
          </h2>
          <p className="mt-3 text-sm text-ink-soft">
            Placeholder testimonials for demo purposes — replace with real guest reviews.
          </p>
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure className="flex h-full flex-col rounded-2xl border border-line/70 bg-shell p-7 shadow-[0_8px_24px_-16px_rgba(29,43,42,0.18)]">
                <span aria-hidden="true" className="font-display text-5xl leading-none text-terracotta">“</span>
                <blockquote className="mt-2 flex-1 font-display text-lg leading-relaxed text-ink">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-line/70 pt-4 text-sm">
                  <span className="block font-semibold text-ink">{t.name}</span>
                  <span className="text-ink-soft">{t.stay}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- CTA band ---------- */}
      <section className="px-5 pb-16 sm:px-8 md:pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-terracotta-tint px-6 py-14 text-center sm:px-12 md:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-shell/50 blur-2xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 rounded-full bg-terracotta/15 blur-2xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-4xl tracking-tight text-ink sm:text-5xl">
              Your next long weekend starts here.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft">
              Find a home, send a request, and we&apos;ll get back to you within the day.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/properties"
                className="inline-flex items-center justify-center rounded-full bg-lagoon px-7 py-3.5 font-semibold text-shell shadow-sm transition-colors hover:bg-lagoon-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon"
              >
                Browse homes
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-ink/15 bg-shell px-7 py-3.5 font-semibold text-ink transition-colors hover:border-ink/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon"
              >
                Ask a question
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
