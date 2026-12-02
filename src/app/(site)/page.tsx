import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import SearchBar from "@/components/SearchBar";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import CountUp from "@/components/motion/CountUp";
import ReviewsCarousel, { type HomeReview } from "@/components/home/ReviewsCarousel";
import { cities, properties } from "@/data/properties";
import { getReviews, tagalogBySlug } from "@/data/extras";
import { formatPHP } from "@/lib/format";
import type { Property, PropertyImage } from "@/lib/types";
import { L, T } from "@/i18n/T";

const isSvg = (src: string) => src.endsWith(".svg");
const HERO_SLUG = "bahay-kubo-retreat-batangas";
const BAND_SLUG = "lakeview-house-tagaytay";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

function Eyebrow({ k, light = false }: { k: string; light?: boolean }) {
  return (
    <p className={`flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.28em] ${light ? "text-gold-light" : "text-gold"}`}>
      <span aria-hidden="true" className="h-px w-10 bg-current" />
      <T k={k} />
    </p>
  );
}

function SectionTitle({ id, t1, t2, light = false, className = "" }: { id: string; t1: string; t2: string; light?: boolean; className?: string }) {
  return (
    <h2
      id={id}
      className={`mt-5 font-display text-5xl font-light leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl ${light ? "text-pearl" : "text-night"} ${className}`}
    >
      <T k={t1} /> <em className="text-gold-gradient pr-1 font-normal italic"><T k={t2} /></em>
    </h2>
  );
}

function ArrowLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 rounded-sm text-xs font-semibold uppercase tracking-[0.2em] ${light ? "text-pearl" : "text-night"} ${focusRing}`}
    >
      <span className="relative pb-1">
        {children}
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-current/25" />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
      </span>
      <span aria-hidden="true" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/20 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-night">
        &rarr;
      </span>
    </Link>
  );
}

function FeatureTile({ property, image, size, sizes }: { property: Property; image: PropertyImage; size: "lg" | "sm"; sizes: string }) {
  return (
    <Link
      href={`/properties/${property.slug}`}
      className={`group relative block h-full overflow-hidden rounded-[2rem] bg-emerald-tint ${size === "lg" ? "aspect-[4/5] lg:aspect-auto lg:min-h-[44rem]" : "aspect-[4/3] lg:aspect-auto lg:min-h-[21rem]"} ${focusRing}`}
    >
      <Image
        src={image.src}
        alt={`${property.name}, ${image.alt.toLowerCase()}`}
        fill
        sizes={sizes}
        unoptimized={isSvg(image.src)}
        className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/20 to-transparent" />
      <div className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 text-pearl ${size === "lg" ? "p-7 sm:p-10" : "p-6 sm:p-8"}`}>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light">
            {property.location.city}, {property.location.province}
          </p>
          <h3 className={`mt-2 font-display font-light leading-none ${size === "lg" ? "text-4xl sm:text-6xl" : "text-3xl sm:text-4xl"}`}>
            {property.name}
          </h3>
          {size === "lg" && (
            <p className="mt-3 max-w-md text-sm text-pearl/80">
              <L en={property.tagline} tl={tagalogBySlug[property.slug]?.tagline} />
            </p>
          )}
          <p className="mt-4 text-sm text-pearl/75">
            <T k="common.from" />{" "}
            <span className="font-display text-2xl font-medium text-gold-light">{formatPHP(property.pricing.nightly)}</span>{" "}
            <T k="common.perNight" />
          </p>
        </div>
        <span
          aria-hidden="true"
          className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border border-pearl/40 backdrop-blur transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-night sm:inline-flex"
        >
          &rarr;
        </span>
      </div>
    </Link>
  );
}

