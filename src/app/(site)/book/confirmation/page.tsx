import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { format } from "date-fns";
import { getProperty } from "@/data/properties";
import { site } from "@/lib/site";
import { quote, toDate } from "@/lib/pricing";
import PriceBreakdown from "@/components/booking/PriceBreakdown";
import { T } from "@/i18n/T";

export const metadata: Metadata = {
  title: "Booking request sent",
  robots: { index: false },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const longDate = (d: Date) => format(d, "EEE, MMM d, yyyy");

export default function ConfirmationPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 pt-10 sm:px-8 md:pt-16">
      <Suspense fallback={<div className="h-[600px] animate-pulse rounded-2xl bg-shell" aria-hidden="true" />}>
        <Confirmation searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Confirmation({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const ref = first(sp.ref)?.slice(0, 32);
  const property = getProperty(first(sp.slug) ?? "");
  const checkIn = toDate(first(sp.checkIn));
  const checkOut = toDate(first(sp.checkOut));
  const guests = Number.parseInt(first(sp.guests) ?? "", 10);
  const q = property && checkIn && checkOut && checkOut > checkIn ? quote(property, checkIn, checkOut, { promoCode: first(sp.promo) }) : null;
  const cover = property?.images[0];

  const steps = [
    {
      title: <T k="booking.confirm.step1.title" />,
      body: property ? <T k="booking.confirm.step1.bodyNamed" vars={{ name: property.name }} /> : <T k="booking.confirm.step1.body" />,
    },
    {
      title: <T k="booking.confirm.step2.title" />,
      body: <T k="booking.confirm.step2.body" />,
    },
    {
      title: <T k="booking.confirm.step3.title" />,
      body: property ? <T k="booking.confirm.step3.bodyTimed" vars={{ time: property.checkIn }} /> : <T k="booking.confirm.step3.body" />,
    },
  ];

  return (
    <>
      <div className="text-center">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-gold"><T k="booking.confirm.eyebrow" /></p>
        <div className="mx-auto mt-6 flex h-20 w-20 animate-float items-center justify-center rounded-full border border-gold/40 bg-gold-tint">
          <svg viewBox="0 0 24 24" className="h-9 w-9 stroke-emerald" fill="none" strokeWidth={2.5} aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 className="mt-8 font-display text-5xl font-normal tracking-tight text-night sm:text-7xl"><T k="booking.confirm.title" /></h1>
        <p className="mx-auto mt-3 max-w-xl text-ink-soft">
          <T k="booking.confirm.intro" />
        </p>
        {ref && (
          <p className="mt-6 inline-flex flex-col items-center rounded-2xl border border-dashed border-terracotta/50 bg-terracotta-tint px-6 py-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft"><T k="booking.confirm.ref" /></span>
            <span className="font-mono text-xl font-semibold tracking-widest text-terracotta">{ref}</span>
          </p>
        )}
      </div>

      {property && (
        <section aria-label="Request summary" className="mt-12 overflow-hidden rounded-[2rem] border border-line bg-shell sm:flex">
          {cover && (
            <div className="relative aspect-[16/10] bg-sand sm:aspect-auto sm:w-56 sm:shrink-0">
              <Image src={cover.src} alt={`${property.name} — ${cover.alt}`} fill unoptimized={cover.src.endsWith(".svg")} sizes="(min-width: 640px) 224px, 100vw" className="object-cover" />
            </div>
          )}
          <div className="flex-1 p-5 sm:p-6">
            <h2 className="font-display text-2xl text-ink">{property.name}</h2>
            <p className="text-sm text-ink-soft">
              {property.location.area}, {property.location.city}
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Check-in</dt>
                <dd className="text-ink">{checkIn ? longDate(checkIn) : "—"}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Check-out</dt>
                <dd className="text-ink">{checkOut ? longDate(checkOut) : "—"}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Guests</dt>
                <dd className="text-ink">{Number.isFinite(guests) && guests > 0 ? guests : "—"}</dd>
              </div>
            </dl>
            {q && <PriceBreakdown quote={q} className="mt-5 border-t border-line pt-4" />}
            {q && <p className="mt-2 text-xs text-ink-soft"><T k="booking.confirm.estimate" /></p>}
          </div>
        </section>
      )}

      <section aria-labelledby="next-title" className="mt-10 rounded-[2rem] border border-line bg-pearl p-6 sm:p-10">
        <h2 id="next-title" className="font-display text-2xl text-ink">
          <T k="booking.confirm.nextTitle" />
        </h2>
        <ol className="mt-6 space-y-6">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold font-display text-lg italic text-gold" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="contact-title" className="mt-10 text-center">
        <h2 id="contact-title" className="font-display text-xl text-ink">
          <T k="booking.confirm.contactTitle" />
        </h2>
        <p className="mt-2 text-sm text-ink-soft"><T k="booking.confirm.contactBody" /></p>
        <ul className="mt-4 flex flex-wrap justify-center gap-3 text-sm">
          <li>
            <a href={`mailto:${site.email}${ref ? `?subject=${encodeURIComponent(`Booking request ${ref}`)}` : ""}`} className="inline-block rounded-full border border-line bg-shell px-4 py-2 font-medium text-ink hover:border-ink-soft">
              {site.email}
            </a>
          </li>
          <li>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="inline-block rounded-full border border-line bg-shell px-4 py-2 font-medium text-ink hover:border-ink-soft">
              {site.phone}
            </a>
          </li>
          <li>
            <a href={site.messenger} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border border-line bg-shell px-4 py-2 font-medium text-ink hover:border-ink-soft">
              Messenger
            </a>
          </li>
        </ul>
      </section>

      <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link href="/properties" className="rounded-full bg-emerald px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-pearl transition-colors hover:bg-emerald-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon">
          <T k="booking.confirm.browse" />
        </Link>
        {property && (
          <Link href={`/properties/${property.slug}`} className="rounded-full px-6 py-3.5 font-medium text-lagoon underline underline-offset-4 hover:text-lagoon-dark">
            <T k="booking.confirm.back" vars={{ name: property.name }} />
          </Link>
        )}
      </div>
    </>
  );
}
