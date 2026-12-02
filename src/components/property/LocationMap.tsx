"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

interface LocationMapProps {
  name: string;
  label: string;
  lat: number;
  lng: number;
  mapQuery: string;
}

/** Google Maps embed (no API key needed) that warms from grayscale to colour on hover/focus. */
export default function LocationMap({ name, label, lat, lng, mapQuery }: LocationMapProps) {
  const { t } = useLanguage();
  const embed = `https://www.google.com/maps?q=${lat},${lng}&z=14&output=embed`;
  const href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

  return (
    <div>
      <div className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-line bg-emerald-tint sm:aspect-[16/9]">
        <iframe
          src={embed}
          title={t("property.location.mapTitle", { name })}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0 grayscale-[85%] sepia-[15%] transition duration-1000 ease-out group-hover:grayscale-0 group-hover:sepia-0 group-focus-within:grayscale-0 group-focus-within:sepia-0"
        />
        <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-night/5" aria-hidden="true" />
      </div>
      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-2xl text-night">{label}</p>
          <p className="mt-1 text-sm text-ink-soft">{t("property.location.privacy")}</p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-emerald px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition duration-500 hover:bg-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald sm:self-auto"
        >
          {t("property.location.open")}
          <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-500 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M7 13L14 6M8 6h6v6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="sr-only">{t("property.location.newTab")}</span>
        </a>
      </div>
    </div>
  );
}
