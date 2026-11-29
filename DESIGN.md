---
name: Coinote
description: A quiet place for your spending.
colors:
  background: "#1A130D"
  surface: "#1F1C18"
  divider: "#2A2622"
  input-border: "#6A6155"
  text-primary: "#F5F1E8"
  text-secondary: "#D4CFC2"
  text-tertiary: "#8A8378"
  text-muted: "#6B665C"
  accent: "#C9986A"
  accent-hover: "#D6A777"
  heatmap-empty: "#2E281E"
  heatmap-gold-mid: "#8B6F45"
  heatmap-gold-standard: "#C9986A"
  heatmap-gold-bright: "#F5C98A"
typography:
  wordmark:
    fontFamily: "Instrument Serif, serif"
    fontSize: "clamp(4rem, 17vw, 5rem)"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 7.2vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.2
  lead:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  fine-print:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  control: "8px"
  checkbox: "5px"
  heatmap-cell: "7px"
  heatmap-card: "20px"
spacing:
  xs: "12px"
  sm: "20px"
  md: "36px"
  lg: "40px"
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
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.control}"
    padding: "14px 16px"
    width: "100%"
  heatmap-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.heatmap-card}"
    padding: "20px"
---

<!-- Updated 2026-11-28 for the redesign. Tokens live in tailwind.config.ts and match the iPhone app's Theme.swift. Sections marked LOCKED are Shayne's brand rules and don't change without him. -->

# Design System: Coinote

## Overview

**Creative North Star: "Leather-bound journal by candlelight"** (LOCKED)

Coinote's site should feel like opening a well-made notebook in a dim, warm room. The background is the app's warm brown-black, the text is cream, and a single dusty gold carries every moment of emphasis. Nothing shouts. Space does most of the work: one centred column, lots of air, a few lines of type.

The wordmark is a tall, quiet serif. Everything else is a plain, legible sans. The one picture that belongs to Coinote is the gold heatmap: days as small rounded cells, brighter gold for heavier spending days, nothing else on it.

The calm, premium restraint of Sunflower and HabitKit is the reference. Changes refine spacing, type and detail. They don't swap the look.

**Key Characteristics:**
- The app's palette: warm brown-black ground, cream type, one dusty gold.
- Instrument Serif wordmark, Inter for everything else.
- A single centred column with generous vertical rhythm.
- Flat page. Tone, not shadow, separates surfaces.
- The gold heatmap is the signature visual and appears on the home page and the link preview card.

## Colors

A warm, low-saturation palette: brown-blacks, cream, and one gold. Every value matches `Theme.swift` in the app.

### Primary
- **Candle Gold** (`accent`, app `goldStandard`): the only accent. Used for the primary button, focus rings, the checked checkbox, and an input in an error state. On hover it brightens to **Lamp Gold** (`accent-hover`), so hover adds contrast instead of removing it.
- **Heatmap Gold ramp** (`heatmap-gold-mid` → `heatmap-gold-standard` → `heatmap-gold-bright`, with empty days in `heatmap-empty`): intensity interpolates across the three stops, exactly as in the app.

### Neutral
- **Lamp-Black** (`background`, app `bgPrimary`): the page.
- **Ink Well** (`surface`, app `bgSurface`): the input fill and the heatmap card.
- **Worn Edge** (`divider`, app `bgBorder`): dividers only.
- **Field Edge** (`input-border`): the input and checkbox border. It is 3:1 against the page so the field reads as a field.
- **Cream Page** (`text-primary`): the wordmark, page titles, input text, and error messages.
- **Parchment** (`text-secondary`): the headline, body copy on document pages, and the success message.
- **Faded Ink** (`text-tertiary`): supporting lines, fine print, footer links, and placeholder. This is the dimmest colour allowed for text people must read (4.5:1 or better).
- **Pencil** (`text-muted`): decorative separators (the `·` between links) only.

### Named Rules
**The Gold-Only Heatmap Rule.** (LOCKED) The heatmap uses the gold ramp and `heatmap-empty` only. Category colours never appear on it.

**The One Accent Rule.** Gold is the only accent. There is no second brand colour, no gradients on the page, and no red or green. Errors are shown in cream text with a gold field border.

**The Readable Ink Rule.** No readable text is set in Pencil. If it needs reading, it's Faded Ink or brighter.

## Typography

**Display Font:** Instrument Serif, weight 400. Used for the wordmark and page titles. LOCKED.
**Body Font:** Inter (with system-ui, sans-serif).

**Character:** A narrow, bookish serif for the name and a neutral modern sans for everything you read. The contrast between the two carries the journal feel.

