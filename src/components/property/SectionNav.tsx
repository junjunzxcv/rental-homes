"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";

const SECTIONS = ["overview", "amenities", "reviews", "location", "nearby"] as const;

/** Sticky in-page navigation with a gold indicator on the section currently in view. */
export default function SectionNav() {
  const { t } = useLanguage();
  const [active, setActive] = useState<string>("overview");

  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label={t("property.nav.label")} className="sticky top-0 z-30 border-b border-line bg-ivory/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <ul className="-mb-px flex gap-6 overflow-x-auto [scrollbar-width:none] sm:gap-9 [&::-webkit-scrollbar]:hidden">
          {SECTIONS.map((id) => {
            const isActive = active === id;
            return (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative block py-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald ${
                    isActive ? "text-night" : "text-ink-soft hover:text-night"
                  }`}
                >
                  {t(`property.nav.${id}`)}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-px origin-left bg-gold transition-transform duration-500 ${isActive ? "scale-x-100" : "scale-x-0"}`}
                    aria-hidden="true"
                  />
                </a>
              </li>
            );
          })}
        </ul>
        <a
          href="#book"
          className="hidden shrink-0 rounded-full bg-emerald px-5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ivory transition duration-500 hover:bg-night lg:inline-block"
        >
          {t("property.nav.book")}
        </a>
      </div>
    </nav>
  );
}
