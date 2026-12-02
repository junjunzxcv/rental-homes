"use client";

import { useSyncExternalStore } from "react";
import { toDate, toISODate } from "@/lib/pricing";

const noopSubscribe = () => () => {};

/**
 * Today's local date as "YYYY-MM-DD", or null during server prerender / hydration.
 * Reading the clock only on the client keeps routes prerenderable under `cacheComponents`.
 */
export function useTodayISO(): string | null {
  return useSyncExternalStore(
    noopSubscribe,
    () => toISODate(new Date()),
    () => null,
  );
}

export function useToday(): Date | null {
  const iso = useTodayISO();
  return iso ? (toDate(iso) ?? null) : null;
}
