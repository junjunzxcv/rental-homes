import type { Quote } from "@/lib/pricing";
import { formatPHP } from "@/lib/format";

/** Line-item price breakdown for a stay quote. */
export default function PriceBreakdown({ quote, className = "" }: { quote: Quote; className?: string }) {
  if (quote.nights === 0) return null;
  return (
    <dl className={`space-y-2 text-sm ${className}`}>
      {quote.lineItems.map((item) => (
        <div key={item.label} className="flex items-baseline justify-between gap-4">
          <dt className="text-ink-soft">{item.label}</dt>
          <dd className="tabular-nums text-ink">{formatPHP(item.amount)}</dd>
        </div>
      ))}
      <div className="flex items-baseline justify-between gap-4 border-t border-line pt-3 text-base font-semibold">
        <dt>
          Total <span className="font-normal text-ink-soft">({quote.nights} {quote.nights === 1 ? "night" : "nights"})</span>
        </dt>
        <dd className="tabular-nums text-terracotta">{formatPHP(quote.total)}</dd>
      </div>
    </dl>
  );
}
