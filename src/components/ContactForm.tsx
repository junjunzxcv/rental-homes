"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";

type Fields = { name: string; email: string; property: string; message: string };
/** Values are dictionary keys (translated when shown). */
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", property: "", message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "pages.form.err.name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "pages.form.err.email";
  if (f.message.trim().length < 10) e.message = "pages.form.err.message";
  return e;
}

export default function ContactForm({ properties }: { properties: { slug: string; name: string; city: string }[] }) {
  const { t } = useLanguage();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const update = (key: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    // TODO: wire this up to a real endpoint (e.g. a Route Handler that sends email via Resend).
    // For now the form only simulates a successful send.
    await new Promise((r) => setTimeout(r, 600));
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-[2rem] border border-gold/30 bg-pearl p-10 text-center shadow-[0_24px_60px_-36px_rgba(12,21,20,0.4)] sm:p-14">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold" aria-hidden>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h3 className="mt-6 font-display text-4xl font-light text-night">{t("pages.form.sentTitle")}</h3>
        <p className="mt-3 text-ink-soft">
          {t("pages.form.sentBody", { name: fields.name.trim().split(" ")[0], email: fields.email.trim() })}
        </p>
        <p className="mt-2 text-xs text-ink-soft/80">{t("pages.form.demo")}</p>
        <button
          type="button"
          onClick={() => {
            setFields(empty);
            setStatus("idle");
          }}
          className="mt-8 rounded-full border border-night/20 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-night transition-colors duration-300 hover:border-gold hover:text-emerald focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {t("pages.form.another")}
        </button>
      </div>
    );
  }

  const input =
    "mt-2 block w-full rounded-xl border bg-ivory/60 px-4 py-3 text-night placeholder:text-ink-soft/70 transition-colors focus:bg-pearl focus:outline-none focus:ring-2 focus:ring-gold/30";
  const border = (k: keyof Fields) => (errors[k] ? "border-[#9b3b2f]" : "border-line hover:border-gold/60 focus:border-gold");
  const labelCls = "text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-soft";
  const errorText = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`contact-${k}-error`} className="mt-1.5 text-sm text-[#9b3b2f]">
        {t(errors[k])}
      </p>
    ) : null;
  const aria = (k: keyof Fields) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `contact-${k}-error` : undefined,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-6 rounded-[2rem] border border-gold/25 bg-pearl p-6 shadow-[0_24px_60px_-36px_rgba(12,21,20,0.4)] sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelCls}>{t("pages.form.name")}</label>
          <input id="contact-name" name="name" autoComplete="name" value={fields.name} onChange={update("name")} className={`${input} ${border("name")}`} {...aria("name")} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className={labelCls}>{t("pages.form.email")}</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" value={fields.email} onChange={update("email")} className={`${input} ${border("email")}`} {...aria("email")} />
          {errorText("email")}
        </div>
      </div>
      <div>
        <label htmlFor="contact-property" className={labelCls}>
          {t("pages.form.home")} <span className="normal-case tracking-normal text-ink-soft/80">{t("pages.form.optional")}</span>
        </label>
        <select id="contact-property" name="property" value={fields.property} onChange={update("property")} className={`${input} ${border("property")}`}>
          <option value="">{t("pages.form.general")}</option>
          {properties.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name} — {p.city}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="contact-message" className={labelCls}>{t("pages.form.message")}</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={fields.message}
          onChange={update("message")}
          placeholder={t("pages.form.placeholder")}
          className={`${input} ${border("message")} resize-y`}
          {...aria("message")}
        />
        {errorText("message")}
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="relative w-full overflow-hidden rounded-full bg-emerald px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-pearl transition-colors duration-500 before:absolute before:inset-0 before:-translate-x-full before:bg-night before:transition-transform before:duration-500 hover:before:translate-x-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-60 sm:w-auto"
      >
        <span className="relative">{status === "sending" ? t("pages.form.sending") : t("pages.form.send")}</span>
      </button>
    </form>
  );
}
