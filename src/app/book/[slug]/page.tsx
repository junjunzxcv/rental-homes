import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProperty, properties } from "@/data/properties";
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
    <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-8 sm:px-8 md:pt-12">
      <Link
        href={`/properties/${property.slug}`}
        className="inline-flex items-center gap-1.5 rounded-lg text-sm font-medium text-ink-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon"
      >
        <span aria-hidden="true">←</span> Back to {property.name}
      </Link>
      <h1 className="mt-4 font-display text-4xl tracking-tight text-ink sm:text-5xl">Request to book</h1>
      <p className="mt-3 max-w-2xl text-ink-soft">
        Send your details to the owner. Nothing is charged now — once your dates are confirmed you&apos;ll
        receive GCash or bank transfer details by email.
      </p>

      {/* The form reads the dates from the URL (?checkIn&checkOut&guests), so it renders on the client. */}
      <Suspense fallback={<div className="mt-10 h-[640px] animate-pulse rounded-2xl bg-shell" aria-hidden="true" />}>
        <BookingRequestForm property={property} />
      </Suspense>
    </div>
  );
}