const benefits = [
  { key: "fees", icon: <><circle cx="12" cy="12" r="8" /><path d="M9 9h4.5a1.5 1.5 0 0 1 0 3H9h5a1.5 1.5 0 0 1 0 3H9M9 7.5v9M5 5l14 14" /></> },
  { key: "owner", icon: <><path d="M20 11.5c0 4-3.6 7-8 7-1 0-2-.2-2.9-.5L5 19.5l1.1-3.3C4.8 15 4 13.3 4 11.5c0-4 3.6-7 8-7s8 3 8 7Z" /></> },
  { key: "flex", icon: <><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 2" /></> },
  { key: "verified", icon: <><path d="M12 3.5 5 6v5.5c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6l-7-2.5Z" /><path d="m9 12 2.2 2.2L15.5 10" /></> },
];

export default function Home() {
  const hero = properties.find((p) => p.slug === HERO_SLUG) ?? properties[0];
  const heroImage = hero.images[0];
  const band = properties.find((p) => p.slug === BAND_SLUG) ?? properties[properties.length - 1];
  const bandImage = band.images[0];

  const featured = properties.filter((p) => p.featured).slice(0, 3);
  // Avoid repeating the hero photo in the featured grid.
  const tileImage = (p: Property) => (p.slug === hero.slug ? p.images[1] ?? p.images[0] : p.images[0]);

  const totalReviews = properties.reduce((n, p) => n + p.reviewCount, 0);
  const avgRating = properties.reduce((n, p) => n + p.rating * p.reviewCount, 0) / Math.max(1, totalReviews);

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
  const marqueeItems = destinations.flatMap((d) => [d.city, d.province]);

  const reviews: HomeReview[] = properties.flatMap((p) =>
    getReviews(p.slug).map((r) => ({ ...r, home: p.name, city: p.location.city })),
  );

  const stats = [
    { to: properties.length, decimals: 0, k: "home.why.stat.homes" },
    { to: cities.length, decimals: 0, k: "home.why.stat.destinations" },
    { to: Math.round(avgRating * 10) / 10, decimals: 1, k: "home.why.stat.rating" },
    { to: totalReviews, decimals: 0, k: "home.why.stat.reviews" },
  ];

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section data-hero aria-labelledby="hero-title" className="relative -mt-20 flex min-h-[100svh] flex-col overflow-hidden bg-night text-pearl">
        <div className="absolute inset-0 animate-kenburns">
          <Image
            src={heroImage.src}
            alt={`${hero.name} in ${hero.location.province}, ${heroImage.alt.toLowerCase()}`}
            fill
            preload
            sizes="100vw"
            unoptimized={isSvg(heroImage.src)}
            className="object-cover"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/25 to-night/85" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-night/60 via-night/10 to-transparent" />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-12 pt-32 sm:px-8 md:pb-16">
          <div className="max-w-4xl">
            <div className="animate-fade-up" style={{ animationDelay: "150ms" }}>
              <Eyebrow k="home.hero.eyebrow" light />
            </div>
            <h1
              id="hero-title"
              className="mt-6 animate-fade-up font-display text-[3.4rem] font-light leading-[0.95] tracking-tight sm:text-7xl lg:text-[7.5rem]"
              style={{ animationDelay: "300ms" }}
            >
              <T k="home.hero.title1" />
              <br />
              <em className="text-gold-gradient pr-2 font-normal italic">
                <T k="home.hero.title2" />
              </em>{" "}
              <T k="home.hero.title3" />
            </h1>
            <p className="mt-7 max-w-xl animate-fade-up text-base leading-relaxed text-pearl/85 sm:text-lg" style={{ animationDelay: "450ms" }}>
              <T k="home.hero.body" vars={{ n: properties.length }} />
            </p>
          </div>
          <div className="mt-10 animate-fade-up md:mt-14" style={{ animationDelay: "650ms" }}>
            <SearchBar />
          </div>
          <a
            href="#marquee"
            className={`mt-10 hidden items-center gap-3 self-start rounded-sm text-[11px] uppercase tracking-[0.28em] text-pearl/70 transition-colors hover:text-pearl md:inline-flex ${focusRing}`}
          >
            <span aria-hidden="true" className="relative h-10 w-px overflow-hidden bg-pearl/25">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-float bg-gold-light" />
            </span>
            <T k="home.hero.scroll" />
          </a>
        </div>
      </section>

      {/* ---------- Marquee ---------- */}
      <div id="marquee" aria-hidden="true" className="overflow-hidden border-b border-gold/20 bg-night py-6 text-pearl">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((dup) => (
            <ul key={dup} className="flex shrink-0 items-center">
              {[...marqueeItems, ...marqueeItems].map((name, i) => (
                <li key={`${dup}-${i}`} className="flex items-center">
                  <span className={`px-8 font-display text-3xl font-light sm:text-4xl ${i % 2 ? "italic text-gold-light" : ""}`}>{name}</span>
                  <svg viewBox="0 0 10 10" className="h-2 w-2 text-gold" fill="currentColor">
                    <path d="M5 0 6 4 10 5 6 6 5 10 4 6 0 5 4 4Z" />
                  </svg>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* ---------- Featured ---------- */}
      <section aria-labelledby="featured-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-36">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow k="home.featured.eyebrow" />
            <SectionTitle id="featured-title" t1="home.featured.title1" t2="home.featured.title2" />
          </Reveal>
          <Reveal delay={150} className="lg:col-span-5 lg:pb-3">
            <p className="max-w-md text-lg leading-relaxed text-ink-soft">
              <T k="home.featured.body" />
            </p>
            <div className="mt-6">
              <ArrowLink href="/properties">
                <T k="home.featured.viewAll" vars={{ n: properties.length }} />
              </ArrowLink>
            </div>
          </Reveal>
        </div>

        {featured.length > 0 && (
          <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-12 lg:gap-8">
            <Reveal variant="zoom" className={featured.length > 1 ? "lg:col-span-7" : "lg:col-span-12"}>
              <FeatureTile property={featured[0]} image={tileImage(featured[0])} size="lg" sizes="(min-width: 1280px) 740px, (min-width: 1024px) 58vw, 100vw" />
            </Reveal>
            {featured.length > 1 && (
              <div className="grid gap-6 lg:col-span-5 lg:gap-8">
                {featured.slice(1).map((p, i) => (
                  <Reveal key={p.slug} variant="right" delay={150 + i * 150}>
                    <FeatureTile property={p} image={tileImage(p)} size="sm" sizes="(min-width: 1280px) 520px, (min-width: 1024px) 42vw, 100vw" />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* ---------- Destinations ---------- */}
      <section id="destinations" aria-labelledby="destinations-title" className="scroll-mt-20 bg-pearl py-24 md:py-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal className="max-w-3xl">
              <Eyebrow k="home.dest.eyebrow" />
              <SectionTitle id="destinations-title" t1="home.dest.title1" t2="home.dest.title2" />
            </Reveal>
            <Reveal delay={150}>
              <p className="max-w-sm text-lg leading-relaxed text-ink-soft">
                <T k="home.dest.body" />
              </p>
            </Reveal>
          </div>

          <ul className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:mt-20 lg:grid-cols-3 lg:gap-8 lg:pb-16">
            {destinations.map((d, i) => (
              <Reveal as="li" key={d.city} delay={(i % 3) * 120} className="lg:[&:nth-child(3n+2)]:translate-y-16">
                <Link
                  href={`/properties?city=${encodeURIComponent(d.city)}`}
                  className={`group relative block aspect-[3/4] overflow-hidden rounded-[2rem] bg-emerald-tint ${focusRing}`}
                >
                  <Image
                    src={d.image.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 400px, 50vw"
                    unoptimized={isSvg(d.image.src)}
                    className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/15 to-night/0 transition-colors duration-700 group-hover:from-night/90 group-hover:via-night/35" />
                  <span aria-hidden="true" className="absolute right-4 top-4 font-display text-sm italic text-pearl/80 sm:right-6 sm:top-6">
                    0{i + 1}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-4 text-pearl sm:p-7">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light sm:text-[11px]">{d.province}</p>
                    <p className="mt-1 font-display text-3xl font-light leading-none sm:text-5xl">{d.city}</p>
                    <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
                      <p className="overflow-hidden text-xs text-pearl/85 sm:text-sm">
                        <span className="mt-3 block border-t border-gold/40 pt-3">
                          <T k={d.count === 1 ? "home.dest.home" : "home.dest.homes"} vars={{ n: d.count }} /> &middot;{" "}
                          <T k="home.dest.from" vars={{ price: formatPHP(d.from) }} />
                        </span>
                      </p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Why book direct ---------- */}
      <section aria-labelledby="why-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <Eyebrow k="home.why.eyebrow" />
            <SectionTitle id="why-title" t1="home.why.title1" t2="home.why.title2" />
          </Reveal>
          <Reveal delay={150} className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="text-lg leading-relaxed text-ink-soft">
              <T k="home.why.body" />
            </p>
          </Reveal>
        </div>

        <dl className="mt-16 grid grid-cols-2 border-y border-gold/30 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.k}
              delay={i * 100}
              className={`flex flex-col-reverse px-2 py-10 text-center sm:px-6 ${i % 2 ? "border-l border-gold/30" : ""} ${i >= 2 ? "border-t border-gold/30 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-soft">
                <T k={s.k} />
              </dt>
              <dd className="text-gold-gradient font-display text-6xl font-light leading-none sm:text-7xl">
                <CountUp to={s.to} decimals={s.decimals} />
              </dd>
            </Reveal>
          ))}
        </dl>

        <ul className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <Reveal as="li" key={b.key} delay={i * 100}>
              <svg viewBox="0 0 24 24" className="h-8 w-8 text-gold" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {b.icon}
              </svg>
              <h3 className="mt-5 font-display text-2xl text-night">
                <T k={`home.why.${b.key}.title`} />
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                <T k={`home.why.${b.key}.body`} />
              </p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ---------- How booking works ---------- */}
      <section aria-labelledby="how-title" className="relative overflow-hidden bg-night text-pearl">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-emerald/50 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-36">
          <Reveal>
            <Eyebrow k="home.how.eyebrow" light />
            <SectionTitle id="how-title" t1="home.how.title1" t2="home.how.title2" light className="max-w-3xl" />
          </Reveal>
          <ol className="mt-16 grid gap-12 md:mt-24 md:grid-cols-3 md:gap-10">
            {[1, 2, 3].map((n, i) => (
              <Reveal as="li" key={n} delay={i * 150} className="relative">
                <div className="flex items-center gap-5">
                  <span aria-hidden="true" className="font-display text-8xl font-light leading-none text-gold sm:text-9xl">
                    {n}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-gold/60 to-gold/0" />
                </div>
                <h3 className="mt-6 font-display text-3xl font-light">
                  <span className="sr-only"><T k="home.how.step" vars={{ n }} />: </span>
                  <T k={`home.how.s${n}.title`} />
                </h3>
                <p className="mt-3 max-w-sm leading-relaxed text-pearl/70">
                  <T k={`home.how.s${n}.body`} />
                </p>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={300} className="mt-16 flex flex-wrap items-center gap-3 text-sm text-pearl/70">
            <span className="mr-2 text-[11px] uppercase tracking-[0.22em]">
              <T k="home.how.pay" />
            </span>
            <span className="rounded-full border border-gold/40 px-4 py-1.5 font-medium text-pearl"><T k="home.how.gcash" /></span>
            <span className="rounded-full border border-gold/40 px-4 py-1.5 font-medium text-pearl"><T k="home.how.bank" /></span>
          </Reveal>
        </div>
      </section>

      {/* ---------- Reviews ---------- */}
      <section aria-labelledby="reviews-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-36">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow k="home.reviews.eyebrow" />
            <SectionTitle id="reviews-title" t1="home.reviews.title1" t2="home.reviews.title2" />
          </div>
          <p className="text-xs uppercase tracking-[0.18em] text-ink-soft">
            <T k="home.reviews.note" />
          </p>
        </Reveal>
        <Reveal delay={150}>
          <ReviewsCarousel reviews={reviews} />
        </Reveal>
      </section>

      {/* ---------- Parallax quote / CTA band ---------- */}
      <section aria-labelledby="cta-title" className="relative flex min-h-[85svh] items-center overflow-hidden bg-night text-pearl">
        <Parallax speed={0.15} className="absolute inset-x-0 -top-[20%] h-[140%]">
          <Image
            src={bandImage.src}
            alt=""
            fill
            sizes="100vw"
            unoptimized={isSvg(bandImage.src)}
            className="object-cover"
          />
        </Parallax>
        <div aria-hidden="true" className="absolute inset-0 bg-night/60" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-night/50" />
        <div className="relative mx-auto max-w-5xl px-5 py-28 text-center sm:px-8">
          <Reveal variant="fade">
            <span aria-hidden="true" className="mx-auto block h-16 w-px bg-gradient-to-b from-gold/0 to-gold" />
            <blockquote className="mt-10 font-display text-4xl font-light italic leading-[1.1] sm:text-5xl lg:text-6xl">
              &ldquo;<T k="home.cta.quote" />&rdquo;
            </blockquote>
          </Reveal>
          <Reveal delay={200}>
            <h2 id="cta-title" className="mt-12 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
              <T k="home.cta.title" />
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pearl/80">
              <T k="home.cta.body" />
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/properties"
                className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-night ${focusRing}`}
              >
                <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-pearl transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative"><T k="home.cta.browse" /></span>
              </Link>
              <Link
                href="/contact"
                className={`inline-flex items-center justify-center rounded-full border border-pearl/40 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-pearl backdrop-blur-sm transition-colors duration-500 hover:border-pearl hover:bg-pearl/10 ${focusRing}`}
              >
                <T k="home.cta.ask" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
