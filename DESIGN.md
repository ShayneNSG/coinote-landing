---
name: Coinote
description: A quiet place for your spending.
colors:
  background: "#0F0E0C"
  surface-input: "#1A1816"
  border-input: "#2A2622"
  text-primary: "#F5F1E8"
  text-secondary: "#D4CFC2"
  text-tertiary: "#8A8378"
  text-muted: "#6B665C"
  accent: "#D4A574"
  accent-hover: "#C29560"
  heatmap-empty: "#2E281E"
  heatmap-gold-mid: "#8B6F45"
  heatmap-gold-standard: "#C9986A"
  heatmap-gold-bright: "#F5C98A"
typography:
  wordmark:
    fontFamily: "Instrument Serif, serif"
    fontSize: "80px"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
  fine-print:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
rounded:
  control: "8px"
  heatmap-cell: "7px"
spacing:
  xs: "12px"
  sm: "24px"
  md: "40px"
  lg: "48px"
  xl: "120px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.background}"
    rounded: "{rounded.control}"
    padding: "14px 16px"
    width: "100%"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  input-email:
    backgroundColor: "{colors.surface-input}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.control}"
    padding: "14px 16px"
    width: "100%"
---

<!-- Captured 2026-11-28 from the live code (tailwind.config.ts, src/app/layout.tsx, src/app/page.tsx) before the redesign. The heatmap tokens come from the iPhone app's Theme.swift; the site does not render a heatmap yet. Sections marked LOCKED are Shayne's brand rules. -->

# Design System: Coinote

## Overview

**Creative North Star: "Leather-bound journal by candlelight"** (LOCKED)

Coinote's site should feel like opening a well-made notebook in a dim, warm room. The background is a warm near-black, the text is cream, and a single muted gold carries every moment of emphasis. Nothing glows, nothing shouts. Space does most of the work: one centred column, lots of air, a few lines of type.

The wordmark is a tall, quiet serif. Everything else is a plain, legible sans. The one picture that belongs to Coinote is the gold heatmap: days as small rounded cells, brighter gold for heavier spending days, nothing else on it.

We're moving toward the calm, premium restraint of Sunflower and HabitKit. That means refining spacing, type, and detail on the existing look, not swapping the look.

**Key Characteristics:**
- Warm near-black ground, cream type, one dusty gold accent.
- Instrument Serif wordmark, Inter for everything else.
- Single centred column, generous vertical rhythm.
- Flat surfaces, no shadows on the page itself.
- The heatmap is gold-only and is the signature visual.

## Colors

A warm, low-saturation palette: brown-blacks, cream, and one gold.

### Primary
- **Candle Gold** (`accent`): the only accent. Primary button fill, focus border, and, in the redesign, heatmap highlights. Hover deepens to **Burnished Gold** (`accent-hover`).
- **Heatmap Gold ramp** (`heatmap-gold-mid` → `heatmap-gold-standard` → `heatmap-gold-bright`, empty cells `heatmap-empty`): taken from the app's `Theme.swift`. Intensity interpolates across these three stops.

> Open item for the redesign: the site's accent (`#D4A574`) is brighter and more saturated than the app's dusty `goldStandard` (`#C9986A`). Align them so the site and the app read as one product.

### Neutral
- **Lamp-Black** (`background`): page ground. (The app uses a slightly warmer, browner `#1A130D`, also an open alignment item.)
- **Ink Well** (`surface-input`): input fill.
- **Worn Edge** (`border-input`): input border, dividers.
- **Cream Page** (`text-primary`): wordmark, input text.
- **Parchment** (`text-secondary`): headline, success message.
- **Faded Ink** (`text-tertiary`): supporting line ("Coming soon to iPhone…").
- **Pencil** (`text-muted`): fine print, footer, placeholder. Check contrast before using it for anything people must read.

