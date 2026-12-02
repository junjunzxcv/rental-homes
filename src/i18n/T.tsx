"use client";

import { useLanguage } from "./LanguageProvider";

/** Translated text usable inside SERVER components: <T k="home.hero.title" /> or <T k="common.guests" vars={{ n: 4 }} /> */
export function T({ k, vars }: { k: string; vars?: Record<string, string | number> }) {
  const { t } = useLanguage();
  return <>{t(k, vars)}</>;
}

/** Pick between an English and Tagalog value (e.g. data objects with { en, tl }): <L en="..." tl="..." /> */
export function L({ en, tl }: { en: string; tl?: string }) {
  const { lang } = useLanguage();
  return <>{lang === "tl" && tl ? tl : en}</>;
}
