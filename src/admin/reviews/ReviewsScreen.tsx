"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { properties } from "@/data/properties";
import { useAdmin, type DemoReview } from "../store";
import { Button, Card, EmptyState, PageHeader, inputClass } from "../ui";
import { Avatar, HomeThumb, Stars, homeName } from "../bookings/shared";

const avg = (list: DemoReview[]) => (list.length ? list.reduce((s, r) => s + r.rating, 0) / list.length : 0);
const monthLabel = (ym: string) => format(parseISO(`${ym}-01`), "MMMM yyyy");

export default function ReviewsScreen() {
  const { reviews, settings } = useAdmin();
  const [home, setHome] = useState("all");
  const [needsReply, setNeedsReply] = useState(false);

  const overall = avg(reviews);
  const distribution = [5, 4, 3, 2, 1].map((star) => ({ star, count: reviews.filter((r) => r.rating === star).length }));
  const maxCount = Math.max(...distribution.map((d) => d.count), 1);
  const perHome = properties
    .map((p) => {
      const list = reviews.filter((r) => r.slug === p.slug);
      return { slug: p.slug, name: p.name, count: list.length, avg: avg(list) };
    })
    .filter((h) => h.count > 0)
    .sort((a, b) => b.avg - a.avg);
  const unanswered = reviews.filter((r) => !r.reply).length;

  const list = reviews
    .filter((r) => (home === "all" || r.slug === home) && (!needsReply || !r.reply))
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Reputation" title="Reviews" description="See what guests say about each home and reply as the owner." />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Card>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="text-center sm:w-40 sm:shrink-0">
              <p className="font-display text-7xl leading-none text-night">{overall.toFixed(2)}</p>
              <Stars rating={overall} className="mt-2" />
              <p className="mt-1 text-xs text-ink-soft">
                {reviews.length} reviews · {unanswered} awaiting reply
              </p>
            </div>
            <ul className="flex-1 space-y-2" aria-label="Rating distribution">
              {distribution.map((d) => (
                <li key={d.star} className="flex items-center gap-3 text-xs" title={`${d.count} review${d.count === 1 ? "" : "s"} with ${d.star} stars`}>
                  <span className="w-8 shrink-0 font-semibold text-night">{d.star} ★</span>
                  <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-ivory ring-1 ring-line">
                    <span className="absolute inset-y-0 left-0 rounded-full bg-gold transition-[width] duration-700" style={{ width: `${(d.count / maxCount) * 100}%` }} />
                  </span>
                  <span className="w-6 shrink-0 text-right tabular-nums text-ink-soft">{d.count}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card title="By home">
          <ul className="space-y-3">
            {perHome.map((h) => (
              <li key={h.slug}>
                <button
                  type="button"
                  onClick={() => setHome(home === h.slug ? "all" : h.slug)}
                  aria-pressed={home === h.slug}
                  className={`flex w-full items-center gap-3 rounded-2xl px-2 py-1.5 text-left transition-colors hover:bg-ivory ${home === h.slug ? "bg-gold-tint/60" : ""}`}
                >
                  <HomeThumb slug={h.slug} size={32} />
                  <span className="min-w-0 flex-1 truncate text-sm text-night">{h.name}</span>
                  <span className="hidden h-1.5 w-28 overflow-hidden rounded-full bg-ivory ring-1 ring-line sm:block" aria-hidden="true">
                    <span className="block h-full rounded-full bg-emerald" style={{ width: `${(h.avg / 5) * 100}%` }} />
                  </span>
                  <span className="w-10 text-right font-display text-lg text-night">{h.avg.toFixed(1)}</span>
                  <span className="w-8 text-right text-xs text-ink-soft">({h.count})</span>
                </button>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="flex flex-col gap-3 rounded-3xl border border-line bg-pearl p-4 sm:flex-row sm:items-center">
        <label className="block sm:w-64">
          <span className="sr-only">Filter by home</span>
          <select className={inputClass} value={home} onChange={(e) => setHome(e.target.value)}>
            <option value="all">All homes</option>
            {properties.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex cursor-pointer items-center gap-3 text-sm text-night">
          <button
            type="button"
            role="switch"
            aria-checked={needsReply}
            onClick={() => setNeedsReply((v) => !v)}
            className={`relative h-6 w-11 rounded-full transition-colors ${needsReply ? "bg-emerald" : "bg-line"}`}
          >
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-pearl shadow transition-transform ${needsReply ? "translate-x-5" : "translate-x-0.5"}`} />
          </button>
          Needs reply only <span className="rounded-full bg-gold-tint px-2 py-0.5 text-[0.68rem] font-semibold text-[#7a5a2b]">{unanswered}</span>
        </label>
        <p className="text-sm text-ink-soft sm:ml-auto" aria-live="polite">
          {list.length} review{list.length === 1 ? "" : "s"}
        </p>
      </div>

      {list.length === 0 ? (
        <EmptyState title={needsReply ? "All caught up" : "No reviews yet"} body={needsReply ? "Every review has an owner reply." : undefined} />
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {list.map((r) => (
            <ReviewCard key={r.id} review={r} ownerName={settings.businessName} />
          ))}
        </div>
      )}
    </div>
  );
}

function ReviewCard({ review: r, ownerName }: { review: DemoReview; ownerName: string }) {
  const { replyToReview, toast } = useAdmin();
  const [editing, setEditing] = useState(!r.reply);
  const [draft, setDraft] = useState(r.reply ?? "");
  const firstName = r.name.split(" ")[0];

  const post = () => {
    const text = draft.trim();
    if (!text) return;
    const isEdit = !!r.reply;
    replyToReview(r.id, text);
    setEditing(false);
    toast(isEdit ? "Reply updated" : `Reply posted to ${firstName}'s review`);
  };

  return (
    <article className="flex flex-col rounded-3xl border border-line bg-pearl p-5 sm:p-6">
      <header className="flex items-start gap-3">
        <Avatar name={r.name} />
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-night">{r.name}</p>
          <p className="text-xs text-ink-soft">
            {r.from} · {monthLabel(r.date)}
          </p>
        </div>
        <div className="text-right">
          <Stars rating={r.rating} />
          {!r.reply && <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">Needs reply</p>}
        </div>
      </header>
      <div className="mt-3 flex items-center gap-2 text-xs text-ink-soft">
        <HomeThumb slug={r.slug} size={22} />
        {homeName(r.slug)}
      </div>
      <p className="mt-3 font-display text-xl leading-snug text-night">&ldquo;{r.text.en}&rdquo;</p>

      <div className="mt-auto pt-4">
        {editing ? (
          <div className="space-y-2">
            <label className="block">
              <span className="sr-only">Reply to {r.name}</span>
              <textarea
                className={`${inputClass} min-h-20`}
                placeholder={`Thank ${firstName} and respond as the owner…`}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
            </label>
            <div className="flex justify-end gap-2">
              {r.reply && (
                <Button
                  variant="ghost"
                  onClick={() => {
                    setDraft(r.reply ?? "");
                    setEditing(false);
                  }}
                >
                  Cancel
                </Button>
              )}
              <Button onClick={post} disabled={!draft.trim()}>
                {r.reply ? "Save reply" : "Post reply"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border-l-2 border-gold bg-ivory/70 px-4 py-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">Response from {ownerName}</p>
              <button type="button" onClick={() => setEditing(true)} className="text-xs font-semibold text-emerald underline-offset-4 hover:underline">
                Edit
              </button>
            </div>
            <p className="mt-1.5 whitespace-pre-line text-sm text-night">{r.reply}</p>
          </div>
        )}
      </div>
    </article>
  );
}
