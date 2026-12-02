import Link from "next/link";
import { cacheLife } from "next/cache";
import { site } from "@/lib/site";
import { BrandMark } from "@/components/layout/Header";
import NewsletterForm from "@/components/home/NewsletterForm";
import LanguageToggle from "@/i18n/LanguageToggle";
import { T } from "@/i18n/T";

const quickLinks = [
  { href: "/properties", key: "common.footer.allHomes" },
  { href: "/#destinations", key: "common.nav.destinations" },
  { href: "/about", key: "common.nav.about" },
  { href: "/contact", key: "common.nav.contact" },
];

/** Year is captured in the static shell and refreshed daily (Cache Components). */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass =
  "group relative inline-block rounded-sm text-pearl/70 transition-colors duration-300 hover:text-pearl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";
const underline =
  "absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100";
const heading = "text-[11px] font-semibold uppercase tracking-[0.24em] text-gold";
const socialClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-pearl/15 text-pearl/75 transition-colors duration-300 hover:border-gold hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

export default function Footer() {
  const phoneHref = `tel:${site.phone.replace(/[^+\d]/g, "")}`;

  return (
    <footer className="relative overflow-hidden bg-night text-pearl">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-emerald/40 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 pt-20 sm:px-8 md:pt-28">
        {/* Brand line + newsletter */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-display text-5xl font-light leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              <T k="common.footer.line" />
            </p>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-pearl/65">
              <T k="common.footer.about" />
            </p>
          </div>
          <div className="lg:col-span-5">
            <h2 className={heading}>
              <T k="common.footer.updates" />
            </h2>
            <p className="mt-3 text-sm text-pearl/65">
              <T k="common.footer.updatesBody" />
            </p>
            <div className="mt-5">
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="mt-16 h-px bg-gradient-to-r from-gold/0 via-gold/50 to-gold/0" />

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
              <BrandMark />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-pearl/55">{site.tagline}</p>
          </div>

          <div className="lg:col-span-2">
            <h2 className={heading}>
              <T k="common.footer.explore" />
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    <T k={l.key} />
                    <span aria-hidden="true" className={underline} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className={heading}>
              <T k="common.footer.contact" />
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-pearl/45">
                  <T k="common.footer.email" />
                </span>
                <a href={`mailto:${site.email}`} className={linkClass}>
                  {site.email}
                  <span aria-hidden="true" className={underline} />
                </a>
              </li>
              <li>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-pearl/45">
                  <T k="common.footer.phone" />
                </span>
                <a href={phoneHref} className={linkClass}>
                  {site.phone}
                  <span aria-hidden="true" className={underline} />
                </a>
              </li>
              <li>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-pearl/45">
                  <T k="common.footer.messenger" />
                </span>
                <a href={site.messenger} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <T k="common.footer.chat" />
                  <span aria-hidden="true" className={underline} />
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className={heading}>
              <T k="common.footer.follow" />
            </h2>
            <div className="mt-5 flex gap-3">
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={socialClass}>
                <span className="sr-only">Instagram</span>
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className={socialClass}>
                <span className="sr-only">Facebook</span>
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
                </svg>
              </a>
              <a href={site.messenger} target="_blank" rel="noopener noreferrer" className={socialClass}>
                <span className="sr-only">Messenger</span>
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3C6.9 3 3 6.7 3 11.4c0 2.5 1.1 4.7 3 6.2V21l3-1.7c.9.3 1.9.4 3 .4 5.1 0 9-3.7 9-8.3S17.1 3 12 3Z" />
                  <path d="m7.5 13.5 3-3 2.5 2 3.5-3" strokeLinecap="round" />
                </svg>
              </a>
            </div>
            <h2 className={`${heading} mt-8`}>
              <T k="common.footer.language" />
            </h2>
            <LanguageToggle className="mt-4 text-pearl" />
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-pearl/10 py-8 text-xs text-pearl/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; <CopyrightYear /> {site.name}. <T k="common.footer.rights" />
          </p>
          <p className="inline-flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
            <T k="common.footer.demo" />
          </p>
          <a href="#main" className="group inline-flex items-center gap-2 rounded-sm uppercase tracking-[0.18em] hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
            <T k="common.footer.backToTop" />
            <span aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-0.5">&uarr;</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
