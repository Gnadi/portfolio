---
title: Semmelpost
publishDate: 2026-11-15 00:00:00
order: 4
url: https://semmelpost.at
repo: https://github.com/Gnadi/0815baeckerei
blog: https://blog.gnadlinger.me/blog/semmelpost/
status: preview
tagline: Breakfast from the bakery, at your front door — a free order page for bakeries that deliver early in the morning.
summary: "Multi-tenant order platform for bakeries with early-morning home delivery: customers fill in a breakfast slip until the evening before. Orders are validated server-side, and security rules are tested against the Firebase emulator."
highlights:
  - Own subdomain per bakery; customers order without an account
  - Orders checked and counted in one Cloud Function transaction
  - Baking list, route and packing slips per delivery day
platform: Web app · Mobile-first PWA
description: A free order page for bakeries with home delivery — every bakery gets its own address, customers order without an account until the evening before, and pay at the door.
tags:
  - Side Project
  - Open Source
  - Free
  - Web App
stack:
  - group: Frontend
    items:
      - React 19
      - TypeScript
      - Vite
      - React Router
  - group: Backend
    items:
      - Firebase Auth
      - Cloud Functions
  - group: Data
    items:
      - Cloud Firestore
      - Firebase Storage
  - group: Tooling
    items:
      - i18next
      - Workbox PWA
      - Vitest
      - Vercel
screenshots:
  - src: /assets/projects/semmelpost/en/zettel.webp
    alt: A bakery's breakfast slip for Tuesday, with a note from the bakery and a timeline from ordering to delivery
    caption: The breakfast slip. It shows where the next delivery day stands — order, dough rests, bakery, delivery — and how long ordering stays open.
  - src: /assets/projects/semmelpost/en/sortiment.webp
    alt: Product list on the slip with prices, allergens, stock left per item and quantities filled in
    caption: The products, with allergens and what is left per item. "Same as last time" refills the last order from this browser — no account needed.
  - src: /assets/projects/semmelpost/en/handy.webp
    alt: The breakfast slip on a phone
    orientation: portrait
    caption: Most orders happen on a phone the evening before, so the slip is built for one.
  - src: /assets/projects/semmelpost/en/verwaltung.webp
    alt: Bakery admin overview with orders and bag capacity for the next delivery days and four-week figures
    caption: The bakery's overview — how full the next delivery days are, including orders still to come from subscriptions.
  - src: /assets/projects/semmelpost/en/backliste.webp
    alt: Baking list for one delivery day, totalling every item across all orders
    caption: Orders per delivery day as a list, a delivery route, packing slips — and the baking list, the number the bakery actually needs at 2 am.
  - src: /assets/projects/semmelpost/en/auswertung.webp
    alt: Insights with revenue, orders, items, average order value, households and regulars over four weeks
    caption: Insights over weeks and months, split into subscription and one-off orders.
  - src: /assets/projects/semmelpost/en/landing.webp
    alt: Semmelpost platform landing page where a bakery checks its future address
    caption: The platform page. A bakery picks its address, signs up and fills in its products, delivery days and area.
---

Plenty of small bakeries would deliver breakfast to the door, and some already do — with a
phone, a paper list and a WhatsApp group. The ordering is the part that does not scale: who
wants what, by when, to which address, and how many bread rolls does that make at 2 am?

Semmelpost is the order page I wanted to give them. Every bakery gets its own address, like
`kornblume.semmelpost.at`. Its customers fill in a breakfast slip by the cut-off the evening
before, and early the next morning the bag hangs on their door. Payment happens at the door,
in cash or by card if the bakery brings a terminal. For the bakery it is free: no monthly
fee, no commission.

## For customers

- **No account.** Fill in the slip, hand it in, done. The browser remembers the address and the last order, so "same as last time" is one tap.
- **A slip that tells the time.** A timeline shows where the delivery day stands — ordering, dough resting, baking, delivery — and how long ordering stays open.
- **Honest stock.** Remaining quantities per item and the free delivery slots for the day, so nobody orders what the bakery cannot bake.
- **Subscriptions without a login.** "Every Tuesday, until I cancel" — paused, changed or cancelled through a link in the confirmation e-mail.
- **German and English**, an installable app, and a reminder the evening before.

## For the bakery

- **Products** with prices, daily limits and allergens (A–R).
- **Delivery settings** — delivery days, cut-off, delivery windows, area by postcode, fees, closing days and public holidays.
- **Orders per delivery day** as a list, a route, a baking list and packing slips, printable and exportable as CSV — plus orders taken by phone or in the shop.
- **Subscriptions, insights and a team** with roles and invitations, a logo and accent colour for the slip, and a printable flyer with a QR code.

## How it is built

React 19 and TypeScript on Vite, with Firebase behind it. Bakeries are tenants on their own
subdomains; the address is resolved in the browser, with a `/b/<slug>` fallback for local
development and Vercel previews.

The rule I built the backend around: **the browser never decides anything that matters.**
Orders go through a Cloud Function that checks prices, daily limits, the cut-off and the
delivery area against the bakery's published page, and counts capacity inside the same
transaction. Firestore security rules decide every other read and write, and they are tested
against the emulator. The secret keys in order and subscription links are stored only as
SHA-256 hashes. E-mails — confirmations, changes, reminders — are written to Firestore by the
functions and sent by Firebase's Trigger Email extension.

The customer side stays light: the landing page is pre-rendered, the slip loads only
Firestore Lite, and the admin and its texts arrive only when a bakery signs in.

## Where it stands

Work in progress. The product is built end to end — sign-up, slip, subscriptions, admin,
e-mails — and runs end to end against the Firebase emulators and in a built-in demo bakery,
which is where these screenshots come from. What is left is the launch itself: the domain with its wildcard
subdomains, the production Firebase project, App Check, and the legal groundwork for
processing other people's customer data.
