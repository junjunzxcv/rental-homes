import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProperty, properties } from "@/data/properties";
import { T } from "@/i18n/T";
import BookingRequestForm from "@/components/booking/BookingRequestForm";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const property = getProperty(slug);
  return {
    title: property ? `Request to book ${property.name}` : "Home not found",
    robots: { index: false },
  };
}

export default async function BookPage({ params }: Props) {
  const { slug } = await params;
  const property = getProperty(slug);
  if (!property) notFound();

  return (
    <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-10 sm:px-8 md:pt-16">
      <Link
        href={`/properties/${property.slug}`}
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-ink-soft transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <span aria-hidden="true">←</span> <T k="booking.page.back" vars={{ name: property.name }} />
      </Link>
      <p className="mt-10 flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-gold">
        <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
        <T k="booking.page.eyebrow" />
      </p>
      <h1 className="mt-3 font-display text-5xl font-normal leading-tight tracking-tight text-night sm:text-7xl">
        <T k="booking.page.title" /> <em className="text-gold-gradient"><T k="booking.page.titleEm" /></em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft"><T k="booking.page.intro" /></p>

      {/* The form reads the dates from the URL (?checkIn&checkOut&guests), so it renders on the client. */}
      <Suspense fallback={<div className="mt-10 h-[640px] animate-pulse rounded-2xl bg-shell" aria-hidden="true" />}>
        <BookingRequestForm property={property} />
      </Suspense>
    </div>
  );
}
