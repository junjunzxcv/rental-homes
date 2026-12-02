"use client";

import Link from "next/link";
import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { site } from "@/lib/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import LanguageToggle from "@/i18n/LanguageToggle";

const nav = [
  { href: "/properties", key: "common.nav.homes" },
  { href: "/#destinations", key: "common.nav.destinations" },
  { href: "/about", key: "common.nav.about" },
  { href: "/contact", key: "common.nav.contact" },
];

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8 shrink-0 text-gold">
        <circle cx="16" cy="16" r="15.25" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M8.5 18 16 11l7.5 7" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11.5 16.8V23h9v-6.2" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
      <span className="font-display text-2xl font-medium tracking-tight">{site.name}</span>
    </span>
  );
}

/** Scroll position as an external store: true once the page has scrolled past 40px. */
const subscribeScroll = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
};
const getScrolled = () => window.scrollY > 40;
const getServerScrolled = () => false;

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

/*
 * Pages that start with a full-bleed hero mark it with `data-hero`. While at the top of such a page
 * the header is transparent with light text (pure CSS via body:has(), so no flash and no pathname hook).
 * Once scrolled it becomes a glassy ivory bar everywhere.
 */
export default function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, getServerScrolled);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const shell = scrolled
    ? "border-line/60 bg-pearl/75 text-night shadow-[0_10px_40px_-20px_rgba(12,21,20,0.35)] backdrop-blur-xl backdrop-saturate-150"
    : "border-transparent bg-ivory text-night [body:has([data-hero])_&]:bg-transparent [body:has([data-hero])_&]:text-pearl";

  // Book button: emerald normally; light pill while transparent over a hero.
  const bookBtn = scrolled
    ? "bg-emerald text-pearl"
    : "bg-emerald text-pearl [body:has([data-hero])_header_&]:bg-pearl [body:has([data-hero])_header_&]:text-night";

  return (
    <>
      <header
        data-scrolled={scrolled ? "true" : "false"}
        className={`sticky top-0 z-50 border-b transition-[background-color,color,box-shadow,border-color] duration-500 ${shell}`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-night focus:px-4 focus:py-2 focus:text-sm focus:text-pearl"
        >
          {t("common.skip")}
        </a>
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link href="/" className={`rounded-sm ${focusRing}`} aria-label={`${site.name}, ${t("common.home")}`}>
            <BrandMark />
          </Link>

          <nav aria-label={t("common.nav.main")} className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`group relative py-2 text-[13px] font-medium uppercase tracking-[0.18em] opacity-85 transition-opacity hover:opacity-100 ${focusRing}`}
                  >
                    {t(item.key)}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageToggle className="hidden sm:inline-flex" />
            <Link
              href="/properties"
              className={`group relative hidden overflow-hidden rounded-full px-6 py-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-500 hover:text-night sm:inline-flex ${bookBtn} ${focusRing}`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-500 ease-out group-hover:translate-x-0"
              />
              <span className="relative">{t("common.cta.book")}</span>
            </Link>
            <button
              type="button"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/25 lg:hidden ${focusRing}`}
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen(true)}
            >
              <span className="sr-only">{t("common.menu.open")}</span>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
                <path d="M4 8h16M8 16h12" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu (outside <header> so backdrop-filter doesn't trap the fixed overlay). */}
      <div
        id={menuId}
        role="dialog"
        aria-modal="true"
        aria-label={t("common.menu.label")}
        inert={!open}
        className={`fixed inset-0 z-[60] flex flex-col bg-night text-pearl transition-[opacity,visibility] duration-500 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-emerald/60 blur-3xl" />
        <div className="relative mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" onClick={() => setOpen(false)} className={`rounded-sm ${focusRing}`}>
            <BrandMark />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-pearl/25 ${focusRing}`}
          >
            <span className="sr-only">{t("common.menu.close")}</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="relative mx-5 h-px bg-gradient-to-r from-gold/0 via-gold/60 to-gold/0 sm:mx-8" />

        <nav aria-label={t("common.nav.main")} className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 sm:px-8">
          <ul className="space-y-2">
            {nav.map((item, i) => (
              <li
                key={item.href}
                style={{ transitionDelay: open ? `${150 + i * 80}ms` : "0ms" }}
                className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`group flex items-baseline gap-5 rounded-sm py-2 font-display text-5xl font-light sm:text-6xl ${focusRing}`}
                >
                  <span className="font-sans text-xs tracking-[0.2em] text-gold">0{i + 1}</span>
                  <span className="transition-colors duration-300 group-hover:text-gold-light group-hover:italic">{t(item.key)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          style={{ transitionDelay: open ? "500ms" : "0ms" }}
          className={`relative mx-auto flex w-full max-w-7xl flex-col gap-5 px-5 pb-10 transition-[opacity,transform] duration-700 sm:px-8 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
        >
          <Link
            href="/properties"
            onClick={() => setOpen(false)}
            className={`flex w-full items-center justify-center rounded-full bg-gold px-5 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-night transition-colors hover:bg-gold-light ${focusRing}`}
          >
            {t("common.cta.book")}
          </Link>
          <div className="flex items-center justify-between text-sm text-pearl/70">
            <a href={`mailto:${site.email}`} className={`rounded-sm hover:text-pearl ${focusRing}`}>{site.email}</a>
            <LanguageToggle />
          </div>
        </div>
      </div>
    </>
  );
}
