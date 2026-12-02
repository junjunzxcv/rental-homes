import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { properties } from "@/data/properties";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Questions about a stay? Message ${site.name} by email, phone, Messenger or Instagram.`,
};

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Phone / Viber", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  { label: "Messenger", value: "Chat on Messenger", href: site.messenger, external: true },
  { label: "Instagram", value: "Follow on Instagram", href: site.instagram, external: true },
  { label: "Facebook", value: "Visit our Facebook page", href: site.facebook, external: true },
];

// PLACEHOLDER policies — confirm with the owner before launch.
const faqs = [
  {
    q: "How does booking work?",
    a: "Pick a home, choose your dates and send a booking request. We confirm availability (usually within a few hours), then send payment details. Your dates are reserved once the deposit is received.",
  },
  {
    q: "What payment methods do you accept?",
    a: "GCash and bank transfer (BPI, BDO and other local banks). We send the account details together with your booking confirmation. Online card payments are coming soon.",
  },
  {
    q: "Is there a deposit?",
    a: "Yes — a 50% down payment secures your dates and the balance is due 7 days before check-in. A refundable security deposit may apply for larger homes and is returned within 3 days after checkout.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Full refund of the down payment if you cancel at least 14 days before check-in, 50% refund between 7 and 14 days, and no refund within 7 days. Date changes are free once, subject to availability.",
  },
  {
    q: "How do check-in and check-out work?",
    a: "Check-in and check-out times are listed on each home's page. A caretaker or a smart lock code will be ready for you — we send directions and instructions a day before arrival. Early check-in or late check-out is possible on request.",
  },
  {
    q: "Are pets allowed?",
    a: "Some of our homes are pet-friendly — look for the pet-friendly amenity or the house rules on each listing, or ask us. A small cleaning fee may apply.",
  },
  {
    q: "Can I bring extra guests?",
    a: "Each home has a maximum guest count for safety and comfort. Day visitors or extra guests beyond the listed capacity need to be arranged with us in advance and may incur a small fee.",
  },
  {
    q: "Is there parking?",
    a: "Most homes have free on-site parking; condos use the building's guest parking. Check the amenities list on each home's page, or ask us for details.",
  },
];

export default function ContactPage() {
  const options = properties.map((p) => ({ slug: p.slug, name: p.name, city: p.location.city }));

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-8 md:pt-20">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-terracotta">Contact</p>
        <h1 className="mt-3 max-w-2xl font-display text-4xl leading-tight text-ink sm:text-5xl">
          Let&apos;s plan your stay
        </h1>
        <p className="mt-4 max-w-xl text-lg text-ink-soft">
          Ask us anything about our homes, dates or group trips. We usually reply within a few hours.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="font-display text-2xl text-ink">Reach us directly</h2>
          <ul className="mt-5 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-shell">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-lagoon-tint focus-visible:bg-lagoon-tint focus-visible:outline-none"
                >
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-ink-soft">{c.label}</span>
                    <span className="mt-0.5 block font-medium text-ink">{c.value}</span>
                  </span>
                  <span aria-hidden className="text-lagoon">→</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-soft">Message hours: 8:00 AM – 9:00 PM, Philippine time.</p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-ink">Send an inquiry</h2>
          <div className="mt-5">
            <ContactForm properties={options} />
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-line bg-shell/60">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 md:py-20">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">Frequently asked questions</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-line bg-shell open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-semibold text-ink focus-visible:outline-2 focus-visible:outline-lagoon [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lagoon-tint text-lg leading-none text-lagoon transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
