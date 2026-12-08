# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router), TypeScript, Tailwind CSS. Static-friendly, no database. `npm run build` must succeed, and `npm run start` serves the site on a configurable port. Fixed by the Change Agent spec (§4.1 in the `change-agent` repo).

## Users

- **Visitors:** locals and day visitors to the village. They check opening hours, see what's baked today and what it costs, find the address and phone number, and read answers about orders and allergens. Mostly on a phone, often while on the way.
- **The Client:** the bakery's owner. They don't edit the site themselves; they ask the Change Agent for changes, such as new hours, a new price, a typo or a new FAQ entry.

## Product Purpose

The website of Bäckerei Sonnenberg, a fictional third-generation family bakery-café. Success for visitors: they find hours, menu, prices and contact details in seconds.

It also serves as the **demo client site for the Change Agent** (a school project). Its content must therefore be realistic and spread across pages and components, so an AI agent has to find text itself.

## Positioning

A village family bakery with a small café: baked on site every morning, recipes kept across three generations, and a place to sit for coffee and breakfast. It is not a chain and not a trendy concept store.

## Operating Context

- Content is written **inline** in pages and components (JSX text, string constants, small arrays of objects), as a freelance developer would, never in one central content file. Keep it that way: don't centralise content when changing the design.
- Prices and other content values are strings, so a content change stays a text change.
- Pages: `/` (home), `/about`, `/menu`, `/contact`, `/faq`, plus a shared header and footer.
- Photos go through `components/Photo.tsx`: a placeholder until the photo is added under `public/images/`.

## Capabilities and Constraints

- Static information site: no online ordering, accounts, payment or booking.
- All content is in **English**. Prices are in CHF.
- Every name, address, phone number and person is **clearly fictional**:
  - the address is "Dorfplatz 3, 6099 Sonnenberg (LU)", an invented village;
  - the street and phone number are invented, with no real business implied.
- Imagery is photography: bakery, products and people (redesign of 2026-12-08). Until the photos are chosen, each one is a placeholder that says what it shows.

## Brand Commitments

- Name: **Bäckerei Sonnenberg**, keeping the umlaut in the brand name.
- Family bakery-café, third generation. Warm, local, a little traditional.
- Swiss baked goods are named by their real names: Gipfeli, Zopf, Nusstorte, Birnbrot and so on, explained in English where needed.

## Evidence on Hand

None. There are no real photos, reviews, awards or press. Never fabricate testimonials, ratings, awards or "as seen in" claims. If photography is chosen, use free-license stock photos with credits kept in the repo.

## Product Principles

1. **Answers first.** Hours, address, phone and today's offer are reachable from every page within one glance or one tap.
2. **Real small-business site.** It should look like something a freelance developer actually built for a village bakery, not a template or a design showcase.
3. **Content stays where a developer would naturally put it.** It is inline, a little repetitive, and realistic, because finding it is the agent's job.
4. **Honest and fictional.** No invented social proof; every identifying detail is obviously made up.

## Accessibility & Inclusion

WCAG 2.1 AA contrast and keyboard access. Allergen information must be readable as text, not only as icons.
