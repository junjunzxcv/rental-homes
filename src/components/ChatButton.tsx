"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { site } from "@/lib/site";

/**
 * Floating "Chat with us" button (bottom-right). Opens a small panel with Messenger and WhatsApp links.
 * Sits higher below the lg breakpoint so it never covers the property page's mobile booking bar.
 */
export default function ChatButton() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const panelId = useId();
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t("pages.chat.greeting", { brand: site.name }))}`;

  const options = [
    {
      key: "messenger",
      href: site.messenger,
      label: "Messenger",
      hint: t("pages.chat.messengerHint"),
      icon: (
        <path d="M12 3.5c-4.7 0-8.5 3.5-8.5 7.9 0 2.4 1.1 4.6 3 6.1v3l2.8-1.5c.9.2 1.8.3 2.7.3 4.7 0 8.5-3.5 8.5-7.9S16.7 3.5 12 3.5Zm-4 9.5 3-3.2 2 2 3-3.2" />
      ),
    },
    {
      key: "whatsapp",
      href: whatsappHref,
      label: "WhatsApp",
      hint: t("pages.chat.whatsappHint"),
      icon: (
        <>
          <path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.4 18.6Z" />
          <path d="M9.5 8.5c0 3 2.6 5.8 5.5 6l1-1.4-1.8-.9-.8.8c-.9-.4-1.9-1.4-2.3-2.3l.8-.8-.9-1.8-1.5.4Z" />
        </>
      ),
    },
  ];

  return (
    <div
      ref={rootRef}
      className="fixed bottom-24 right-4 z-40 flex flex-col items-end sm:right-6 lg:bottom-6"
    >
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-labelledby={titleId}
          className="mb-4 w-[min(20rem,calc(100vw-2rem))] origin-bottom-right animate-fade-up overflow-hidden rounded-2xl border border-gold/30 bg-pearl/95 shadow-[0_24px_60px_-20px_rgba(12,21,20,0.45)] backdrop-blur-md"
        >
          <div className="relative bg-night px-5 pb-5 pt-6 text-pearl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">{site.name}</p>
            <h2 id={titleId} className="mt-2 font-display text-2xl leading-tight">
              {t("pages.chat.title")}
            </h2>
            <p className="mt-1 flex items-center gap-2 text-xs text-pearl/75">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-light" aria-hidden="true" />
              {t("pages.chat.replies")}
            </p>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
              aria-label={t("pages.chat.close")}
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-pearl/70 transition hover:bg-pearl/10 hover:text-pearl focus-visible:outline-2 focus-visible:outline-gold-light"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <ul className="divide-y divide-line p-2">
            {options.map((o, i) => (
              <li key={o.key}>
                <a
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={o.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-gold-tint focus-visible:bg-gold-tint focus-visible:outline-none"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 text-emerald transition-colors group-hover:border-gold group-hover:bg-emerald group-hover:text-pearl">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {o.icon}
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-night">{o.label}</span>
                    <span className="block text-xs text-ink-soft">{o.hint}</span>
                  </span>
                  <span aria-hidden="true" className="text-gold transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                  <span className="sr-only">{t("pages.chat.newTab")}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-haspopup="dialog"
        aria-label={open ? t("pages.chat.close") : t("pages.chat.open")}
        onClick={() => setOpen((v) => !v)}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald text-pearl shadow-[0_12px_30px_-10px_rgba(12,21,20,0.6)] ring-1 ring-gold/60 transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        {!open && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-gold/60 animate-[ping_2.6s_cubic-bezier(0,0,0.2,1)_infinite]"
          />
        )}
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-gold-light" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {open ? (
            <path d="M6 6l12 12M18 6 6 18" />
          ) : (
            <>
              <path d="M20 11.5c0 4.1-3.6 7.5-8 7.5-1.1 0-2.1-.2-3-.5L4 20l1.3-3.7C4.5 15 4 13.3 4 11.5 4 7.4 7.6 4 12 4s8 3.4 8 7.5Z" />
              <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" strokeWidth="2.2" />
            </>
          )}
        </svg>
      </button>
    </div>
  );
}
