import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cities, properties } from "@/data/properties";
import { site } from "@/lib/site";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import CountUp from "@/components/motion/CountUp";
import { T } from "@/i18n/T";

export const metadata: Metadata = {
  title: "About us",
  description: `Meet the family behind ${site.name} — a small, owner-run collection of vacation homes across the Philippines.`,
};

// PLACEHOLDER story — replace with the client's real story (text lives in src/i18n/dict/pages.ts).
const values = ["one", "two", "three", "four"] as const;

/** Pick a photo by home slug and image index (falls back to the first home). */
const photo = (slug: string, i: number) => {
  const p = properties.find((x) => x.slug === slug) ?? properties[0];
  const img = p.images[i] ?? p.images[0];
  return { src: img.src, alt: `${p.name} — ${img.alt.toLowerCase()}` };
};

const collage = {
  tall: photo("bahay-kubo-retreat-batangas", 0),
  top: photo("pine-ridge-cabin-baguio", 0),
  small: photo("casa-alon-siargao", 5),
};
const band = photo("lakeview-house-tagaytay", 0);

export default function AboutPage() {
  const homes = properties.length;
  const totalReviews = properties.reduce((sum, p) => sum + p.reviewCount, 0);
  const avgRating = totalReviews
    ? properties.reduce((sum, p) => sum + p.rating * p.reviewCount, 0) / totalReviews
    : 0;

  const stats = [
    { to: homes, decimals: 0, label: "pages.about.stats.homes" },
    { to: cities.length, decimals: 0, label: "pages.about.stats.cities" },
    { to: Number(avgRating.toFixed(1)), decimals: 1, label: "pages.about.stats.rating" },
    { to: totalReviews, decimals: 0, label: "pages.about.stats.reviews" },
  ];

  return (
    <div>
      {/* Intro + collage */}
      <section className="mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-14 sm:px-8 md:pt-24 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20">
        <div>
          <p className="flex animate-fade-up items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            <T k="pages.about.eyebrow" />
          </p>
          <h1 className="mt-6 animate-fade-up font-display text-5xl font-light leading-[1.02] tracking-tight text-night [animation-delay:120ms] sm:text-6xl lg:text-7xl">
            <T k="pages.about.titleA" /> <em className="text-emerald">
              <T k="pages.about.titleB" />
            </em>
          </h1>
          <div className="mt-8 max-w-xl animate-fade-up space-y-5 text-lg leading-relaxed text-ink-soft [animation-delay:240ms]">
            <p>
              <T k="pages.about.story1" vars={{ brand: site.name }} />
            </p>
            <p>
              <T k="pages.about.story2" vars={{ homes, cities: cities.length }} />
            </p>
          </div>
          <p className="mt-6 text-xs text-ink-soft/80">
            <T k="pages.about.placeholder" />
          </p>
        </div>

        <div className="relative grid grid-cols-5 grid-rows-[auto_auto] gap-4 sm:gap-5">
          <Reveal variant="zoom" className="col-span-3 row-span-2">
            <div className="group relative aspect-[3/4] h-full overflow-hidden rounded-[2rem] bg-emerald-tint">
              <Image
                src={collage.tall.src}
                alt={collage.tall.alt}
                fill
                preload
                sizes="(min-width: 1024px) 30vw, 60vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
          <Reveal variant="left" delay={150} className="col-span-2">
            <div className="group relative aspect-square overflow-hidden rounded-[2rem] bg-emerald-tint">
              <Image
                src={collage.top.src}
                alt={collage.top.alt}
                fill
                sizes="(min-width: 1024px) 20vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
          <Reveal variant="left" delay={300} className="col-span-2">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-emerald-tint">
              <Image
                src={collage.small.src}
                alt={collage.small.alt}
                fill
                sizes="(min-width: 1024px) 20vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 -left-6 hidden h-32 w-32 rounded-full border border-gold/40 sm:block"
          />
        </div>
      </section>

      {/* Pull quote */}
      <section className="border-y border-gold/25 bg-pearl">
        <Reveal as="figure" className="mx-auto max-w-5xl px-5 py-20 text-center sm:px-8 md:py-28">
          <span aria-hidden="true" className="block font-display text-7xl leading-none text-gold sm:text-8xl">
            &ldquo;
          </span>
          <blockquote className="-mt-4 font-display text-3xl font-light italic leading-snug text-night sm:text-4xl md:text-5xl lg:text-6xl">
            <T k="pages.about.quote" />
          </blockquote>
          <figcaption className="mt-10 flex items-center justify-center gap-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-ink-soft">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            <T k="pages.about.quoteBy" vars={{ brand: site.name }} />
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
          </figcaption>
        </Reveal>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            <T k="pages.about.valuesEyebrow" />
          </p>
          <h2 className="mt-4 font-display text-4xl font-light leading-tight text-night sm:text-5xl md:text-6xl">
            <T k="pages.about.valuesTitle" />
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal as="li" key={v} delay={(i % 2) * 150} className="border-t border-gold/40 pt-8">
              <span className="font-display text-5xl font-light italic text-gold">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-display text-2xl text-night sm:text-3xl">
                <T k={`pages.about.values.${v}.title`} />
              </h3>
              <p className="mt-3 max-w-md leading-relaxed text-ink-soft">
                <T k={`pages.about.values.${v}.body`} />
              </p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Numbers strip */}
      <section className="relative isolate overflow-hidden bg-night text-pearl">
        <Parallax speed={0.12} className="absolute inset-x-0 -inset-y-24 -z-10">
          <Image src={band.src} alt="" fill sizes="100vw" className="object-cover opacity-25" />
        </Parallax>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-night via-night/80 to-night" />
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <h2 className="text-center text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-light">
              <T k="pages.about.statsTitle" vars={{ brand: site.name }} />
            </h2>
          </Reveal>
          <dl className="mt-14 grid grid-cols-2 gap-y-14 md:grid-cols-4 md:divide-x md:divide-gold/25">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 120} className="flex flex-col px-4 text-center">
                <dt className="mt-3 text-xs uppercase tracking-[0.22em] text-pearl/70">
                  <T k={s.label} />
                </dt>
                <dd className="order-first font-display text-6xl font-light text-gold-light sm:text-7xl">
                  <CountUp to={s.to} decimals={s.decimals} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 md:py-32">
        <Reveal>
          <span aria-hidden="true" className="mx-auto block h-px w-16 bg-gold" />
          <h2 className="mt-8 font-display text-4xl font-light leading-tight text-night sm:text-5xl md:text-6xl">
            <T k="pages.about.ctaTitle" />
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-lg text-ink-soft">
            <T k="pages.about.ctaBody" vars={{ cities: cities.join(", ") }} />
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/properties"
              className="inline-flex rounded-full bg-emerald px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-pearl transition-colors duration-300 hover:bg-emerald-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
            >
              <T k="pages.about.ctaBrowse" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex rounded-full border border-night/20 px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-night transition-colors duration-300 hover:border-gold hover:text-emerald focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
            >
              <T k="pages.about.ctaContact" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
