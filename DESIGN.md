---
name: Boras
description: The painted shopfront of a family brasserie in the Hyper U gallery, Brie-Comte-Robert.
colors:
  green: "#0e3a2c"
  green-deep: "#082a1f"
  green-glass: "#0b2f24"
  cream: "#f3ecdb"
  cream-muted: "#d9d2bf"
  gold: "#dcb75e"
  gold-hi: "#f0d48a"
  gold-shade: "#6e4512"
  red: "#a3262a"
  brass: "#c49a45"
  brass-hover: "#d2a952"
  brass-dark: "#8a6522"
  ink-on-brass: "#1a1006"
  wall: "#e4e8e5"
  wall-line: "#ccd3cf"
  ink: "#15201b"
  ink-soft: "#46534d"
typography:
  display:
    fontFamily: "Yesteryear, Brush Script MT, cursive"
    fontSize: "clamp(5.5rem, 27vw, 13rem)"
    fontWeight: 400
    lineHeight: 0.95
  painted-caps:
    fontFamily: "Rozha One, Bodoni 72, Didot, serif"
    fontSize: "clamp(1.25rem, 5.5vw, 2.6rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.08em"
  headline:
    fontFamily: "Rozha One, Bodoni 72, Didot, serif"
    fontSize: "clamp(2.2rem, 7vw, 3.6rem)"
    fontWeight: 400
    lineHeight: 1
  title-script:
    fontFamily: "Yesteryear, Brush Script MT, cursive"
    fontSize: "clamp(2.6rem, 9vw, 3.8rem)"
    fontWeight: 400
    lineHeight: 1
  price:
    fontFamily: "Rozha One, Bodoni 72, Didot, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "tnum"
  body:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.1
  sign-small:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.06em"
rounded:
  case: "3px"
  plate: "4px"
  sign: "6px"
  enamel: "14px"
  round: "50%"
spacing:
  gutter: "clamp(16px, 4vw, 48px)"
  gap-sm: "10px"
  gap-md: "24px"
  section: "56px"
  frame: "8px"
components:
  button-brass:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.ink-on-brass}"
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    padding: "12px 22px"
    height: "48px"
  button-brass-hover:
    backgroundColor: "{colors.brass-hover}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.green}"
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    padding: "12px 22px"
    height: "48px"
  button-line-hover:
    backgroundColor: "{colors.green}"
    textColor: "{colors.cream}"
  valance-nav:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.green}"
    typography: "{typography.label}"
    padding: "6px 16px 8px"
  push-plate:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.ink-on-brass}"
    rounded: "{rounded.plate}"
    padding: "14px 18px"
    width: "300px"
  push-plate-hover:
    backgroundColor: "{colors.brass-hover}"
  hang-sign:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.red}"
    rounded: "{rounded.sign}"
    width: "210px"
    height: "92px"
  menu-case:
    backgroundColor: "{colors.brass}"
    rounded: "{rounded.case}"
    padding: "14px"
  menu-card:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    padding: "26px 18px 20px"
  menu-tab:
    backgroundColor: "transparent"
    textColor: "{colors.green}"
    typography: "{typography.label}"
    rounded: "{rounded.case}"
    padding: "8px 14px"
    height: "44px"
  menu-tab-selected:
    backgroundColor: "{colors.green}"
    textColor: "{colors.cream}"
  sticker:
    backgroundColor: "{colors.red}"
    textColor: "{colors.cream}"
    rounded: "{rounded.round}"
    size: "112px"
  enamel-plaque:
    backgroundColor: "{colors.green}"
    textColor: "{colors.cream}"
    rounded: "{rounded.enamel}"
    padding: "26px 26px 18px"
  directory:
    backgroundColor: "{colors.green}"
    textColor: "{colors.cream}"
    rounded: "{rounded.plate}"
    padding: "28px 22px"
  call-bar:
    backgroundColor: "{colors.green-deep}"
    padding: "10px 12px"
---

# Design System: Boras

## Overview

**Creative North Star: "The Painted Shopfront"**

The page is Boras's front in the shopping-centre gallery, drawn once and at full size: a green and cream striped awning, a bottle-green painted front, dark glass with gold-leaf sign lettering, a door with a hanging open/closed sign and a brass push plate, and, below, the cool pale gallery wall on which the brass menu case, an enamel plaque and a display case are mounted. Every container is a named shop object; nothing is a generic card.

