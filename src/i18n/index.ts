import type { Dict, Lang } from "./types";
import { common } from "./dict/common";
import { home } from "./dict/home";
import { property } from "./dict/property";
import { booking } from "./dict/booking";
import { pages } from "./dict/pages";

export type { Dict, Lang };
export const dictionary: Dict = { ...common, ...home, ...property, ...booking, ...pages };

/** Look up a key and fill {placeholders}. Falls back to English, then to the key itself. */
export function translate(lang: Lang, key: string, vars?: Record<string, string | number>): string {
  const entry = dictionary[key];
  let s = entry ? entry[lang] || entry.en : key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}
