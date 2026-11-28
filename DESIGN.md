---
name: Bäckerei Sonnenberg
description: A village family bakery-café website built as the bakery's kraft paper bag, with the day's facts stamped on it.
colors:
  kraft: "#c9a06b"
  kraft-deep: "#b48a55"
  seam: "#8a6a42"
  ink: "#2b1d14"
  ink-soft: "#5c4532"
  stamp: "#8f2b1f"
  paper: "#f6efe3"
  leader: "#9c8669"
  cream: "#e9dcc7"
  cream-soft: "#cdbba0"
  illo-orange: "#ff5a1f"
  illo-forest: "#154d42"
  illo-mustard: "#e0a030"
  illo-mustard-light: "#f4c95d"
  illo-cobalt: "#2a3fc7"
  illo-cream: "#f6ecd6"
  illo-shadow: "#141414"
  illo-sky: "#bfe2f2"
  bake-golden: "#e3962b"
  bake-crust: "#c9741c"
typography:
  display:
    fontFamily: "Zilla Slab, Rockwell, serif"
    fontSize: "clamp(40px, 10.5vw, 96px)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.02em"
  display-page:
    fontFamily: "Zilla Slab, Rockwell, serif"
    fontSize: "clamp(44px, 8vw, 80px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Zilla Slab, Rockwell, serif"
    fontSize: "clamp(36px, 4vw, 56px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
  numeral:
    fontFamily: "Zilla Slab, Rockwell, serif"
    fontSize: "clamp(40px, 11vw, 58px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "\"tnum\""
  title:
    fontFamily: "Zilla Slab, Rockwell, serif"
    fontSize: "28px"
    fontWeight: 700
  stamp:
    fontFamily: "Zilla Slab, Rockwell, serif"
    fontSize: "26px"
    fontWeight: 700
    letterSpacing: "0.06em"
  tag:
    fontFamily: "Zilla Slab, Rockwell, serif"
    fontSize: "16px"
    fontWeight: 600
  lede:
    fontFamily: "Karla, system-ui, sans-serif"
    fontSize: "clamp(18px, 2.4vw, 21px)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Karla, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Karla, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.55
  small:
    fontFamily: "Karla, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  paper: "4px"
  stamp: "6px"
  tile: "14px"
  card: "18px"
  window: "22px"
spacing:
  gutter: "clamp(16px, 4vw, 32px)"
  section: "clamp(48px, 8vw, 72px)"
  panel: "clamp(20px, 4vw, 32px)"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  xxl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.stamp}"
    padding: "14px 18px"
  button-primary-hover:
    backgroundColor: "{colors.stamp}"
    textColor: "{colors.paper}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.stamp}"
    padding: "12px 16px"
  button-outline-hover:
    textColor: "{colors.stamp}"
  phone-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.stamp}"
    padding: "8px 14px"
  stamp-open:
    backgroundColor: "transparent"
    textColor: "{colors.stamp}"
    typography: "{typography.stamp}"
    rounded: "{rounded.stamp}"
    padding: "4px 12px"
  stamp-closed:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.stamp}"
    rounded: "{rounded.stamp}"
    padding: "4px 12px"
  receipt:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.paper}"
    padding: "clamp(20px, 5vw, 32px)"
  paper-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.paper}"
    padding: "{spacing.panel}"
  stamped-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "clamp(20px, 5vw, 40px)"
  window-frame:
    backgroundColor: "{colors.kraft-deep}"
    rounded: "{rounded.window}"
    padding: "10px"
  illustration-tile:
    rounded: "{rounded.tile}"
    height: "240px"
  caption-tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.stamp}"
    padding: "6px 12px"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "10px 0"
  nav-link-current:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
---

# Design System: Bäckerei Sonnenberg

## Overview

**Creative North Star: "The Baker's Paper Bag"**

