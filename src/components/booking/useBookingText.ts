"use client";

import { useCallback } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Property } from "@/lib/types";
import type { PromoResult, StayError } from "@/lib/pricing";

/** Translation helpers shared by the booking components. */
export function useBookingText() {
  const { t, lang } = useLanguage();

  /** Plural lookup: `${key}.one` when n === 1, otherwise `${key}.other`. */
  const tn = useCallback(
    (key: string, n: number, vars?: Record<string, string | number>) =>
      t(`${key}.${n === 1 ? "one" : "other"}`, { n, ...vars }),
    [t],
  );

  const stayError = useCallback(
    (property: Property, error: StayError): string => {
      switch (error) {
        case "missing-dates":
          return t("booking.err.missingDates");
        case "invalid-order":
          return t("booking.err.invalidOrder");
        case "past":
          return t("booking.err.past");
        case "min-nights":
          return t("booking.err.minNights", { n: property.pricing.minNights });
        case "unavailable":
          return t("booking.err.unavailable");
        case "guests":
          return t("booking.err.guests", { n: property.capacity.guests });
      }
    },
    [t],
  );

  /** Message for a promo validation result (null when OK). */
  const promoError = useCallback(
    (result: PromoResult): string | null => {
      switch (result.status) {
        case "ok":
          return null;
        case "invalid":
          return t("booking.promo.invalid");
        case "expired":
          return t("booking.promo.expired");
        case "minNights":
          return t("booking.promo.minNights", { n: result.promo?.minNights ?? 1 });
        case "notForThisHome":
          return t("booking.promo.notForThisHome");
      }
    },
    [t],
  );

  /** Pick the current language from a { en, tl } object. */
  const pick = useCallback((v: { en: string; tl: string }) => (lang === "tl" && v.tl ? v.tl : v.en), [lang]);

  return { t, lang, tn, stayError, promoError, pick };
}
