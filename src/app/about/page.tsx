import type { Metadata } from "next";
import Link from "next/link";
import { cities, properties } from "@/data/properties";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: `Meet the family behind ${site.name} — a small, owner-run collection of vacation homes across the Philippines.`,
};

// PLACEHOLDER story and names — replace with the client's real story.
const values = [
  {
    title: "Homes we would stay in ourselves",
    body: "Every house is one we know personally — we check the water pressure, test the Wi-Fi and pick the mattresses ourselves.",
  },
  {
    title: "Book directly, talk to a real person",
    body: "No call centres and no middlemen. You message us, and the same family that owns the home answers.",
  },
  {
    title: "Warm Filipino hospitality",
    body: "Local tips, a stocked coffee corner, and caretakers nearby who are happy to help — without hovering.",
  },
  {
    title: "Fair, transparent pricing",
    body: "The nightly rate and cleaning fee you see are what you pay. No surprise service charges at checkout.",
  },
];

export default function AboutPage() {
  const homes = properties.length;
  const totalReviews = properties.reduce((sum, p) => sum + p.reviewCount, 0);
  const avgRating = totalReviews
    ? properties.reduce((sum, p) => sum + p.rating * p.reviewCount, 0) / totalReviews
    : 0;

  const stats = [
    { value: String(homes), label: homes === 1 ? "Home" : "Homes" },
    { value: String(cities.length), label: cities.length === 1 ? "City" : "Cities" },
    { value: avgRating.toFixed(1), label: "Average rating" },
    { value: String(totalReviews), label: "Guest reviews" },
  ];

  return (
    <main className="flex-1">
      {/* Intro */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-12 sm:px-8 md:grid-cols-2 md:items-center md:pt-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-terracotta">Our story</p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
            A family of hosts, one home at a time
          </h1>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
            <p>
              {site.name} started with a single beach house that our family rented out to friends of friends on long
              weekends. Guests kept coming back — and kept asking whether we had a place in the mountains, or in the city.
            </p>
            <p>
              Today we look after {homes} homes across {cities.length} cities, from surf towns to pine forests. We still
              run everything ourselves: answering messages, welcoming guests and making sure every stay feels like
              coming home. That is what <em>tahanan</em> means.
            </p>
          </div>
          <p className="mt-6 text-xs text-ink-soft/80">Placeholder story — replace with the host&apos;s real story.</p>
        </div>

        {/* Host photo placeholder (inline, no external image) */}
        <figure className="relative">
          <div
            role="img"
            aria-label="Placeholder for a photo of the host family"
            className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-lagoon-tint"
          >
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-terracotta-tint" />
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-lagoon/15" />
            <div className="absolute bottom-[33%] left-[22%] h-40 w-24 rounded-t-full bg-lagoon" />
            <div className="absolute bottom-[calc(33%+10rem)] left-[calc(22%+1.5rem)] h-12 w-12 rounded-full bg-lagoon" />
            <div className="absolute bottom-[33%] left-[48%] h-32 w-20 rounded-t-full bg-terracotta" />
            <div className="absolute bottom-[calc(33%+8rem)] left-[calc(48%+1.125rem)] h-11 w-11 rounded-full bg-terracotta" />
            <div className="absolute bottom-[33%] left-[68%] h-20 w-14 rounded-t-full bg-lagoon-dark" />
            <div className="absolute bottom-[calc(33%+5rem)] left-[calc(68%+0.75rem)] h-8 w-8 rounded-full bg-lagoon-dark" />
            <span className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-shell">
              Placeholder photo · Host family
            </span>
          </div>
          <figcaption className="mt-3 text-sm text-ink-soft">The family behind {site.name}.</figcaption>
        </figure>
      </section>

      {/* Numbers strip */}
      <section aria-label={`${site.name} in numbers`} className="border-y border-line bg-shell">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 py-10 sm:px-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col text-center">
              <dt className="text-sm text-ink-soft">{s.label}</dt>
              <dd className="order-first mt-1 font-display text-4xl text-lagoon sm:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <h2 className="max-w-xl font-display text-3xl text-ink sm:text-4xl">What we care about</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {values.map((v, i) => (
            <li key={v.title} className="rounded-2xl border border-line bg-shell p-6 sm:p-8">
              <span className="font-display text-2xl text-terracotta">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-semibold text-ink">{v.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div className="rounded-2xl bg-lagoon px-6 py-12 text-center text-shell sm:px-12 sm:py-16">
          <h2 className="font-display text-3xl sm:text-4xl">Find your next stay</h2>
          <p className="mx-auto mt-3 max-w-lg text-shell/80">
            Browse our homes in {cities.join(", ")} and send us a booking request — we usually reply within a few hours.
          </p>
          <Link
            href="/properties"
            className="mt-8 inline-flex items-center rounded-full bg-shell px-6 py-3 font-semibold text-lagoon-dark transition hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-shell"
          >
            Browse homes
          </Link>
        </div>
      </section>
    </main>
  );
}
