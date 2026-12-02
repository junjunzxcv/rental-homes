import type { ReactNode } from "react";
import type { Attraction } from "@/lib/types";
import { L, T } from "@/i18n/T";
import Reveal from "@/components/motion/Reveal";

const kindIcon: Record<Attraction["kind"], ReactNode> = {
  beach: (
    <>
      <path d="M3 12a9 9 0 0 1 18 0z" />
      <path d="M12 12l-3.5 9M7.5 12C8 8 9.8 4.5 12 3c2.2 1.5 4 5 4.5 9M4 21h14" />
    </>
  ),
  food: (
    <>
      <path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10" />
      <path d="M17 21V3c-2 1.5-3 4-3 7v3h3" />
    </>
  ),
  nature: (
    <>
      <path d="M12 3l6 9h-3.5l4 6h-13l4-6H6z" />
      <path d="M12 18v3" />
    </>
  ),
  shopping: (
    <>
      <path d="M5 8h14l-1 13H6z" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
    </>
  ),
  activity: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M14.8 9.2l-1.8 3.8-3.8 1.8 1.8-3.8z" />
    </>
  ),
  landmark: (
    <>
      <path d="M3 9.5L12 4l9 5.5M4.5 20.5h15M6 10v8M10 10v8M14 10v8M18 10v8" />
    </>
  ),
};

export default function Nearby({ attractions }: { attractions: Attraction[] }) {
  if (attractions.length === 0) return null;
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {attractions.map((a, i) => (
        <Reveal as="li" key={a.name} delay={(i % 4) * 80}>
          <article className="group relative flex h-full gap-5 overflow-hidden rounded-2xl border border-line bg-pearl p-5 transition duration-500 hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-[0_24px_40px_-28px_rgba(12,21,20,0.35)] sm:p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald text-gold-light transition-colors duration-500 group-hover:bg-night">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {kindIcon[a.kind]}
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.7rem] font-medium uppercase tracking-[0.2em]">
                <span className="text-gold">
                  <T k={`property.nearby.kind.${a.kind}`} />
                </span>
                <span className="h-px w-4 bg-gold/50" aria-hidden="true" />
                <span className="text-ink-soft">{a.distance}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl leading-tight text-night">{a.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                <L en={a.description.en} tl={a.description.tl} />
              </p>
            </div>
            <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 group-hover:scale-x-100" aria-hidden="true" />
          </article>
        </Reveal>
      ))}
    </ul>
  );
}
