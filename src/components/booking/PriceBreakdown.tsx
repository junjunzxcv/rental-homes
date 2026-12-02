"use client";

import type { LineItem, Quote } from "@/lib/pricing";
import { formatPHP } from "@/lib/format";
import { useBookingText } from "./useBookingText";

/** Line-item price breakdown for a stay quote (discounts shown in emerald, total in gold). */
export default function PriceBreakdown({ quote, className = "" }: { quote: Quote; className?: string }) {
  const { t, tn, pick } = useBookingText();
  if (quote.nights === 0) return null;

  const labelFor = (item: LineItem): string => {
    switch (item.kind) {
      case "weekday":
        return tn("booking.price.weeknights", item.count ?? 0, { rate: formatPHP(item.rate ?? 0) });
      case "weekend":
        return tn("booking.price.weekendNights", item.count ?? 0, { rate: formatPHP(item.rate ?? 0) });
      case "cleaning":
        return t("booking.price.cleaning");
      case "longStay":
        return `${item.labels ? pick(item.labels) : item.label} · ${t("booking.price.percentOff", { p: item.percent ?? 0 })}`;
      case "promo":
        return `${t("booking.price.promo", { code: item.code ?? "" })}${
          item.percent ? ` · ${t("booking.price.percentOff", { p: item.percent })}` : ""
        }`;
      default:
        return item.label;
    }
  };

  const savings = quote.longStayDiscount + quote.promoDiscount;

  return (
    <div className={className}>
      <dl className="space-y-2.5 text-sm">
        {quote.lineItems.map((item, i) => {
          const discount = item.amount < 0;
          return (
            <div key={`${item.kind ?? "item"}-${i}`} className="flex items-baseline justify-between gap-4">
              <dt className={discount ? "text-emerald" : "text-ink-soft"}>{labelFor(item)}</dt>
              <dd className={`tabular-nums ${discount ? "font-medium text-emerald" : "text-night"}`}>
                {discount ? `−${formatPHP(-item.amount)}` : formatPHP(item.amount)}
              </dd>
            </div>
          );
        })}
        <div className="flex items-baseline justify-between gap-4 border-t border-gold/40 pt-4">
          <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-night">
            {t("booking.price.total")}{" "}
            <span className="font-normal normal-case tracking-normal text-ink-soft">
              ({tn("booking.nights", quote.nights)})
            </span>
          </dt>
          <dd className="font-display text-3xl tabular-nums text-gold">{formatPHP(quote.total)}</dd>
        </div>
      </dl>
      {savings > 0 && (
        <p className="mt-3 inline-flex rounded-full bg-emerald-tint px-3 py-1 text-xs font-semibold text-emerald">
          {t("booking.price.youSave", { amount: formatPHP(savings) })}
        </p>
      )}
    </div>
  );
}
