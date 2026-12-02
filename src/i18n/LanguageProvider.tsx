"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { translate, type Lang } from "./index";

const STORAGE_KEY = "lang";
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
};
const getSnapshot = (): Lang => (localStorage.getItem(STORAGE_KEY) === "tl" ? "tl" : "en");
const getServerSnapshot = (): Lang => "en";

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
}
const LanguageContext = createContext<Ctx>({ lang: "en", setLang: () => {}, t: (k, v) => translate("en", k, v) });

/** Wraps the app. The server always renders English; the saved choice applies right after load. */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const setLang = useCallback((l: Lang) => {
    localStorage.setItem(STORAGE_KEY, l);
    listeners.forEach((cb) => cb());
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "tl" ? "tl" : "en";
  }, [lang]);
  const value = useMemo<Ctx>(() => ({ lang, setLang, t: (k, v) => translate(lang, k, v) }), [lang, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** In client components: const { t, lang } = useLanguage(); t("common.nav.homes") */
export const useLanguage = () => useContext(LanguageContext);
