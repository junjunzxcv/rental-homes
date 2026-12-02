# Tahanan Stays — vacation rental website

A multi-property short-term rental website for a family-run collection of vacation homes across the Philippines
(Siargao, Baguio, Taguig/BGC, Batangas, Tagaytay and Cebu). Guests can browse homes, view photo galleries and
availability calendars, see transparent pricing, and send a booking request directly to the owner.

> **Demo content:** all homes, prices, names, reviews and contact details are **placeholders**. The photos are
> **sample images from [Unsplash](https://unsplash.com)** (free under the Unsplash License) standing in until the
> owner's own photos arrive. Replace everything before launch (see [Editing homes](#editing-homes) and
> [Brand & contact](#brand--contact)).

## Features

| Feature | What it does | Where to edit |
| ------- | ------------ | ------------- |
| **Luxury design** | "Midnight & Champagne" palette, Cormorant Garamond + Manrope fonts, scroll-reveal and parallax effects (respects reduced motion) | Colors, fonts and animations: `src/app/globals.css`; effects: `src/components/motion/` |
| **English / Tagalog switch** | Language toggle in the header; the choice is remembered in the browser | All UI text: `src/i18n/dict/*.ts` (`common`, `home`, `property`, `booking`, `pages`) — each key has an `en` and `tl` value |
| **Guest reviews** | Star ratings and written reviews on each home's page | `reviewsBySlug` in `src/data/extras.ts` |
| **Maps** | A map of each home's location | `coordinates` (and `location.mapQuery`) on each home in `src/data/properties.ts` |
| **Nearby attractions** | Beaches, restaurants and sights near each home, with approximate distances | `attractionsBySlug` in `src/data/extras.ts` |
| **Floating chat button** | Bottom-right button that opens Messenger or WhatsApp (with a ready-made greeting) | `messenger` and `whatsapp` in `src/lib/site.ts`; button text in `src/i18n/dict/pages.ts` (`pages.chat.*`) |
| **Promo codes** | Guests enter a code (e.g. `WELCOME10`) when booking; percent or fixed discounts, optional minimum nights and expiry date | `promoCodes` in `src/data/promos.ts` |
| **Long-stay discounts** | Applied automatically: 10% off 7+ nights, 20% off 28+ nights (nightly total only, not the cleaning fee) | `longStayTiers` in `src/data/promos.ts` |
| **Availability & booking requests** | Calendars with booked dates, live price breakdown, booking request form | `bookedRanges` in `src/data/properties.ts`; pricing logic in `src/lib/pricing.ts` |
| **Contact page & FAQ** | Contact details (email, phone, WhatsApp, Messenger, social), inquiry form, FAQ | Contact details: `src/lib/site.ts`; FAQ text: `pages.faq.*` in `src/i18n/dict/pages.ts` |

Promo codes are currently checked in the browser only. Once bookings are saved on a server, the server must re-check
them.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, `cacheComponents` enabled) with React 19 and TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) — design tokens live in `src/app/globals.css`
- Fonts: Cormorant Garamond (headlines) and Manrope (body) via `next/font`
- `react-day-picker` + `date-fns` for the date picker and availability calendars
- No database yet — all data lives in TypeScript files (see [Roadmap](#roadmap--not-built-yet))

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

Other scripts:

| Command         | What it does                       |
| --------------- | ---------------------------------- |
| `npm run build` | Production build                   |
| `npm run start` | Serve the production build         |
| `npm run lint`  | Run ESLint                         |

## Project structure

```
src/
  app/                    Routes (App Router)
    page.tsx              Home page
    properties/           All homes, with search and filters
    properties/[slug]/    Individual home page (gallery, amenities, calendar, booking widget)
    book/[slug]/          Booking request page
    about/                About the hosts
    contact/              Contact details, inquiry form, FAQ
    not-found.tsx         404 page
    layout.tsx            Root layout (fonts, header, footer, metadata)
    globals.css           Tailwind + design tokens (colors, fonts)
  components/             UI components (layout/, property/, booking/, cards, forms)
  components/motion/      Scroll reveal, parallax and count-up effects
  data/properties.ts      ← The homes: names, prices, photos, booked dates, map coordinates
  data/extras.ts          ← Reviews, nearby attractions and Tagalog descriptions per home
  data/promos.ts          ← Promo codes and long-stay discount tiers
  i18n/dict/              ← All English / Tagalog UI text
  lib/                    Shared types, site settings (site.ts), pricing and formatting helpers
public/
  placeholders/<slug>/    Generated placeholder illustrations (1–6.svg)
  properties/<slug>/      ← Put real photos here
scripts/
  generate-placeholders.mjs   Regenerates the placeholder illustrations
```

## Editing homes

All homes are defined in **`src/data/properties.ts`** as a list of objects. The fields are documented in
`src/lib/types.ts`.

- **Edit a home:** change its `name`, `tagline`, `location`, `pricing` (weekday `nightly`, `weekend` rate for
  Fri & Sat, `cleaningFee`, `minNights`), `capacity`, `description`, `highlights`, `amenities`, `houseRules`,
  `checkIn` / `checkOut`, `rating` and `reviewCount`.
- **Add a home:** copy an existing object, give it a new unique `slug` (lowercase, dashes — it becomes the URL:
  `/properties/<slug>`), and edit the fields. Set `featured: true` to show it on the home page.
- **Remove a home:** delete its object from the list.

### Photos

1. Create a folder `public/properties/<slug>/` and add the photos (JPG or WebP, ideally ~2000 px wide, landscape).
   The first photo is used as the cover image.
2. Replace `images: placeholderImages("<slug>")` with your own list, for example:

   ```ts
   images: [
     { src: "/properties/casa-alon-siargao/exterior.jpg", alt: "Villa exterior with pool", room: "Exterior" },
     { src: "/properties/casa-alon-siargao/living.jpg", alt: "Living room facing the garden", room: "Living room" },
     // …
   ],
   ```

   Write a short, descriptive `alt` text for each photo (it is read by screen readers and search engines).

### Remove the placeholder flag

Each demo home has `placeholder: true`. Once a home has real details and photos, remove that line. If TypeScript
complains, also change `placeholder: true` to `placeholder?: boolean` in `src/lib/types.ts`. When all homes are real,
you can delete `public/placeholders/` and `scripts/generate-placeholders.mjs`.

### Booked dates

Blocked or already-booked dates go in `bookedRanges` as ISO dates. `end` is the **checkout day** (exclusive), so
a stay from 18 to 22 December (4 nights) is:

```ts
bookedRanges: [{ start: "2026-12-18", end: "2026-12-22" }],
```

These dates show as unavailable on the calendars and cannot be selected. Until calendar sync is built (see
Roadmap), update this list by hand whenever a booking is confirmed, then redeploy.

## Brand & contact

The brand name, tagline, email, phone, WhatsApp number (international format, digits only, e.g. `639171234567`) and
Messenger / Instagram / Facebook links are in **`src/lib/site.ts`** and are used across the header, footer, chat
button, contact page and booking flow. Colors and fonts are set in
`src/app/globals.css` (`@theme` block) and `src/app/layout.tsx`. Page titles and the site description are in the
`metadata` export of `src/app/layout.tsx`.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
3. Click **Import** next to the repository.
4. Vercel detects **Next.js** automatically — keep the default build settings.
5. **Environment variables:** none are needed for this frontend-only version.
6. Click **Deploy**. After a minute or two you get a live URL like `your-project.vercel.app`.
7. Every push to the main branch redeploys automatically; pull requests get preview URLs.

### Custom domain

1. In the Vercel project, open **Settings → Domains** and add your domain (e.g. `tahananstays.com`).
2. At your domain registrar, add the DNS records Vercel shows (usually an `A` record for the root domain and a
   `CNAME` for `www`), or point the domain's nameservers to Vercel.
3. Wait for DNS to propagate (minutes to a few hours). Vercel issues the HTTPS certificate automatically.

## Roadmap / not built yet

This version is **frontend only**: booking requests and contact messages are simulated in the browser and are not
stored or sent anywhere. Planned next steps:

- **Booking requests saved to a database + email notifications** — store requests (e.g. Postgres on Neon) and email
  the owner and guest (e.g. via Resend) when a request is submitted or confirmed. The contact form gets the same
  treatment.
- **Owner admin dashboard** — a password-protected page to review, approve or decline requests and block dates,
  replacing manual edits to `bookedRanges`.
- **Online payments (optional)** — accept GCash, Maya and cards through PayMongo for deposits.
- **Calendar sync** — import/export iCal feeds with Airbnb and Booking.com to prevent double bookings.
