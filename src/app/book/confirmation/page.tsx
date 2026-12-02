import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { format } from "date-fns";
import { getProperty } from "@/data/properties";
import { site } from "@/lib/site";
import { quote, toDate } from "@/lib/pricing";
import PriceBreakdown from "@/components/booking/PriceBreakdown";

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
  const q = property && checkIn && checkOut && checkOut > checkIn ? quote(property, checkIn, checkOut) : null;
  const cover = property?.images[0];

  const steps = [
    {
      title: "The owner reviews your request",
      body: `We'll reply by email or phone within 24 hours to confirm your dates${property ? ` at ${property.name}` : ""}.`,
    },
    {
      title: "Pay by GCash or bank transfer",
      body: "Once confirmed, you'll receive GCash and bank transfer details with the amount due. Your booking is secured when payment is received.",
    },
    {
      title: "Get your check-in instructions",
      body: `A few days before arrival we'll send directions, the house manual and how to get the keys${property ? ` (check-in from ${property.checkIn})` : ""}.`,
    },
  ];

  return (
    <>
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lagoon-tint">
          <svg viewBox="0 0 24 24" className="h-8 w-8 stroke-lagoon" fill="none" strokeWidth={2.5} aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 className="mt-6 font-display text-4xl tracking-tight text-ink sm:text-5xl">Request sent</h1>
        <p className="mx-auto mt-3 max-w-xl text-ink-soft">
          Salamat! Your booking request is with the owner. You haven&apos;t been charged — we&apos;ll confirm
          availability first.
        </p>
        {ref && (
          <p className="mt-6 inline-flex flex-col items-center rounded-2xl border border-dashed border-terracotta/50 bg-terracotta-tint px-6 py-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Reference code</span>
            <span className="font-mono text-xl font-semibold tracking-widest text-terracotta">{ref}</span>
          </p>
        )}
      </div>

      {property && (
        <section aria-label="Request summary" className="mt-10 overflow-hidden rounded-2xl border border-line bg-shell sm:flex">
          {cover && (
            <div className="relative aspect-[16/10] bg-sand sm:aspect-auto sm:w-56 sm:shrink-0">
              <Image src={cover.src} alt={`${property.name} — ${cover.alt}`} fill unoptimized sizes="(min-width: 640px) 224px, 100vw" className="object-cover" />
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
            {q && <p className="mt-2 text-xs text-ink-soft">Estimated total — the owner will confirm the final amount.</p>}
          </div>
        </section>
      )}

      <section aria-labelledby="next-title" className="mt-10 rounded-2xl border border-line bg-shell p-5 sm:p-8">
        <h2 id="next-title" className="font-display text-2xl text-ink">
          What happens next
        </h2>
        <ol className="mt-6 space-y-6">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lagoon font-display text-sm text-shell" aria-hidden="true">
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
          Questions in the meantime?
        </h2>
        <p className="mt-2 text-sm text-ink-soft">Mention your reference code so we can find your request quickly.</p>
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
        <Link href="/properties" className="rounded-full bg-lagoon px-8 py-3.5 font-semibold text-shell hover:bg-lagoon-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon">
          Browse more homes
        </Link>
        {property && (
          <Link href={`/properties/${property.slug}`} className="rounded-full px-6 py-3.5 font-medium text-lagoon underline underline-offset-4 hover:text-lagoon-dark">
            Back to {property.name}
          </Link>
        )}
      </div>
    </>
  );
}
