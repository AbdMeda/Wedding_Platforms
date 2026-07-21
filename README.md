<div align="center">

# 🕊️ Maison Éternel

### *Where premier venues, curated vendors, and seamless planning converge.*

An ultra-premium, agency-grade frontend prototype for a luxury wedding & events platform across the Middle East — built to look and feel like a $50,000 digital product commissioned by a five-star hospitality group.

[![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-v11-0055FF?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=flat-square&logo=greensock&logoColor=white)](https://gsap.com/)
[![License](https://img.shields.io/badge/License-Demo%20%2F%20Portfolio-8B847C?style=flat-square)]()

</div>

---

## ✨ About the Project

**Maison Éternel** *("Eternal House")* is a fictional luxury wedding & celebrations brand, imagined as the flagship digital presence of a hospitality group operating across the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain.

This repository is a **complete, production-quality frontend build** of that platform — every pixel, animation, and word of copy considered deliberately. It's a showcase of what a senior design + engineering studio would deliver: a fully custom design system, choreographed motion design, a real filtering/booking UX, and a full internal operations dashboard — all running on **mock data**, with zero backend, so it can be explored end-to-end with nothing but `npm install`.

> 💡 **Note:** This is a frontend-only prototype. There is no database or API — all content lives in typed mock data files under [`/data`](./data), architected so a real backend can be wired in later without restructuring the app.

---

## 🏛️ The Public Experience

| Page | Highlights |
|---|---|
| **Home** `/` | A cinematic, 10-phase GSAP hero timeline with ambient gold particles and parallax, featured venues & vendors, animated statistics, a pinned horizontal-scroll testimonials rail, and a clip-path gallery reveal. |
| **Venues** `/venues` | Full filter sidebar (dual-thumb price range, capacity, style, location, amenities, rating, availability), active filter pills, sorting, load-more pagination, and a considered empty state. |
| **Venue Detail** `/venues/[slug]` | Gallery + lightbox, categorized amenities, capacity breakdown, tiered pricing, guest reviews, map placeholder, FAQ accordion, sticky booking panel, and a 4-step animated booking drawer. |
| **Vendors** `/vendors` | Category tabs across 12 disciplines (photography, catering, décor, music, and more), portfolio grids, and vendor profiles with engagement tiers and reviews. |
| **Packages** `/packages` | Five curated tiers — from *The Intimate Celebration* to the fully bespoke *Maison Curated Experience* — with a side-by-side comparison matrix. |
| **Planning Atelier** `/planning` | Seven interactive concierge tools: live budget allocator (SVG donut), guest list manager, event timeline builder, milestone checklist (with confetti 🎉), countdown timer, RSVP dashboard, and seating preview. |
| **Gallery** `/gallery` | Masonry inspiration grid with save-to-board, lightbox navigation, and curated color palettes that filter the collection. |
| **About & Contact** | An editorial brand story, and a fully validated consultation form (React Hook Form + Zod) with an animated success state. |

---

## 📊 The Admin Dashboard

Beyond the public site, **Maison Éternel ships with a complete internal operations dashboard** at [`/admin`](./app/admin) — the console the (fictional) concierge team would actually use to run the business:

- **Overview** — live KPI cards with trend sparklines, a revenue line chart, and a booking-status donut, all rendered with hand-built SVG (no charting library dependency).
- **Bookings** — a searchable, sortable, paginated table with **approve / reject workflows**, simulated network latency, toast notifications, and a confirmation dialog before declining a request.
- **Venues & Vendors** — full directory tables, including an *"Add Venue"* modal flow.
- **Leads** — a pipeline view for advancing enquiries from *New → Contacted → Qualified → Converted*.
- **Calendar** — a real month-grid calendar (via `date-fns`) plotting every booked celebration.
- **Analytics** — deeper revenue, region, and lead-source breakdowns.
- **Reviews** — a moderation queue to publish or flag guest reviews.
- **Settings** — organization details, notification preferences, and booking policy defaults.

The dashboard has its own dark, collapsible sidebar shell, a dedicated topbar with a live notification panel, and is fully responsive — tables gracefully become cards on mobile.

---

## 🎨 Design System — *"Maison Éternel"*

Every visual decision flows from a single custom design system defined in [`tailwind.config.ts`](./tailwind.config.ts) and [`app/globals.css`](./app/globals.css):

- **Palette** — a warm *Champagne System*: ivory, champagne, blush and sage, tuned for candlelight-and-marble luxury rather than generic SaaS neutrals.
- **Typography** — a five-typeface editorial stack loaded via `next/font`: **Cormorant Garamond** (display), **DM Sans** (body/UI), **Playfair Display** (accent/quotes), **JetBrains Mono** (data), and **Great Vibes** (rare script flourishes).
- **Motion language — "Velvet Reveal"** — slow, confident, deliberate. Shared Framer Motion variants live in [`lib/animations.ts`](./lib/animations.ts); bespoke GSAP + ScrollTrigger scenes drive the hero timeline, parallax, and scroll-triggered reveals.
- **Glassmorphism, warm shadows, and gold gradients** — layered utility classes for cards, modals, and the navbar.
- **Smooth scroll** — [Lenis](https://github.com/darkroomengineering/lenis), synced to the GSAP ticker, active on the public site only (the admin console scrolls natively).

---

## 🧱 Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript — strict mode, no `any` |
| Styling | Tailwind CSS v3, fully custom design tokens |
| Motion | Framer Motion v11, GSAP v3 + ScrollTrigger |
| Scrolling | Lenis |
| Forms | React Hook Form + Zod |
| Icons | Lucide React |
| Dates | date-fns |
| Utilities | clsx + tailwind-merge |
| Data | Fully typed mock data — zero backend, zero database |

---

## 📁 Project Structure

```
maison-eternel/
├── app/
│   ├── (site)/          # Public site — home, venues, vendors, packages, planning, gallery, about, contact
│   └── admin/            # Internal dashboard — overview, bookings, venues, vendors, leads, calendar, analytics, reviews, settings
├── components/
│   ├── home/ venues/ vendors/ packages/ planning/ gallery/ contact/ admin/
│   ├── layout/            # Navbar, footer, page transitions
│   └── ui/                # Shared design-system primitives (buttons, modals, cards, toasts…)
├── data/                  # Typed mock data — venues, vendors, packages, bookings, gallery, admin metrics…
├── types/                 # Shared TypeScript interfaces
├── hooks/                 # Reusable client hooks (filters, counters, media queries…)
├── lib/                   # Design tokens, animation variants, GSAP/Lenis setup, utilities
└── tailwind.config.ts     # The full "Maison Éternel" design system
```

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run the dev server
npm run dev        # → http://localhost:3000

# Production build
npm run build

# Type-check
npm run typecheck
```

No environment variables, database, or API keys required — the project runs entirely on local mock data.

---

## 🗺️ Roadmap Ideas

- [ ] Connect a real backend / CMS behind the existing `data/` interfaces
- [ ] Wire the consultation & booking forms to an actual notification service
- [ ] Add authentication to gate `/admin`
- [ ] Internationalization (Arabic RTL layout)

---

<div align="center">

*Built as a demonstration of agency-level frontend craft — design system, motion design, and product thinking, in one repository.*

</div>