The mood is warm, plain and family-run: traditional French signwriting without nostalgia props, set text that reads like a printed notice. Density is low and phone-first; each object holds one job (the sign says whether it is open, the plate calls, the case holds the menu). Depth is physical (frames, glass, objects hung on a wall), not interface elevation. The one confirmed visual rejection is the category default: a full-bleed food photo hero over a grid of cards.

**Key Characteristics:**
- Two zones: green painted shopfront above, cool gallery wall below.
- Three typographic hands: script for names, painted Didone caps for signage and prices, Franklin for everything read.
- Gold leaf is reserved for lettering painted on green.
- Brass is the material of things you press and the frames that hold the menu.
- One motion in the whole system: the hanging sign swings once.

## Colors

A bottle-green shopfront with gold leaf, a red keyline and brass fittings, standing against a cool, almost colourless gallery wall.

### Primary
- **Bottle Green** (green): the painted front, the menu tabs' selected state, the enamel plaque, the directory board, the line-button stroke. The colour that says "this is Boras".
- **Shadow Green** (green-deep): awning box, the 8px frames around glass and door, the footer sill, the call bar. Always the frame, never the field.
- **Dark Glass** (green-glass): behind the glass lettering, inside the door, empty photo slots and the map frame.

### Secondary
- **Gold Leaf** (gold): painted lettering on green (caps, the "Boras" script, directory and plaque titles, footer name), photo-slot line drawings, the default focus ring.
- **Leaf Highlight** (gold-hi): the top-left highlight in gilded lettering; today's row in the hours vinyl; links and terms on the enamel plaque.
- **Leaf Shade** (gold-shade): the deep offset shade of gilded lettering and the inner keyline of the glass; the call bar's top rule.
- **Brass** (brass), **Polished Brass** (brass-hover), **Brass Edge** (brass-dark): push plate, primary buttons, the menu-case frame. Text on brass is **Brass Ink** (ink-on-brass).

### Tertiary
- **Sign Red** (red): the open/closed sign border and word, menu prices, the 19 € sticker, and the 1px keyline inside gilded lettering.

### Neutral
- **Cream** (cream): awning stripes and valance, the menu card, the sign face, text on green.
- **Muted Cream** (cream-muted): secondary text on green (directory note, footer).
- **Gallery Wall** (wall): page background below the shopfront.
- **Wall Joint** (wall-line): 1px rules between wall sections.
- **Ink** (ink) and **Soft Ink** (ink-soft): body text and secondary text on cream and wall.

### Named Rules
**The Shopfront Above, Wall Below Rule.** Green owns the top of the page (awning, glass, door). Below it the field is the gallery wall; green returns only as objects mounted on that wall (plaque, directory, display case, map frame) and as the shadow-green sill and call bar at the threshold, never as a full-width band mid-page.

**The Gold Leaf Rule.** Gold is lettering painted on green, or the focus ring. Never gold text on cream or on the wall.

**The Red Is Ink Rule.** Red marks prices, the open sign and the formula sticker. No red field larger than the sticker.

## Typography

**Display Font:** Yesteryear (with Brush Script MT, cursive)
**Painted Caps Font:** Rozha One (with Bodoni 72, Didot, serif)
**Body Font:** Libre Franklin (with Franklin Gothic Medium, Arial, sans-serif)

**Character:** A signwriter's brush script and a high-contrast painted Didone, both used as a painter would use them on glass and boards, against a sturdy American grotesque for anything that has to be read quickly at lunchtime. All three are self-hosted woff2 with latin and latin-ext subsets.

### Hierarchy
- **Display** (Yesteryear 400, clamp(5.5rem, 27vw, 13rem), 0.95): the name "Boras" on the glass only.
- **Painted Caps** (Rozha One 400, clamp(1.25rem, 5.5vw, 2.6rem) and a smaller clamp(1.05rem, 4.4vw, 2.1rem) line, uppercase, 0.08em): "Bar ◆ Brasserie" / "Grillades ◆ Sandwichs" on the glass, separated by red lozenges outlined in gold.
- **Headline** (Rozha One 400, clamp(2.2rem, 7vw, 3.6rem), 1): wall section titles and the directory board title (clamp(2rem, 7vw, 3rem)).
- **Title Script** (Yesteryear 400, clamp(2.6rem, 9vw, 3.8rem)): titles of signed objects: "La carte", "Bon à savoir" (2rem), the "Appeler" plate label (1.9rem), the sign word "Ouvert" (2.5rem).
- **Price** (Rozha One 400, 1.25rem, tabular figures, red): menu prices; the sticker price at 2.2rem (2.6rem from 720px). Unknown prices read "en salle" in italic Franklin 500 0.875rem, soft ink.
- **Body** (Libre Franklin 400, 1.0625rem, 1.6): running text; directory note capped at 46ch. Menu item names Franklin 700 1.0625rem, descriptions 0.9375rem / 1.4.
- **Label** (Libre Franklin 700, 0.9375rem): valance nav, menu tabs, buttons (1rem).
- **Sign Small** (Libre Franklin 700, 0.8125rem, uppercase, 0.06em): the line under the sign word; the sticker's top and bottom lines (0.6875rem). Object-native small print only.

