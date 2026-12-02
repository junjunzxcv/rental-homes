"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { site } from "@/lib/site";

const nav = [
  { href: "/properties", label: "Homes" },
  { href: "/#destinations", label: "Destinations" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8 shrink-0">
        <circle cx="16" cy="16" r="16" className="fill-lagoon" />
        <path d="M7 18.5 16 10l9 8.5" fill="none" stroke="#fffdf9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.5 17v6.5h11V17" fill="none" stroke="#fffdf9" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="23.5" cy="9" r="2.2" className="fill-terracotta" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight">{site.name}</span>
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon";

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-sand/85 backdrop-blur-md supports-[backdrop-filter]:bg-sand/75">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-shell"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 md:h-20">
        <Link href="/" className={`rounded-lg text-ink ${focusRing}`} onClick={() => setOpen(false)}>
          <BrandMark />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-shell hover:text-ink ${focusRing}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/properties"
            className={`hidden rounded-full bg-lagoon px-5 py-2.5 text-sm font-semibold text-shell shadow-sm transition-colors hover:bg-lagoon-dark sm:inline-flex ${focusRing}`}
          >
            Book a stay
          </Link>
          <button
            type="button"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-shell text-ink md:hidden ${focusRing}`}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
            </svg>
          </button>
        </div>
      </div>

      <div
        id={menuId}
        hidden={!open}
        className="border-t border-line/70 bg-sand md:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto max-w-7xl px-5 pb-6 pt-2 sm:px-8">
          <ul className="divide-y divide-line/70">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-lg py-4 font-display text-2xl text-ink ${focusRing}`}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-base text-terracotta">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/properties"
            onClick={() => setOpen(false)}
            className={`mt-4 flex w-full items-center justify-center rounded-full bg-lagoon px-5 py-3.5 text-base font-semibold text-shell hover:bg-lagoon-dark ${focusRing}`}
          >
            Book a stay
          </Link>
        </nav>
      </div>
    </header>
  );
}
