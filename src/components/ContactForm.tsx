"use client";

import { useState, type FormEvent } from "react";

type Fields = { name: string; email: string; property: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", property: "", message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.message.trim().length < 10) e.message = "Please write a short message (at least 10 characters).";
  return e;
}

export default function ContactForm({ properties }: { properties: { slug: string; name: string; city: string }[] }) {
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
      <div role="status" className="rounded-2xl border border-line bg-shell p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-lagoon-tint text-2xl text-lagoon" aria-hidden>
          ✓
        </div>
        <h3 className="mt-4 font-display text-2xl text-ink">Message sent</h3>
        <p className="mt-2 text-ink-soft">
          Thanks, {fields.name.trim().split(" ")[0]}! We&apos;ll get back to you at {fields.email.trim()} soon.
        </p>
        <p className="mt-1 text-xs text-ink-soft/80">(Demo only — messages are not delivered yet.)</p>
        <button
          type="button"
          onClick={() => {
            setFields(empty);
            setStatus("idle");
          }}
          className="mt-6 rounded-full border border-line px-5 py-2 text-sm font-semibold text-lagoon hover:bg-lagoon-tint"
        >
          Send another message
        </button>
      </div>
    );
  }

  const input =
    "mt-1.5 block w-full rounded-xl border bg-shell px-4 py-3 text-ink placeholder:text-ink-soft/60 focus:outline-none focus:ring-2 focus:ring-lagoon/40";
  const border = (k: keyof Fields) => (errors[k] ? "border-terracotta" : "border-line focus:border-lagoon");
  const errorText = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`contact-${k}-error`} className="mt-1.5 text-sm text-terracotta">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Fields) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `contact-${k}-error` : undefined,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-line bg-shell p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-sm font-semibold text-ink">Name</label>
          <input id="contact-name" name="name" autoComplete="name" value={fields.name} onChange={update("name")} className={`${input} ${border("name")}`} {...aria("name")} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="text-sm font-semibold text-ink">Email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" value={fields.email} onChange={update("email")} className={`${input} ${border("email")}`} {...aria("email")} />
          {errorText("email")}
        </div>
      </div>
      <div>
        <label htmlFor="contact-property" className="text-sm font-semibold text-ink">
          Home <span className="font-normal text-ink-soft">(optional)</span>
        </label>
        <select id="contact-property" name="property" value={fields.property} onChange={update("property")} className={`${input} ${border("property")}`}>
          <option value="">General question</option>
          {properties.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name} — {p.city}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="contact-message" className="text-sm font-semibold text-ink">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={fields.message}
          onChange={update("message")}
          placeholder="Your dates, number of guests, and any questions…"
          className={`${input} ${border("message")} resize-y`}
          {...aria("message")}
        />
        {errorText("message")}
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-lagoon px-6 py-3 font-semibold text-shell transition hover:bg-lagoon-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
