import Link from "next/link";
import { cacheLife } from "next/cache";
import { site } from "@/lib/site";
import { BrandMark } from "@/components/layout/Header";

const quickLinks = [
  { href: "/properties", label: "All homes" },
  { href: "/#destinations", label: "Destinations" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

/** Year is captured in the static shell and refreshed daily (Cache Components). */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass =
  "rounded text-shell/75 transition-colors hover:text-shell focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-shell";

export default function Footer() {
  const phoneHref = `tel:${site.phone.replace(/[^+\d]/g, "")}`;

  return (
    <footer className="bg-ink text-shell">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandMark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-shell/70">
              {site.tagline}. A small collection of homes we look after ourselves — book directly with
              the owner, no platform fees.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-shell/20 ${linkClass}`}>
                <span className="sr-only">Instagram</span>
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-shell/20 ${linkClass}`}>
                <span className="sr-only">Facebook</span>
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
                </svg>
              </a>
              <a href={site.messenger} target="_blank" rel="noopener noreferrer" className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-shell/20 ${linkClass}`}>
                <span className="sr-only">Messenger</span>
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3C6.9 3 3 6.7 3 11.4c0 2.5 1.1 4.7 3 6.2V21l3-1.7c.9.3 1.9.4 3 .4 5.1 0 9-3.7 9-8.3S17.1 3 12 3Z" />
                  <path d="m7.5 13.5 3-3 2.5 2 3.5-3" strokeLinecap="round" />
                </svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-lg">Explore</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-lg">Get in touch</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <span className="block text-xs uppercase tracking-widest text-shell/50">Email</span>
                <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-widest text-shell/50">Phone / Viber</span>
                <a href={phoneHref} className={linkClass}>{site.phone}</a>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-widest text-shell/50">Messenger</span>
                <a href={site.messenger} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Chat with us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-shell/15 pt-6 text-xs text-shell/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />
            Demo content — placeholder homes and photos
          </p>
        </div>
      </div>
    </footer>
  );
}
