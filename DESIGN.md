---
name: Bäckerei Sonnenberg
description: A warm, photo-led village bakery-café website in the Lora + Manrope brand. Sorrell brown, Karaka ink and one copper accent.
colors:
  flour: "#f9f6f1"
  sorrell-100: "#efe6da"
  sorrell-300: "#e0cbae"
  sorrell: "#c8a97e"
  sorrell-700: "#8c7656"
  karaka: "#1f160b"
  karaka-soft: "#5a4e40"
  copper: "#6b2a1a"
  copper-700: "#4b1d12"
  copper-100: "#ecdcd6"
typography:
  display:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "clamp(46px, 8.4vw, 92px)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.02em"
  page-title:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "clamp(48px, 8vw, 88px)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.02em"
  section-title:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "clamp(36px, 4.6vw, 56px)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  card-title:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "26px–28px"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "18px (text-lg)"
    fontWeight: 400
  small:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "14px–15px"
    fontWeight: 400
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    letterSpacing: "0.12em"
    textTransform: uppercase
radius:
  photo: "24px"
  card: "24px"
  feature-card: "28px"
  pill: "999px"
---

# Design System: Bäckerei Sonnenberg

## Overview

**North star: "Warm light on the counter."** A calm, photo-led site in the Lora + Manrope brand. Big photos of the bakery carry the mood; the facts a visitor came for (open now, until when, what's fresh, what it costs, the phone number) sit in clean cards and lists beside them. Layout is open and generous, with rounded photos and pill buttons.

**Key characteristics**
- **Flour ground, Sorrell bands.** Pages sit on light `flour`. Full-width `sorrell` bands mark a feature section (the family story, the milestones, the footer). One `karaka` card ("Visit us") is the only dark block on a page.
- **Lora for headings, Manrope for everything people read.** Headings are Lora semibold in sentence case. Navigation and labels are small Manrope caps (`eyebrow`).
- **One accent.** `copper` is for primary buttons, the "Open now" pill, key links and focus rings. It never fills a large area.
- **Photos, not illustrations.** Every image is a photo in a rounded box, through `components/Photo.tsx`.
- **Hairlines, not boxes.** Lists and price rows are separated by thin `karaka/10` rules. There are no dotted leaders or heavy borders.

## Colors

Every colour is a token in `app/globals.css` (`@theme`) and is used as a Tailwind class (`bg-sorrell`, `text-copper`, `border-karaka/10`). **Use only these tokens.** No hex values in components, no new colours.

| Token | Hex | Use |
|---|---|---|
| `flour` | #f9f6f1 | Page background, cards on photos (the "Today" card), text on dark |
| `sorrell-100` | #efe6da | Light cards on flour (contact cards), text on copper and karaka |
| `sorrell-300` | #e0cbae | Photo placeholder fill, light text on karaka |
| `sorrell` | #c8a97e | Feature bands and the footer; headings and labels on karaka |
| `sorrell-700` | #8c7656 | Rarely: rules on sorrell |
| `karaka` | #1f160b | All text on light grounds; the dark "Visit us" card |
| `karaka-soft` | #5a4e40 | Secondary text (notes, allergens, intros) **on flour and sorrell-100 only** |
| `copper` | #6b2a1a | Primary button, "Open now" pill, accent links |
| `copper-700` | #4b1d12 | Hover of copper buttons |
| `copper-100` | #ecdcd6 | Light accent tint for a highlighted note |

**Contrast rules (WCAG AA)**
- `karaka` on `flour`, `sorrell-100` or `sorrell`: AAA. Body text on a `sorrell` band is always `karaka`, **never** `karaka-soft`, which is only 3.6:1 there.
- `sorrell` or `sorrell-100` on `karaka`: AAA.
- `sorrell-100` on `copper` (button labels): AA.
- `copper` text on `flour`: AA. **Never** `copper` on `karaka`: it is 1.7:1.
- Text on a photo sits on the bottom gradient (`from-karaka/90`) in `flour` or `sorrell-100`.

## Typography

Self-hosted in `app/fonts/` and loaded in `app/layout.tsx` (`--font-lora`, `--font-manrope`). `h1`, `h2` and `h3` are Lora automatically (`globals.css`). Use `font-heading` to put Lora on any other element, such as a big number.

| Role | Classes |
|---|---|
| Home title | `text-[clamp(46px,8.4vw,92px)] leading-none font-semibold tracking-[-0.02em]` |
| Page title (h1) | `text-[clamp(48px,8vw,88px)] leading-none font-semibold tracking-[-0.02em]` |
| Section title (h2) | `text-[clamp(36px,4.6vw,56px)] leading-[1.05] font-semibold tracking-[-0.02em]` |
| Sub-section or card title (h2/h3) | `text-[26px]` to `text-[28px] leading-tight font-semibold` |
| Lead paragraph | `text-lg` |
| Body | default (17px) |
| Notes, allergens, captions | `text-[15px]` or `text-sm`, `text-karaka-soft` |
| Label / eyebrow | `eyebrow` (13px, semibold, uppercase, tracked) |
| Prices | `font-semibold tabular-nums` (Manrope only; Lora numbers stay proportional) |

Headings are sentence case. Never all caps except the `eyebrow` style.

## Layout

- **Width:** every section's content uses `shell` (max 1240px, centred, 16–32px side gutter). A full-width band is a `<section className="bg-sorrell">` with a `shell` div inside.
- **Section spacing:** `py-[clamp(56px,8vw,96px)]` for home and about sections; page tops use `py-[clamp(40px,7vw,72px)]`.
- **Grids:** responsive with `grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))]` for cards, or a two-column split (`min-[860px]:grid-cols-2`) of text beside a photo.
- **Breakpoints:** content stacks below about 860–900px. The header switches at 900px; the home hero card moves beside the title at 1000px.
- **Phones first:** check every new section at 390px wide. Titles use `clamp()`. Nothing may scroll sideways.

## Shapes and elevation

- Photos and cards: `rounded-[24px]`. The dark "Visit us" card: `rounded-[28px]`. Buttons and tags: pills (`rounded-full`).
- Flat by default. The "Today" card on the home photo is the only element with a shadow.
- Separators are hairlines: `border-t border-karaka/10` (lists) or `border-karaka/15` (page sections).

## Components

### Buttons (`globals.css` utilities)
- Primary: `btn btn-copper`. One per section at most.
- Secondary: `btn btn-outline` (takes the text colour; on photos add `text-flour`).
- Dark: `btn btn-dark`, for a button on a sorrell band.
- Text link with arrow: `arrow-link` (adds "→"), often with `text-copper`.

### Photo (`components/Photo.tsx`)
`<Photo alt="What the photo shows" src="/images/file.jpg" className="aspect-[4/3] rounded-[24px]" />`
- `alt` is required and says what the photo shows, in a few words.
- Without `src` it renders a placeholder that shows the `alt` text. With `src` it renders a `next/image` that fills the box (`object-cover`).
- The `className` sets the box: an aspect ratio (`aspect-[4/3]`, `aspect-[3/2]`, `aspect-[4/5]`) and `rounded-[24px]`.
- Photos live under `public/images/`, named in lowercase with hyphens (`shop-front.jpg`).

### Price row
A name and a price on one line (`flex justify-between`, both `font-semibold`, price `tabular-nums`), an optional note below in `text-[15px] text-karaka-soft`, separated by `border-t border-karaka/10 py-3`. Prices are **strings** in CHF without a currency sign ("4.80").

### Cards
- On flour: `rounded-[24px] bg-sorrell-100 p-[clamp(22px,4vw,32px)]`.
- Dark feature card: `rounded-[28px] bg-karaka text-sorrell-100`, headings in `text-sorrell`.
- Status pill: `eyebrow rounded-full bg-copper px-3 py-1.5 text-sorrell-100`.

### Navigation
Header (`components/Header.tsx`): links left, name centred, the copper call button right. On phones the name and button share the top row and the links scroll in a row below. Links are `eyebrow`; the current page is underlined in copper. Add a page to the navigation in `components/NavLinks.tsx` (`LINKS`) and to the footer.

## Adding a section or page

1. Copy the nearest existing section: its `shell`, spacing, title style and grid.
2. Use only the tokens, utilities and components above. A new section on the home page alternates grounds: flour, then a sorrell band, then flour.
3. A new page has an `h1` page title, a `text-lg` intro under 60ch, then sections. Give it `metadata` with a title and description.
4. Content stays inline in the page (JSX text, small arrays of objects), as on the existing pages.
5. Check it at 390px and 1440px.

## Do's and don'ts

**Do**
- Lead with the facts: hours, prices and the phone number are always one glance away.
- Use photos of the real things, through `Photo`, with a clear `alt`.
- Keep generous space and one accent per view.

**Don't**
- Add colours, fonts, shadows or gradients that aren't listed here.
- Use `copper` for large areas or as text on `karaka`.
- Use `karaka-soft` text on a `sorrell` band.
- Stretch or all-caps a heading; use pale text that is hard to read.
- Change `app/globals.css`, `app/layout.tsx` or this file for a single change. Those are redesigns.