### Hierarchy
- **Wordmark** (Instrument Serif 400, 64–80px fluid, line-height 1): "Coinote" on the home page, with `translate="no"`.
- **Page title** (Instrument Serif 400, 44–56px fluid): "Privacy" and "Support".
- **Headline** (Inter 400, 28–36px fluid): "A quiet place for your spending."
- **Lead** (Inter 400, 18px): the one-line explanation, the success message, and section headings on document pages (in medium weight).
- **Body** (Inter 400, 16px / 1.65): input text, the button, and document copy. Line length stays under 640px.
- **Label** (Inter 400, 14px): the facts row, the checkbox, error text, and the footer.
- **Fine print** (Inter 400, 13px): "No spam. Just the beta invite and the launch."

Headings use `text-wrap: balance` and paragraphs use `text-wrap: pretty`.

### Named Rules
**The Serif Is a Signature Rule.** Instrument Serif is used only for the wordmark and page titles, never for body copy.

## Layout

The home page is one centred column (`max-width: 640px`, 24px side padding). The form and its lead line sit in a narrower 360px column. The vertical order is: wordmark, headline, explanation, heatmap, three facts, "Coming soon" line, form, fine print, footer.

Type sizes scale fluidly with `clamp()`, so there are no breakpoints for type. At `sm` (640px) and up, the facts row and the footer's social links switch from stacked to one line with `·` separators, and the heatmap cells grow from 32px to 36px.

Document pages (`/privacy`, `/support`) use the same 640px column, left-aligned. They have a small serif wordmark link home, a serif page title, then sections spaced 48px apart.

## Elevation & Depth

The page is flat. Depth comes from tonal layering: Ink Well surfaces sit on the Lamp-Black page. The only shadow belongs to the heatmap itself: lit cells have a faint top-light and bottom-shade sheen, and the brightest days (intensity above 0.85) get a soft gold glow (`0 0 12px rgba(201,152,106,0.2)`), as in the app.

**The Flat Page Rule.** No drop shadows on sections, cards or buttons.

## Shapes

Gently rounded controls (8px) for the input and button, 5px for the checkbox, 7px for heatmap cells, and 20px for the heatmap card. There are no pills and no sharp corners. Heatmap slots outside the month are filled with the page colour, so they read as gaps in the card.

## Components

### Buttons
- **Primary:** Candle Gold fill, Lamp-Black label (7.2:1), Inter medium 16px, full width of the form, 14px vertical padding (52px tall).
- **Hover:** brightens to Lamp Gold.
- **Press:** `scale(0.96)`, turned off under reduced motion.
- **Focus:** a 2px gold outline with a 2px offset (`:focus-visible`).
- **Loading:** the label reads "Joining…", the button is disabled, and its opacity drops to 70%.

### Inputs / Fields
- **Style:** Ink Well fill, 1px Field Edge border, 8px radius, cream 16px text (so iOS doesn't zoom), Faded Ink placeholder.
- **Focus:** the border turns Candle Gold, plus the gold focus outline.
- **Error:** the border turns Candle Gold, and a cream message appears below the form. The message is announced through `aria-live` and linked to the field with `aria-describedby`.
- **Checkbox:** custom 18px box with a 5px radius, Field Edge border, and Candle Gold fill with a Lamp-Black tick when checked. The label and box share one hit area, at least 44px tall.

### Footer
- Two rows of links in Faded Ink, 14px, with a subtle underline. Each link's hit area is at least 44px tall.
- Row one: "Follow @coinoteapp on X" and "Building in public: @ShayneNSG". These stack on phones.
- Row two: Privacy · Support.

### Gold Heatmap (signature)
- An example month on an Ink Well card (20px radius, 20–24px padding), with weekday initials at 9px in Faded Ink.
- Seven columns of 32–36px cells with 4px gaps and 7px corners.
- Empty days use `heatmap-empty`. Spending days interpolate along the gold ramp. Slots outside the month are filled with the page colour.
- The heatmap has no numbers, no legend, and no category tint. It's exposed to screen readers as one image with a plain description.

## Do's and Don'ts

### Do:
- **Do** use the app's palette from `Theme.swift`. (LOCKED)
- **Do** set the wordmark in Instrument Serif 400. (LOCKED)
- **Do** keep the heatmap gold-only. (LOCKED)
- **Do** use generous space and a single centred column.
- **Do** write quiet, plain, confident copy in sentence case.
- **Do** give every interactive element a gold `:focus-visible` outline and a hit area of at least 44px on touch.
- **Do** respect `prefers-reduced-motion`. The entrance becomes a short fade with no movement.

### Don't:
- **Don't** use exclamation marks, emoji, hype words, or "AI-powered". (LOCKED)
- **Don't** mention sync, a widget, a web app, or data import. (LOCKED)
- **Don't** put category colours on the heatmap. (LOCKED)
- **Don't** introduce a second accent colour, gradients, or red or green signalling.
- **Don't** set readable text in Pencil (`#6B665C`).
- **Don't** replace the look. Refine it.