### Named Rules
**The Three Hands Rule.** Script for names and signed objects, painted caps for signage and prices, Franklin for everything read. Never set a sentence in either display face.

**The Signwriter's Shade Rule.** Gilded lettering on glass carries the painter's layered shade: a gold-hi highlight at -1px -1px, a red keyline offset, a deeper gold-shade offset, then a soft drop. It belongs to gold lettering on green and nowhere else; Franklin text and anything on the wall stay unshaded.

## Layout

Single column, mobile first, with two breakpoints (720px tablet, 1040px desktop). The side gutter is fluid (clamp(16px, 4vw, 48px)); wall sections pad 56px vertically and are separated by a 1px wall-line rule.

- **Shopfront:** on phones the glass (min-height 300px) and the door stack, with the push plate above the fold. From 720px the front becomes a two-column grid, glass plus a 300px door (330px from 1040px), and at desktop the front fills the viewport below the awning (100vh minus 170px).
- **Awning:** stripes are 64px tall (104px at desktop), 36px stripe width; the valance wraps the nav with the phone number pushed right.
- **Menu wall:** menu case capped at 760px; from 1040px it sits beside the enamel plaque (440px max) with a 56px gap, the plaque dropped 40px as if screwed lower on the wall.
- **Display case:** 2 photo slots across on phones, 3 from 720px, 4:3 each, 10px gaps inside a green frame.
- **Venir:** directory and map stack; side by side (1fr / 1.3fr) at desktop.
- **Call bar:** fixed to the bottom on phones and tablets, appears only once the push plate has scrolled out of view; removed at desktop. The footer pads 96px at the bottom so the bar never hides content.

Targets are at least 44px (nav links, tabs), buttons 48px.

## Elevation & Depth

Depth is physical, never interface elevation. The shopfront is built from frames (8px green-deep borders) and glass (inset darkness); objects on the gallery wall hang with soft, negatively spread drops; small objects (sign, plate, sticker) cast short, close shadows. A diagonal reflection streak crosses the glass once.

### Shadow Vocabulary
- **Glass depth** (`box-shadow: inset 0 0 0 2px #6e4512, inset 0 0 50px rgba(0,0,0,.55)`): the sign glass, with its leaf-shade keyline.
- **Door depth** (`box-shadow: inset 0 0 40px rgba(0,0,0,.5)`): the door panel.
- **Hung on the wall** (`box-shadow: 0 14px 30px -12px rgba(21,32,27,.55)`): the menu case; the plaque uses `0 10px 22px -12px rgba(21,32,27,.6)`.
- **Small object** (`box-shadow: 0 6px 14px rgba(0,0,0,.4)`): the hanging sign; the sticker uses `0 6px 12px rgba(0,0,0,.3)`, the push plate `0 4px 10px rgba(0,0,0,.35)`.
- **Valance drop** (`filter: drop-shadow(0 4px 3px rgba(0,0,0,.3))`): under the scalloped edge.

### Named Rules
**The Hung Object Rule.** Things on the front are recessed (inset shadow); things on the wall hang (soft negative-spread drop). Nothing floats without a reason a real shop would give it.

## Shapes

Mostly square-cut joinery: frames, boards and cases at 3–4px radius (case 3px, plate 4px). Softer corners belong to specific objects: the hanging sign (6px), the enamel plaque (14px, with a cream inner keyline and two screw heads), the round sticker (50%, rotated 10deg). The awning ends in alternating green and cream scallops (18px deep, on a 72px repeat). Menu rows divide with dashed green rules; the photo-slot placeholder sits in a dashed gold outline.

## Components

