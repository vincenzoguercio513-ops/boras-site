---
name: Boras
description: The category-standard grill-brasserie site, built with chain-level care, for a family brasserie in the Hyper U gallery of Brie-Comte-Robert.
colors:
  grill-red: "#b3261e"
  grill-red-deep: "#8f1c16"
  anthracite: "#1f1c1a"
  anthracite-raised: "#2d2926"
  white: "#ffffff"
  warm-paper: "#f6f3ee"
  hairline: "#e6e0d7"
  mustard: "#f2b134"
  ink: "#1f1c1a"
  muted-ink: "#5d554e"
  on-dark-muted: "#cfc7bd"
  on-red-muted: "#fbe3df"
  open-green: "#4cc17a"
  closed-red: "#e2564b"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.9rem, 12vw, 5.6rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.4rem, 8vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "0.01em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "0.01em"
  title-sm:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.02em"
  price:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
  price-display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "3.2rem"
    fontWeight: 700
    lineHeight: 1
  wordmark:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "0.02em"
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.04em"
  body-lead:
    fontFamily: "Barlow, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Barlow, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-strong:
    fontFamily: "Barlow, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.6
  body-sm:
    fontFamily: "Barlow, Arial, sans-serif"
    fontSize: "0.9688rem"
    fontWeight: 400
    lineHeight: 1.45
  legal:
    fontFamily: "Barlow, Arial, sans-serif"
    fontSize: "0.8438rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  md: "8px"
  pill: "999px"
spacing:
  gutter: "16px"
  gap-xs: "8px"
  gap-sm: "12px"
  gap-md: "16px"
  gap-lg: "24px"
  gap-xl: "28px"
  section: "64px"
  section-lg: "88px"
  container: "1180px"
components:
  button-primary:
    backgroundColor: "{colors.grill-red}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "12px 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.grill-red-deep}"
    textColor: "{colors.white}"
  button-white:
    backgroundColor: "{colors.white}"
    textColor: "{colors.anthracite}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "12px 22px"
    height: "48px"
  button-outline-dark:
    backgroundColor: "transparent"
    textColor: "{colors.anthracite}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "12px 22px"
    height: "48px"
  button-outline-dark-hover:
    backgroundColor: "{colors.anthracite}"
    textColor: "{colors.white}"
  button-lg:
    padding: "14px 28px"
    height: "54px"
  button-sm:
    padding: "10px 16px"
    height: "44px"
  menu-tab:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 18px"
    height: "44px"
  menu-tab-selected:
    backgroundColor: "{colors.anthracite}"
    textColor: "{colors.white}"
  status-chip:
    backgroundColor: "rgba(255,255,255,0.12)"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  formula-card:
    backgroundColor: "{colors.anthracite}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "18px 22px"
  perks-band:
    backgroundColor: "{colors.grill-red}"
    textColor: "{colors.white}"
    padding: "18px 0"
  info-block:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "24px 22px"
  info-block-call:
    backgroundColor: "{colors.anthracite}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "24px 22px"
  topbar:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    height: "64px"
  footer:
    backgroundColor: "{colors.anthracite}"
    textColor: "{colors.on-dark-muted}"
    padding: "48px 0 96px"
  call-bar:
    backgroundColor: "{colors.white}"
    padding: "10px 12px"
---

# Design System: Boras

## Overview

**Creative North Star: "The Well-Run Grill House"**

