"use client";

import { useId, useState, type FormEvent } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";

/** Mock "Get updates" signup used in the footer. Nothing is sent anywhere. */
export default function NewsletterForm() {
  const { t } = useLanguage();
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "done" | "error">("idle");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("done");
    setEmail("");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <label htmlFor={`${id}-email`} className="sr-only">
        {t("common.footer.emailPlaceholder")}
      </label>
      <div className="flex items-center gap-2 border-b border-gold/50 pb-2 transition-colors focus-within:border-gold-light">
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder={t("common.footer.emailPlaceholder")}
          aria-invalid={status === "error"}
          aria-describedby={`${id}-msg`}
          className="min-w-0 flex-1 bg-transparent py-2 text-base text-pearl outline-none placeholder:text-pearl/45"
        />
        <button
          type="submit"
          className="group inline-flex shrink-0 items-center gap-2 rounded-full py-2 pl-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light transition-colors hover:text-pearl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {t("common.footer.subscribe")}
          <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">&rarr;</span>
        </button>
      </div>
      <p id={`${id}-msg`} role="status" aria-live="polite" className="mt-3 min-h-5 text-sm text-pearl/70">
        {status === "done" && t("common.footer.subscribed")}
        {status === "error" && <span className="text-gold-light">{t("common.footer.invalidEmail")}</span>}
      </p>
    </form>
  );
}