### Buttons
Brass hardware and painted outlines; tactile, never glossy.
- **Shape:** gently squared (4px), min-height 48px, padding 12px 22px, Franklin 700 1rem.
- **Brass (primary):** brass fill, brass-edge 1px border, brass-ink text. Hover goes to polished brass. Used for the primary action in any group (Itinéraire, Appeler in the call bar).
- **Line:** 2px bottle-green stroke on the wall; hover fills green with cream text. On green surfaces the stroke and text turn cream at 70% and hover adds a 12% cream wash.
- **Focus:** 3px gold outline, 3px offset; green outline on cream and wall surfaces.
- **Transitions:** background, color and shadow at 0.2s ease-out.

### Navigation (the valance)
The nav is painted on the awning's cream valance: Franklin 700, bottle-green, no underline until hover, 44px targets, phone number pushed to the right edge. Below it, the alternating scalloped edge.

### Hanging Sign (signature)
A 210 x 92px cream board with a 3px red border on a wire hook, hung at the top of the door. Front: script "Ouvert" in red with the closing time in sign-small; when closed the border and word turn ink and read "Fermé". It reflects the real Paris-time state, swings once on load (2.4s, decaying from 9deg) and flips on tap (rotateY, 0.55s cubic-bezier(.16,1,.3,1)) to show the day's hours in painted caps. It is a toggle button (`aria-pressed`).

### Push Plate (primary call)
A brass door plate with an engraved double keyline (inset 4px brass then 1px brass edge), phone icon at 28px, script "Appeler" over the number in Franklin 800 tabular. Max 300px wide; hover polishes, active presses down 1px.

### Hours Vinyl
The week's hours set as door vinyl: Franklin 500 0.9375rem, tabular figures, cream text on dark glass, faint 1px rules; today's row in leaf highlight at 800.

### Menu Case and Tabs
A brass frame (14px padding, 3px radius, hung shadow) holding a cream card with an inner keyline. The card title is script, underlined by a 2px green rule. Category tabs are outlined green (1.5px, 3px radius, 44px tall), selected tab filled green with cream text; they scroll horizontally on phones and wrap from 720px. Rows are a two-column grid, name left and red painted price right, description below, dashed rules between. A green band states the lunch formula inside the relevant panel.

### Formula Sticker
A red disc (112px, 128px from 720px) stuck at an angle (10deg) over the case's top-right corner, with a cream inner ring: small caps line, painted-caps price, small caps line.

### Enamel Plaque
A green enamel plate (14px radius) with a cream inner keyline and two grey screw heads, script title in gold, and a definition list of practical facts: terms in leaf highlight Franklin 800, 110px term column, faint cream rules.

### Display Case (photo slots)
A green-framed case of 4:3 slots on dark glass. Until a photo exists, each slot shows a gold line drawing of the dish (84px, 1.4 stroke) in a dashed gold outline with the tag "Photo à venir"; once the photo loads the drawing hides and a green gradient caption sits along the bottom.

### Directory Board
A bottle-green board (4px radius, 28px 22px padding) with a painted-caps gold title, the address in Franklin 700 1.125rem, a muted-cream note and the action pair (brass Itinéraire, light line Appeler). Beside it the map sits in an 8px green frame.

### Call Bar
Mobile only: a shadow-green bar with a leaf-shade top rule holding the brass Appeler button and a light line "La carte" button (1.4fr / 1fr), respecting the safe-area inset. Slides up (0.35s) once the push plate leaves the viewport.

## Do's and Don'ts

### Do:
- **Do** build every new container as a named shop object (case, board, plaque, vinyl, sticker) in the existing materials: green paint, glass, brass, enamel, cream card.
- **Do** keep the primary action in brass and the phone number one tap away on every viewport.
- **Do** set prices in red painted caps with tabular figures, and write "en salle" in italic soft-ink Franklin when a price is unknown.
- **Do** keep gold leaf for lettering on green, with the signwriter's layered shade on the glass.
- **Do** keep interactive targets at 44px minimum and remove the swing and all transitions under `prefers-reduced-motion`.
- **Do** use the 720px and 1040px breakpoints and the fluid gutter (clamp(16px, 4vw, 48px)).

### Don't:
- **Don't** replace the shopfront with a full-bleed food photo hero over a grid of cards.
- **Don't** add a second entrance animation, scroll reveal or looping motion; the sign's single swing is the system's only animation.
- **Don't** put gold text on cream or on the gallery wall.
- **Don't** set a sentence in Yesteryear or Rozha One.
- **Don't** paint the gallery wall green full-width; green below the shopfront appears only as mounted objects.
- **Don't** introduce colours outside the token set.