### Named Rules
**The Gold-Only Heatmap Rule.** (LOCKED) The heatmap uses the gold ramp and `heatmap-empty` only. Category colors never appear on it.

**The One Accent Rule.** Gold is the only accent on the site. No second brand color, no gradients, no red/green.

## Typography

**Display Font:** Instrument Serif, weight 400 (wordmark only). LOCKED.
**Body Font:** Inter (with system-ui, sans-serif).

**Character:** A narrow, bookish serif for the name, a neutral modern sans for everything you read. The contrast between the two carries the "journal" feel.

### Hierarchy
- **Wordmark** (Instrument Serif 400, 80px, line-height 1): "Coinote" only.
- **Headline** (Inter 400, 36px, ~1.25): "A quiet place for your spending."
- **Body** (Inter 400, 16px): supporting line, input text.
- **Label** (Inter 400, 14px): footer, error text.
- **Fine print** (Inter 400, 13px): "No spam. One email when we launch."

### Named Rules
**The Serif Is a Signature Rule.** Instrument Serif is used for the wordmark (and, at most, page titles on secondary pages). Body copy is never set in it.

## Layout

One centred column (`max-width: 640px`) holding a narrower form (`max-width: 360px`), vertically centred in the viewport with `24px` side padding. Vertical rhythm: wordmark → 32px → headline → 48px → supporting line → 40px → form → 24px → fine print → 120px → footer. No breakpoints are defined today; type sizes are fixed px and don't scale down on phones.

## Elevation & Depth

Flat. The page uses tonal layering only (Ink Well input on Lamp-Black ground). There are no shadows on the page. In the app, heatmap cells carry a faint top-light/bottom-shade gradient and the brightest cells get a soft gold glow. If the heatmap comes to the site, keep that treatment subtle.

**The Flat Page Rule.** No drop shadows on page sections or cards. Depth comes from tone.

## Shapes

Gently rounded controls (8px) for the input and button. Heatmap cells are small continuous-corner squares (7px radius in the app). No pills, no sharp corners, no decorative shapes.

## Components

### Buttons
- **Shape:** gently rounded (8px).
- **Primary:** Candle Gold fill, Lamp-Black label, Inter medium, full width of the form, 14px vertical padding.
- **Hover:** deepens to Burnished Gold with a colour transition.
- **Disabled/loading:** 70% opacity, label changes to "Joining...".
- **Focus:** no visible focus style today (open item).

### Inputs / Fields
- **Style:** Ink Well fill, 1px Worn Edge border, 8px radius, cream text, Pencil placeholder.
- **Focus:** border shifts to Candle Gold; the browser outline is removed.
- **Error:** message below the form in Tailwind `red-500` (off-palette, open item).

### Footer
- Single centred line in Pencil, 14px: "Building in public → @ShayneNSG on TikTok". The link brightens to Parchment on hover.

### Gold Heatmap (signature; in the app, planned for the site)
- Month grid, 7 columns, small rounded cells.
- Empty days `heatmap-empty`; spending days interpolate `heatmap-gold-mid` → `heatmap-gold-standard` → `heatmap-gold-bright` by intensity.
- Gold only. No numbers, no legend colors, no category tint.

## Do's and Don'ts

### Do:
- **Do** keep the warm near-black / cream / dusty gold palette. (LOCKED)
- **Do** set the wordmark in Instrument Serif 400. (LOCKED)
- **Do** keep the heatmap gold-only. (LOCKED)
- **Do** use generous space and a single centred column, closer to Sunflower and HabitKit.
- **Do** write quiet, plain, confident copy.

### Don't:
- **Don't** use exclamation marks, emoji, hype words, or "AI-powered". (LOCKED)
- **Don't** mention sync, a widget, a web app, or data import. (LOCKED)
- **Don't** put category colors on the heatmap. (LOCKED)
- **Don't** introduce a second accent color, gradients, or red/green signalling.
- **Don't** replace the look. Refine it.
