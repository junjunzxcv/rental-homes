"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getProperty } from "@/data/properties";
import { inputClass } from "../ui";

const hero = getProperty("casa-alon-siargao")?.images[0];

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [forgot, setForgot] = useState(false);
  const [busy, setBusy] = useState(false);

  return (
    <main className="grid min-h-screen bg-ivory lg:grid-cols-[1.1fr_1fr]">
      {/* Photo side */}
      <div className="relative hidden overflow-hidden bg-night lg:block">
        {hero && <Image src={hero.src} alt="" fill priority sizes="55vw" className="object-cover opacity-80" />}
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/20" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 font-display text-xl text-gold-light">T</span>
            <span>
              <span className="block font-display text-2xl leading-none text-pearl">Tahanan Stays</span>
              <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-gold">Owner console</span>
            </span>
          </Link>
          <figure className="max-w-lg">
            <span className="font-display text-7xl leading-none text-gold" aria-hidden="true">&ldquo;</span>
            <blockquote className="-mt-6 font-display text-4xl leading-tight text-pearl">
              Every booking, every home, every guest — calmly in one place.
            </blockquote>
            <figcaption className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-gold-light">Casa Alon · Siargao</figcaption>
          </figure>
        </div>
      </div>

      {/* Sign-in side */}
      <div className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-night font-display text-xl text-gold-light">T</span>
            <span className="font-display text-2xl text-night">Tahanan Stays</span>
          </div>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold">Welcome back</p>
          <h1 className="mt-2 font-display text-5xl text-night">Sign in</h1>
          <p className="mt-2 text-sm text-ink-soft">Manage bookings, calendars and payouts for your homes.</p>

          <form
            className="mt-8 space-y-5 rounded-3xl border border-line bg-pearl p-6 shadow-[0_30px_60px_-40px_rgba(12,21,20,0.45)] sm:p-8"
            onSubmit={(e) => {
              e.preventDefault();
              setBusy(true);
              router.push("/admin");
            }}
          >
            <label className="block">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-night">Email</span>
              <input type="email" autoComplete="email" className={`${inputClass} mt-1.5`} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="owner@example.com" />
            </label>
            <label className="block">
              <span className="flex items-center justify-between">
                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-night">Password</span>
              </span>
              <input type="password" autoComplete="current-password" className={`${inputClass} mt-1.5`} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </label>
            <div className="flex items-center justify-between gap-3 text-sm">
              <label className="flex cursor-pointer items-center gap-2 text-ink-soft">
                <input type="checkbox" className="accent-emerald" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                Remember me
              </label>
              <button type="button" onClick={() => setForgot(true)} className="font-semibold text-emerald underline-offset-2 hover:underline">
                Forgot password?
              </button>
            </div>
            {forgot && (
              <p role="status" className="rounded-2xl bg-emerald-tint px-4 py-3 text-sm text-emerald">
                {email ? <>If <strong>{email}</strong> has an account, a reset link is on its way.</> : "Enter your email above and we'll send you a reset link."}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-emerald py-3 text-sm font-semibold text-pearl transition-colors hover:bg-emerald-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-60"
            >
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="mt-5 rounded-2xl border border-dashed border-gold/60 bg-gold-tint/60 px-4 py-3 text-center text-xs text-night">
            <strong className="font-semibold">Demo:</strong> any email and password works.
          </p>
          <p className="mt-6 text-center text-xs text-ink-soft">
            <Link href="/" className="hover:text-night">← Back to the public website</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
