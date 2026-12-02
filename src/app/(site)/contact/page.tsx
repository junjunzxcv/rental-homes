import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/motion/Reveal";
import { properties } from "@/data/properties";
import { site } from "@/lib/site";
import { T } from "@/i18n/T";

export const metadata: Metadata = {
  title: "Contact",
  description: `Questions about a stay? Message ${site.name} by email, phone, WhatsApp, Messenger or Instagram.`,
};

const channels = [
  { label: "pages.contact.ch.email", value: site.email, href: `mailto:${site.email}` },
  { label: "pages.contact.ch.phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  { label: "pages.contact.ch.whatsapp", valueKey: "pages.contact.ch.whatsappValue", href: `https://wa.me/${site.whatsapp}`, external: true },
  { label: "pages.contact.ch.messenger", valueKey: "pages.contact.ch.messengerValue", href: site.messenger, external: true },
  { label: "pages.contact.ch.instagram", valueKey: "pages.contact.ch.instagramValue", href: site.instagram, external: true },
  { label: "pages.contact.ch.facebook", valueKey: "pages.contact.ch.facebookValue", href: site.facebook, external: true },
];

// PLACEHOLDER policies — confirm with the owner before launch. Text lives in src/i18n/dict/pages.ts (pages.faq.*).
const faqs = ["booking", "payment", "deposit", "promo", "longStay", "cancel", "checkin", "pets", "extraGuests", "parking"];

const band = (() => {
  const p = properties.find((x) => x.slug === "lakeview-house-tagaytay") ?? properties[0];
  return p.images[5] ?? p.images[0];
})();

export default function ContactPage() {
  const options = properties.map((p) => ({ slug: p.slug, name: p.name, city: p.location.city }));

  return (
    <div>
      {/* Header band */}
      <header className="relative isolate overflow-hidden bg-night text-pearl">
        <Image src={band.src} alt="" fill preload sizes="100vw" className="-z-10 animate-kenburns object-cover opacity-60" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/60 to-night/30" />
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 md:pb-24 md:pt-32">
          <p className="flex animate-fade-up items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-light">
            <span aria-hidden="true" className="h-px w-10 bg-gold-light" />
            <T k="pages.contact.eyebrow" />
          </p>
          <h1 className="mt-5 max-w-3xl animate-fade-up font-display text-5xl font-light leading-[1.02] tracking-tight [animation-delay:120ms] sm:text-6xl md:text-7xl lg:text-8xl">
            <T k="pages.contact.titleA" /> <em className="text-gold-gradient">
              <T k="pages.contact.titleB" />
            </em>
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-lg text-pearl/80 [animation-delay:240ms]">
            <T k="pages.contact.intro" />
          </p>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <Reveal variant="left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            <T k="pages.contact.directEyebrow" />
          </p>
          <h2 className="mt-4 font-display text-4xl font-light text-night sm:text-5xl">
            <T k="pages.contact.directTitle" />
          </h2>
          <ul className="mt-10 border-t border-gold/30">
            {channels.map((c) => (
              <li key={c.label} className="border-b border-gold/30">
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-soft">
                      <T k={c.label} />
                    </span>
                    <span className="relative mt-1 inline-block break-all font-display text-xl text-night transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 group-hover:text-emerald group-hover:after:scale-x-100 sm:text-2xl">
                      {c.valueKey ? <T k={c.valueKey} /> : c.value}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold transition-all duration-300 group-hover:border-emerald group-hover:bg-emerald group-hover:text-pearl"
                  >
                    &rarr;
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-soft">
            <T k="pages.contact.hours" />
          </p>
        </Reveal>

        <Reveal variant="right" delay={150}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            <T k="pages.contact.formEyebrow" />
          </p>
          <h2 className="mt-4 font-display text-4xl font-light text-night sm:text-5xl">
            <T k="pages.contact.formTitle" />
          </h2>
          <div className="mt-10">
            <ContactForm properties={options} />
          </div>
        </Reveal>
      </section>

      <section id="faq" className="border-t border-gold/25 bg-pearl">
        <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              <T k="pages.faq.eyebrow" />
            </p>
            <h2 className="mt-4 font-display text-4xl font-light text-night sm:text-5xl md:text-6xl">
              <T k="pages.faq.title" />
            </h2>
          </Reveal>
          <div className="mt-14 border-t border-gold/30">
            {faqs.map((f, i) => (
              <Reveal key={f} variant="fade" delay={Math.min(i, 5) * 60}>
                <details className="group border-b border-gold/30">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl text-night transition-colors hover:text-emerald focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:text-2xl [&::-webkit-details-marker]:hidden">
                    <T k={`pages.faq.${f}.q`} />
                    <span
                      aria-hidden="true"
                      className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold transition-all duration-500 group-open:rotate-45 group-open:border-emerald group-open:bg-emerald group-open:text-pearl"
                    >
                      <span className="absolute h-px w-3.5 bg-current" />
                      <span className="absolute h-3.5 w-px bg-current" />
                    </span>
                  </summary>
                  <p className="max-w-3xl pb-7 pr-12 leading-relaxed text-ink-soft">
                    <T k={`pages.faq.${f}.a`} />
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