The whole site is the kraft bag a loaf goes home in. Brown kraft is the ground of every page. The facts a visitor came for (open now, until when, what's fresh, what it costs, the phone number) are stamped onto it in dark brown ink, as a baker marks a bag. Sheets of white bag paper are laid onto the kraft only where something has to be read like a receipt or a price list. One stamp red marks whatever is live right now, and nothing else.

Density is calm and factual: big slab-serif caps for names, headings and numbers, plain Karla for everything you read in sentences, dotted leaders running from each item to its price. Decoration comes from rubber-stamp marks (a round seal, boxed and slightly rotated labels, ruled headings, dashed seams) and from flat, bright illustrations seen through framed windows cut into the bag. The confirmed anti-reference is the bakery-site default: a full-bleed bread photo under a serif headline on cream, with the opening hours hidden in the footer. Here the hours sit in the first viewport.

**Key Characteristics:**
- Kraft ground (`kraft`) on every page; white bag paper (`paper`) only for receipts, price lists and reading panels.
- Brown stamp ink (`ink`) for all text on kraft; one stamp red (`stamp`) for the single live state, on paper only.
- Zilla Slab uppercase stamp caps for names, headings and numerals; Karla for running text, buttons and navigation.
- Rubber-stamp marks: round seal, boxed rotated stamps and tags, 3px ink rules under headings, dotted price leaders, dashed seams.
- Flat illustrations without outlines, each on its own plain colour field inside an ink-bordered frame.
- Flat by default; the home page receipt is the one sheet that lifts off the bag.

## Colors

An earthy kraft-and-ink palette with one red, plus a separate box of bright, flat illustration paints that stays inside the illustration frames.

### Primary
- **Stamp Ink Brown** (`ink`): all text and every stamped mark on kraft and paper, heading rules, frame borders, the primary button fill and the footer ground. 6.8:1 on kraft, 14.3:1 on paper.

### Secondary
- **Stamp Red** (`stamp`): the single live state. The "Open now" stamp on the receipt and today's row in the opening-hours table. Also the hover fill of the primary button and the hover edge of outlined buttons, the focus ring and text selection. 7.3:1 on paper, only 3.4:1 on kraft.

### Neutral
- **Kraft Brown** (`kraft`): the page ground under everything except paper sheets and the footer.
- **Deep Kraft** (`kraft-deep`): the inner mat of the hero window frame, a fold darker than the bag.
- **Seam Brown** (`seam`): the dashed seam under the header. Decorative only; never text (2.1:1 on kraft).
- **Bag Paper** (`paper`): receipt, price-list panels, the counter band, the visit card and caption tags. The only surface where small secondary text and red may appear.
- **Faded Ink** (`ink-soft`): secondary text on paper (day name, other opening days, notes, allergens, "Prices in CHF"). 7.8:1 on paper, 3.7:1 on kraft, so it stays on paper.
- **Leader Grey-Brown** (`leader`): the dotted price leaders. Decorative, never text.
- **Flour Cream** (`cream`): text on the ink footer (12.1:1).
- **Dusty Cream** (`cream-soft`): the footer's small print (8.7:1 on ink).

### Illustration paints
These live only inside illustration SVGs and their colour fields, never in UI chrome. The user chose this palette from a reference.
- **Oven Orange** (`illo-orange`): the warm accent shape in a scene (the flower pot).
- **Forest Green** (`illo-forest`): leaves and plants.
- **Mustard** (`illo-mustard`) and **Light Mustard** (`illo-mustard-light`): counters and table tops; light mustard is also a colour field behind the Zopf tile.
- **Cobalt** (`illo-cobalt`): plates and the colour field behind the Nusstorte tile.
- **Scene Cream** (`illo-cream`): boards, plates, lamp shades, and the thin squiggle highlights.
- **Shadow Black** (`illo-shadow`): hard shadow wedges under objects, plus the few drawn lines (lamp cord, plant stems).
- **Window Sky** (`illo-sky`): the plain field behind the hero counter scene.
- **Golden Bake** (`bake-golden`) and **Crust Brown** (`bake-crust`): alternating lobes and faces of baked goods, so a Zopf reads as braided without any outline. Wooden boards and walnuts use one-off darker browns within the same family.

### Named Rules
**The One Red Stamp Rule.** Stamp red marks the single live state on a screen: "Open now" and today's row in the hours. When the bakery is closed the stamp turns ink. Red never decorates.

**The Paper-Only Red Rule.** Red text and faded-ink text go on paper only. On kraft, text is ink, always (red is 3.4:1 and faded ink 3.7:1 on kraft). The current navigation item sits on kraft, so it is marked by weight and underline, not by red.

**The Separate Paint Box Rule.** Illustration paints never leave the illustration frames; the interface uses only the kraft, ink, paper and stamp tokens.

## Typography

**Display Font:** Zilla Slab 600/700, self-hosted (with Rockwell, serif)
**Body Font:** Karla 400–700, self-hosted (with system-ui, sans-serif)

**Character:** Zilla Slab is the rubber stamp: heavy slab caps, set tight at size, for anything a baker would stamp on a bag. Karla is the plain handwriting-free voice that explains, at a comfortable 17px.

### Hierarchy
- **Display** (700, clamp(40px, 10.5vw, 96px), 0.92, uppercase): the bakery name on the home page, set on two lines.
- **Display, page** (700, clamp(44px, 8vw, 80px), 0.95, uppercase): the single h1 of each inner page ("Menu", "About us", "Questions", "Sold out").
- **Headline** (700, clamp(36px, 4vw, 56px), 1, uppercase): section headings on the home page ("From the counter", "Three generations at the same oven"); About uses the same treatment one step smaller.
- **Numeral** (700, clamp(40px, 11vw, 58px), 1, tabular): today's opening hours on the receipt. Large numerals also appear for years on the About timeline (36px) and the phone number on Contact (clamp(32px, 7vw, 44px)).
- **Title** (700, 28px, uppercase): headings of paper panels, always with a 3px ink rule beneath. Smaller stamp titles run 20–24px ("Bread", "Find us", "Fresh today" at 22px with 0.04em tracking).
- **Stamp** (700, 26px, 0.06em, uppercase): the boxed "Open now" / "Closed" stamp only.
- **Tag** (600, 16px): caption tags pinned to illustration frames.
- **Lede** (400, clamp(18px, 2.4vw, 21px), 1.45, max 34ch): the line under the home display; inner pages use 18px at max 60ch.
- **Body** (400, 17px, 1.55, max 62–65ch): running text, navigation (at 500).
- **Label** (700, 17px): button text, item names and prices, inline action links.
- **Small** (400, 15px; 14px for allergens and "Prices in CHF"): notes, addresses, secondary lines, in faded ink on paper.

### Named Rules
**The Stamp Caps Rule.** Names, headings and numbers are Zilla Slab bold uppercase with -0.02em tracking at display sizes. Sentences, buttons and navigation are Karla. FAQ questions are the one slab exception set in sentence case, because they are read as sentences.

**The Tabular Figures Rule.** Every price, opening time, year and phone number is set with tabular figures so columns of numbers align like a till receipt.

## Layout

A single centred column of up to 1240px (920px for the FAQ and 404 pages), with a fluid side gutter of clamp(16px, 4vw, 32px). Sections alternate between bare kraft and full-width paper bands (the home counter band, the About timeline) and are padded clamp(48px, 8vw, 72px) top and bottom, up to 80px for the lighter kraft sections.

The home first viewport is a 7/5 grid at 821px and up: name, lede and illustration window on the left, the receipt on the right spanning both rows. Below 821px it stacks as name, receipt, window, so hours and today's offer come before the picture. Everything else uses wrapping flex rows with flex-basis minimums (260–440px) and auto-fit grids with minimum column widths (240–340px), so columns fall to one without explicit breakpoints.

The header is one row at 821px and up (seal and name, navigation, phone chip). Below that the navigation drops to its own full-width row; below 480px the phone chip shrinks to a phone glyph and "Call". Gaps step through 8, 12, 16, 24, 40 and 64px.

## Elevation & Depth

The bag is flat. Depth comes from layering: paper laid on kraft, a darker kraft mat inside the window frame, and ink borders around anything stamped or framed. One sheet lifts: the home receipt carries a soft, low shadow as if it were tucked into the bag.

### Shadow Vocabulary
- **Tucked receipt** (`box-shadow: 0 18px 40px -18px rgba(43,29,20,0.55)`): the home page receipt only.

### Named Rules
**The One Receipt Rule.** Only the receipt casts a shadow. Paper panels elsewhere lie flat on the kraft, and illustrations get their depth from black shadow wedges inside the picture, not from CSS shadows.

## Shapes

Two families of corners. Borderless paper is cut sheet: barely rounded (4px). Anything pressed with an ink border is a stamp or a frame: stamps, buttons and tags at 6px, illustration tiles at 14px, the visit card at 18px, the hero window at 22px with a 14px inner opening. Small stamped elements tilt off-axis: the "Open now" stamp at -4°, caption tags at -2°.

Lines come in two pressures. A heavy press of 3px ink for frames, stamps and the rule under every panel and section heading; a light press of 2px for buttons, tags, the dotted price leaders and the dashed seams (header seam, receipt divider). The round seal is drawn at the same stroke ratio and is the only circle in the interface.

### Named Rules
**The Cut and Stamped Rule.** A paper sheet without a border stays at 4px corners; once a shape has an ink border it is a stamp or a frame and takes a rounder corner from the scale.

## Components

### Buttons
Solid and stamped, never glossy.
- **Shape:** gently rounded (6px), full-width on narrow screens through flex-basis.
- **Primary:** ink fill, paper text, Karla bold, 14px 18px padding. Used for the main action on paper ("See the whole menu").
- **Hover / Focus:** primary turns stamp red; the global focus ring is a 3px stamp-red outline offset 3px with 4px corners. State changes are instant; the build has no transitions or motion.
- **Outline:** transparent with a 2px ink border, 12px 16px padding; on hover the border and text turn stamp red ("Call to order").
- **Phone chip:** in the header, a 2px ink-bordered chip with the number in Zilla Slab bold tabular figures (15px, 18px at desktop).

### Stamps
- **Open now:** 3px stamp-red border and red Zilla caps (26px, 0.06em), 6px corners, rotated -4°, on the receipt.
- **Closed:** identical in ink.

### Cards / Containers
- **Receipt:** paper, 4px corners, the tucked-receipt shadow, padding clamp(20px, 5vw, 32px); sections separated by a 2px dashed divider.
- **Paper panel:** paper, 4px corners, no border, no shadow, padding clamp(20px, 4vw, 32px). Menu categories, contact blocks and FAQ entries.
- **Stamped card:** paper with a 3px ink border and 18px corners (the home "Visit us" block).
- **Heading rule:** panel titles sit on a 3px ink rule; timeline entries hang from a 3px ink rule above.

### Navigation
- **Style:** Karla 500 on kraft, 10px vertical padding for the tap target, separated from the page by a 2px dashed seam.
- **Hover:** underline. **Current:** Karla bold with a 2px underline, in ink (the nav is on kraft, so no red).
- **Mobile:** wraps to its own row under the logo and phone chip.
- **Footer:** ink ground, cream text, seal and name, hours, contact and a link column; links stay cream on hover.

### Price Row (signature)
Item name, a 2px dotted leader in `leader` filling the space, then the price in bold tabular figures, aligned on the baseline. Notes and allergens sit beneath in small faded ink. Prices are always CHF without a currency symbol on the row; the panel says "Prices in CHF" once.

### The Seal (signature)
A round stamp: outer ring, a small sun, and the Sonnenberg peak as a solid filled shape, in currentColor. 40–48px in the header, 64px in the footer.

### Illustrations (signature)
- **Style:** flat filled shapes with no outlines. Form is built from overlapping fills (alternating golden and crust lobes for a braid) rather than strokes.
- **Shadows:** hard black wedges and slivers under objects, never gradients or blur.
- **Highlights:** thin cream squiggles (3px, round caps) drawn on top of a filled shape: on bread lobes, on the counter, on the pot. Never floating in empty background.
- **Field:** each scene sits on one plain colour field (sky for the counter scene, light mustard behind the Zopf, cobalt behind the Nusstorte).
- **Frame:** illustration tiles have a 3px ink border and 14px corners at 240px tall; the hero sits in the window frame (3px ink border, 22px corners, 10px deep-kraft mat) with a rotated paper caption tag pinned over its bottom edge.
- **Accessibility:** each SVG has `role="img"` and a plain-English label naming the baked goods.

## Do's and Don'ts

### Do:
- **Do** keep kraft (`kraft`) as the ground of every page and lay paper (`paper`) only where a receipt, price list or reading panel needs it.
- **Do** use stamp red only for the live state ("Open now", today's hours row) and for hover and focus feedback; red text only on paper. The 3px red focus ring is non-text (3.4:1 on kraft clears 3:1) and may appear on any ground.
- **Do** set every name, heading and number in Zilla Slab bold uppercase, and every sentence, button and nav item in Karla.
- **Do** give every price, time, year and phone number tabular figures, and run prices off a 2px dotted leader.
- **Do** put a 3px ink rule under each panel heading and frame every illustration in a 3px ink border.
- **Do** build illustrations from flat fills on a single plain colour field, with black shadow wedges and cream squiggles drawn on top of fills.

### Don't:
- **Don't** set red or faded-ink text on kraft; on kraft, text is ink.
- **Don't** add a second red element that isn't the live state, and don't keep red on the stamp when the bakery is closed.
- **Don't** use illustration paints (orange, forest, cobalt, mustard, sky) in UI chrome.
- **Don't** outline illustration shapes or float squiggles in empty background.
- **Don't** add shadows beyond the receipt; paper panels lie flat.
- **Don't** fall back to the category default: a full-bleed bread photo under a serif headline on cream, with the hours hidden in the footer.
