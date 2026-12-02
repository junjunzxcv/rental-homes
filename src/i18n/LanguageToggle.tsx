"use client";

import { useLanguage } from "./LanguageProvider";

/** EN / TL pill switch. Pass className to adapt to light or dark backgrounds. */
export default function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage();
  return (
    <div role="group" aria-label="Language" className={`inline-flex rounded-full border border-current/20 p-0.5 text-xs font-semibold ${className}`}>
      {(["en", "tl"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1 uppercase tracking-wider transition-colors ${lang === l ? "bg-gold text-night" : "opacity-70 hover:opacity-100"}`}
        >
          {l === "en" ? "EN" : "TL"}
        </button>
      ))}
    </div>
  );
}
