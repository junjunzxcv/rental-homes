"use client";

import { useId, useState, type FormEvent } from "react";
import { normalizePromoCode, validatePromoCode, type PromoResult, type Quote } from "@/lib/pricing";
import type { Property } from "@/lib/types";
import { useBookingText } from "./useBookingText";

/** Promo result for the current state: from the quote when dates are chosen, otherwise a dates-free check. */
export function promoResultFor(property: Property, code: string, q: Quote | null): PromoResult | undefined {
  if (!code) return undefined;
  if (q?.promo) return q.promo;
  return { code, ...validatePromoCode(property, code), discount: 0 };
}

interface Props {
  /** Currently applied code ("" when none). */
  applied: string;
  result?: PromoResult;
  onApply: (code: string) => void;
  onRemove: () => void;
  /** Whether the stay dates are chosen (otherwise the savings can't be shown yet). */
  hasDates: boolean;
  /** Render as a collapsible "Have a promo code?" disclosure. */
  collapsible?: boolean;
}

/** Promo code input with Apply / Remove and success / error states. */
export default function PromoCodeField({ applied, result, onApply, onRemove, hasDates, collapsible = true }: Props) {
  const { t, promoError, pick } = useBookingText();
  const id = useId();
  const [open, setOpen] = useState(!collapsible || !!applied);
  const [draft, setDraft] = useState(applied);
  const [emptyError, setEmptyError] = useState(false);

  const ok = !!applied && result?.status === "ok";
  const error = emptyError ? t("booking.promo.empty") : applied && result ? promoError(result) : null;
  const inputId = `${id}-input`;
  const msgId = `${id}-msg`;

  const apply = (e?: FormEvent) => {
    e?.preventDefault();
    const code = normalizePromoCode(draft);
    if (!code) {
      setEmptyError(true);
      return;
    }
    setEmptyError(false);
    setDraft(code);
    onApply(code);
  };

  const remove = () => {
    setDraft("");
    setEmptyError(false);
    onRemove();
  };

  return (
    <div>
      {collapsible && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          className="group inline-flex items-center gap-2 text-sm font-medium text-night focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald"
        >
          <span className="relative">
            {t("booking.promo.toggle")}
            <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
          </span>
          <svg
            viewBox="0 0 20 20"
            className={`h-4 w-4 fill-gold transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          >
            <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4z" />
          </svg>
        </button>
      )}

      <div
        id={`${id}-panel`}
        hidden={!open}
        className={collapsible ? "mt-3" : ""}
      >
        {/* Not a <form>: this field may sit inside the booking request form. */}
        <label htmlFor={inputId} className={collapsible ? "sr-only" : "block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold"}>
          {t("booking.promo.label")}
        </label>
        <div className={`flex gap-2 ${collapsible ? "" : "mt-2"}`}>
          <input
            id={inputId}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value.toUpperCase());
              setEmptyError(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                apply();
              }
            }}
            readOnly={ok}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            placeholder={t("booking.promo.placeholder")}
            aria-invalid={!!error}
            aria-describedby={error || ok ? msgId : undefined}
            className={`min-w-0 flex-1 rounded-full border bg-pearl px-4 py-2.5 font-mono text-sm uppercase tracking-[0.15em] text-night placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-ink-soft/70 transition focus:outline-none focus:ring-2 focus:ring-gold/40 ${
              error ? "border-[#9b3d2c]" : ok ? "border-emerald/50 bg-emerald-tint/40" : "border-line focus:border-gold"
            }`}
          />
          {ok ? (
            <button
              type="button"
              onClick={remove}
              className="shrink-0 rounded-full border border-line px-4 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:border-night hover:text-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
            >
              {t("booking.promo.remove")}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => apply()}
              className="shrink-0 rounded-full bg-night px-5 py-2.5 text-sm font-semibold text-pearl transition-colors duration-300 hover:bg-emerald focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
            >
              {t("booking.promo.apply")}
            </button>
          )}
        </div>

        <div id={msgId} role="status" aria-live="polite" className="min-h-0">
          {ok && result?.promo && (
            <p className="mt-2.5 flex items-start gap-2 text-sm text-emerald">
              <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 fill-emerald" aria-hidden="true">
                <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0z" />
              </svg>
              <span>
                {t("booking.promo.applied", { code: result.code, label: pick(result.promo.label) })}
                {!hasDates && <span className="block text-xs text-ink-soft">{t("booking.promo.pendingDates")}</span>}
              </span>
            </p>
          )}
          {error && <p className="mt-2.5 text-sm font-medium text-[#9b3d2c]">{error}</p>}
        </div>
      </div>
    </div>
  );
}