Boras looks like the restaurant site a visitor already knows how to use: a white sticky bar with a red wordmark and a red phone button, a dark full-bleed photo hero with one plain promise and two big actions, a red band of three reasons to come, then the menu with prices. The direction is the category standard on purpose (the user's standing canon preference), executed at the craft level of a polished grill-chain site. Familiarity is the feature; trust comes from clarity, big targets and real prices, not from novelty.

The world is commercial and warm at once. Grill red carries every action and every price; warm anthracite holds the heavy moments (hero, formula card, call block, footer); white and a warm paper tone alternate down the page so sections read as clean counters. Mustard is a highlight, never a surface. Headings are condensed, bold and uppercase, like a printed menu board; body copy is a plain, open sans that reads easily on a phone at lunchtime.

Density is moderate and phone-first: one column, 44px minimum targets, a fixed call bar that appears once the hero's buttons scroll away. Nothing moves for show. Photo slots are part of the system: every image has a drawn placeholder ground, so the page is complete before the owners supply photos.

Confirmed rejections (from the user, durable): the dark black-and-gold page, the white tile with pink blocks, the painted green shopfront.

**Key Characteristics:**
- Category-standard layout, recognisable at a glance: sticky bar, photo hero, perks band, tabbed menu, gallery, practical info, map, footer.
- Grill red for actions and prices, anthracite for weight, white and warm paper alternating, mustard for highlights only.
- Barlow Condensed 700 uppercase for every heading and button label; Barlow for reading.
- Flat surfaces, hairline borders, 8px corners, pill tabs and chips.
- A short red bar under each section title.
- Phone-first: one-thumb actions, a bottom call bar under 1040px.

## Colors

A warm commercial palette: one decisive red, one warm near-black, two light grounds, and a mustard accent that only appears against dark or red.

### Primary
- **Grill Red** (`grill-red`): every primary action (Voir la carte, Appeler, Itinéraire, the phone button), menu prices, today's row in the hours table, links inside light info blocks, icons in light info blocks, the 56px bar under section titles, the focus ring on light grounds, the browser theme color. Also the full-width perks band.
- **Deep Grill Red** (`grill-red-deep`): hover state of red buttons only.

### Secondary
- **Mustard** (`mustard`): highlights on dark or red grounds only: the "Formule du midi" label and its 19 € price, perk icons in the red band, the focus ring on dark and red grounds, the revoke link in the footer, placeholder line drawings and their "Photo à venir" tags, the text selection color.

### Neutral
- **Warm Anthracite** (`anthracite`, same value as `ink`): hero ground, formula card, call-to-reserve block, footer, selected menu tab, the dark outline button's stroke and hover fill; also the main text color.
- **Raised Anthracite** (`anthracite-raised`): photo-slot ground in the gallery, a step lighter than anthracite.
- **White** (`white`): top bar, default page ground, info blocks, map card, call bar, unselected tabs, the white hero button.
- **Warm Paper** (`warm-paper`): alternating section ground (Nos plats, Accès).
- **Hairline** (`hairline`): 1px borders and row dividers (top bar, menu rows, hours, facts, info blocks, map card, tab outlines, call bar).
- **Muted Ink** (`muted-ink`): secondary text on light grounds: section intros, dish descriptions, "en salle" placeholder prices, fact values, the wordmark subline.
- **On-Dark Muted** (`on-dark-muted`): secondary text on anthracite (formula line, call block line, footer body).
- **On-Red Muted** (`on-red-muted`): secondary text in the red perks band.

### Status
- **Open Green** (`open-green`) and **Closed Red** (`closed-red`): only the 10px dot in the hero's open/closed chip. Never used for text or surfaces.

### Named Rules
**The Red Means Act Rule.** Grill red marks what you can tap or what it costs. It is never used for decoration, body text or large tinted surfaces, with the single exception of the perks band.

**The Mustard On Dark Rule.** Mustard appears only on anthracite or red grounds. It is never text on white or warm paper.

**The Alternating Counter Rule.** Content sections alternate white and warm paper. Anthracite is reserved for the hero, the formula card, the reserve-by-phone block and the footer; it is not a section ground.

## Typography

**Display Font:** Barlow Condensed 400/700, self-hosted woff2 (with Arial Narrow, sans-serif)
**Body Font:** Barlow 400/700, self-hosted woff2 (with Arial, sans-serif)

**Character:** A menu-board pairing: the condensed face shouts the categories and prices in bold uppercase, the regular-width face does the quiet explaining. The same family keeps the two voices related.

### Hierarchy
- **Display** (700, clamp(2.9rem, 12vw, 5.6rem), 1.02, uppercase): the hero H1 only, balanced wrapping, with a manual break.
- **Headline** (700, clamp(2.4rem, 8vw, 3.6rem), 1.02, uppercase): section H2s, always followed by the red title bar.
- **Title** (700, 1.6rem, uppercase): info-block H3s and the map consent title. The formula label is the same voice at 1.5rem in mustard.
- **Title Small** (700, 1.3rem, 1.1, 0.02em, uppercase): the bold line of each perk; the footer column titles at 1.2rem.
- **Price** (700, 1.5rem, 1, tabular figures): menu prices in grill red. **Price Display** (700, 3.2rem, mustard) is the 19 € in the formula card.
- **Wordmark** (700, 2rem, 0.9, 0.02em, uppercase, grill red): "Boras" in the top bar and footer, with a 0.6875rem Barlow 700 uppercase 0.12em subline in muted ink.
- **Label** (700, 1.0625rem, 1, 0.04em, uppercase): buttons, menu tabs (0.03em) and desktop nav links. Large buttons step to 1.1875rem, small to 1rem.
- **Body Lead** (400, 1.125rem, max 46ch): the hero lead line.
- **Body** (400, 1.0625rem, 1.6): everything else; intros capped at 50 to 60ch.
- **Body Strong** (700, 1.125rem): dish names and the access address.
- **Body Small** (400, 0.9688rem, 1.45): dish descriptions, perk sublines, consent text, footer.
- **Legal** (400, 0.8438rem): the footer cookie note.

There is no fixed modular ratio; the steps are set by role.

### Named Rules
**The Menu Board Rule.** Every heading, price, button and tab label is Barlow Condensed 700 uppercase. Body copy is never uppercase.

**The Plain Heading Rule.** A heading stands alone: no eyebrow or kicker line above it. Context goes in the intro paragraph below it.

## Layout

A single centred container (max 1180px, 16px side gutters) on full-bleed bands. Sections stack vertically with 64px vertical padding (88px from 1040px).

- **Phone (base):** one column everywhere. The top bar is 64px with the wordmark and a phone-icon-only red button. The perks band stacks its three items. The gallery is two columns (10px gap). Menu tabs scroll horizontally without a scrollbar. The fixed call bar (Appeler 1.4fr + La carte 1fr) slides up once the hero's buttons are scrolled past; the footer reserves 96px bottom padding for it.
- **720px (tablet):** the phone button shows the number; the hero gets 88/96px padding; the perks band becomes three columns; the gallery three columns (14px gap); info blocks two columns with the call block spanning; the footer three columns (2fr 1.4fr 1fr).
- **1040px (desktop):** the top bar grows to 76px and shows the nav; the hero fills the viewport minus the bar and perks band, content vertically centred; section heads keep the intro under the H2 (max 60ch) with 32px below the head; menu rows flow in two columns (56px column gap); info blocks are three columns (1.1fr 1.1fr 0.9fr), top-aligned at their natural heights; Accès becomes text left, map right (1fr 1.25fr, 48px gap); the call bar is removed.

Anchor scrolling is smooth with a 76px scroll padding for the sticky bar.

## Elevation & Depth

Flat by default. Surfaces are separated by tone (white, warm paper, anthracite, red) and 1px hairline borders, not by shadows. Depth in the hero comes from the photo itself under a left-to-right darkening scrim (rgba(20,17,15) at 0.88 to 0.25), and from a warm radial ground (anthracite with a #4a2a1f glow) while the photo is missing. Gallery captions sit on a bottom gradient to rgba(20,17,15,0.85).

### Shadow Vocabulary
- **Call bar lift** (`box-shadow: 0 -6px 18px rgba(31,28,26,.08)`): the only shadow in the system, separating the fixed mobile call bar from content scrolling under it.

### Named Rules
**The Flat Counter Rule.** Cards and blocks are flat with a hairline border or a solid tone. A shadow is used only for an element fixed above scrolling content.

## Shapes

Two corner values. Buttons, the formula card, info blocks, gallery photo slots and the map card use an 8px radius. Menu tabs and the open/closed status chip are full pills (999px). The hero's temporary "Photo à venir" tag uses 6px; it goes away with the photo and is not a system value. Bands (top bar, hero, perks, sections, footer) run full-bleed with square edges. The recurring mark is the 56 × 4px grill-red bar under every section title. Photo slots are 4:3 and clip their image.

## Components

### Buttons
Big, bold, unmistakable: condensed uppercase labels on solid fills.
- **Shape:** gently rounded (8px), 2px border (transparent on filled variants), icon and label 10px apart.
- **Primary (red):** grill red with white label, 48px minimum height, 12px 22px padding. Used for every main action.
- **Large / Small:** 54px with 14px 28px padding (hero actions, reserve block); 44px with 10px 16px (top-bar phone).
- **White:** white fill, anthracite label, only on the dark hero. Hover warms to #f1ece5.
- **Dark outline:** transparent with a 2px anthracite stroke, the secondary action on light grounds (Appeler in Accès, La carte in the call bar). Hover fills anthracite with a white label.
- **Hover / Focus / Active:** colour transitions at 0.18s ease-out; pressing nudges the button down 1px (0.12s). Focus is a 3px outline offset 3px, grill red on light grounds and mustard on dark or red grounds.
- **Text link button:** underlined inline control at 44px height (the footer's consent revoke), mustard on the footer.

### Chips
- **Status chip:** a translucent white pill (12% white) on the hero, 700 weight 0.9375rem text, with a 10px open-green or closed-red dot. Text is live (Paris time): "Ouvert maintenant · jusqu'à 20h30" or "Fermé · ouvre à 8h30".

### Menu tabs
- **Style:** pills, 44px high, 2px hairline border on white, condensed uppercase label. Hover darkens the border to anthracite.
- **Selected:** solid anthracite with white label.
- **Behaviour:** a real tablist (arrow keys, Home, End); horizontally scrollable on phones, the selected tab scrolls into view.

### Menu rows
Dish name (body strong) left, price (grill red, condensed, tabular) right on the same baseline, description in muted body small below, 16px vertical padding, hairline divider. An unknown price reads "en salle" in muted italic body, never a number.

### Formula card
An anthracite 8px card above the menu tabs: mustard "Formule du midi" label and on-dark-muted line on the left, the 19 € price display in mustard on the right spanning both lines.

### Perks band
Full-bleed grill red under the hero: three items, each a 34px mustard line icon, a title-small bold line and an on-red-muted subline. Stacked on phone, three columns from 720px.

### Cards / Containers
- **Info block:** white, 1px hairline border, 8px radius, 24px 22px padding, H3 title with a 24px grill-red icon. Holds the hours table (today's row in bold red with " · aujourd'hui") or a facts list (112px term column, hairline rows).
- **Reserve block:** the info-block shape in anthracite, mustard icon, on-dark-muted text and a full-width large red phone button.
- **Map consent card:** white with a hairline border and 8px radius, 360px minimum height. Shows a red pin, a title, the plain Google cookie notice, a red "Accepter et afficher le plan" button, a "retenir mon choix" checkbox (20px, red accent) and an itinerary link. The iframe replaces the card only after consent.

### Photo slots
- **Hero slot:** full-bleed image under the scrim; until the photo exists, a large mustard line drawing (stroke at 50% opacity) sits bottom-right, bleeding off the right edge on phones (72% wide, max 520px) and set inside the frame from 1040px (40% wide, 4% from the right). The "Photo à venir" tag is a framed label: mustard text in a 1.5px dashed mustard border (70% opacity), 6px radius, on a translucent dark ground, pinned to the bottom-right corner.
- **Gallery slot:** 4:3, 8px radius, raised anthracite ground with a centred mustard line drawing, an uppercase caption on a dark gradient at the bottom. The drawing and tag hide as soon as the image loads.

### Navigation
- **Top bar:** sticky white bar with a hairline bottom border. Wordmark left; from 1040px, four condensed uppercase links with a 3px bottom border that turns grill red on hover and on the section in view; the red phone button on the right.
- **Mobile call bar:** fixed white bar with Appeler (red) and La carte (dark outline), honouring the safe-area inset, sliding in with a 0.3s cubic-bezier(.16,1,.3,1) transform.

### Footer
Anthracite, on-dark-muted body small text, white wordmark, white condensed column titles, white bold links. A hairline-light rule (14% white) above a legal line stating that only the consented Google map sets cookies.

## Do's and Don'ts

### Do:
- **Do** put every primary action in a grill-red button with a condensed uppercase label and at least 48px height (44px minimum for any target).
- **Do** show menu prices in grill red, Barlow Condensed 700, tabular figures, right-aligned against the dish name; the formula price on anthracite is mustard.
- **Do** close every section H2 with the 56 × 4px grill-red bar.
- **Do** alternate white and warm-paper section grounds and keep anthracite for the hero, formula card, reserve block and footer.
- **Do** switch the focus ring to mustard on anthracite and red grounds.
- **Do** give every image a drawn placeholder ground so the layout is complete before photos arrive.
- **Do** respect reduced motion: smooth scroll and all transitions turn off.

### Don't:
- **Don't** use mustard as text on white or warm paper, or as a surface colour.
- **Don't** use red for decoration or long text; it means action or price.
- **Don't** add shadows to cards or blocks; only the fixed call bar has one.
- **Don't** put an eyebrow or kicker line above a heading.
- **Don't** reintroduce the rejected looks: an all-black page with gold ornaments, white tile with pink blocks, or the painted green shopfront.
- **Don't** load third-party embeds (Google Maps) before the visitor accepts in the consent card.
- **Don't** print a price that is not verified; show "en salle" in muted italic instead.
