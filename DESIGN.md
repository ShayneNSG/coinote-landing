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
  category-food: "#E8847A"
  category-groceries: "#C97D5A"
  category-transport: "#7AA8C9"
  category-shopping: "#D48AA8"
  category-entertainment: "#8B7AB8"
  category-bills: "#6B7A8C"
  category-health: "#7BA88A"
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
  amount:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.4
  row:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.35
  caption:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1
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

### Gold Heatmap (signature, interactive)
- **Data:** an invented sample month in `src/lib/sampleMonth.ts` (30 days starting on a Sunday; day 30 is the sample "today"). Brightness uses the app's rule: the day's total ÷ max(biggest day, $50). The link preview card (`scripts/og/og-card.html`) carries a copy of the daily totals; keep the two in sync.
- **No month or year, ever.** Days read "Thursday the 12th"; today reads "Monday · Today". The only label is "Sample month".
- **Card:** Ink Well (20px radius). Phones: 16px padding, day card below the grid with a Worn Edge divider. Desktop (`md`+): 20px padding, the card widens to 680px and the day card sits beside the grid with a vertical divider.
- **Cells are buttons:** a 44px slot (`--pitch`, shrinking only below 390px) holding a 40px cell with 7px corners. Empty days use `heatmap-empty`; spending days use the gold ramp; slots outside the month use the page colour. One Tab stop; arrow keys, Home and End move and select. Labels read "Thursday the 12th, $27.40, 3 entries".
- **Rings:** today has a 1px Candle Gold inset outline (as in the app). The selected day has a 1.5px Ember Gold (`heatmap-gold-bright`) ring 1px outside the cell. Keyboard focus adds a 2px Candle Gold outline 3px further out. Hover (mouse only) shows the ring at 40%.
- **Day card:** date (15px semibold cream) with the day's total right-aligned (17px semibold, tabular). Rows are 52px: an 8px category dot, category (15px semibold) over note (13px Faded Ink), amount (15px semibold, tabular). Fixed at three rows tall so selecting a day never moves the page. Empty: "Nothing logged."
- **Category colours** appear only on those 8px dots, never on the grid.
- **Signup:** a successful waitlist signup lights today at the standard gold; its card reads "You joined the waitlist."

### Heatmap motion
- **Fill-in, once per load:** each lit cell fades in from the empty colour (opacity + scale 0.92→1, 240ms, `--ease-out`). Delays run 450ms→~1.4s with gaps shrinking from ~52ms to ~13ms, so it reads as a wave. Never loops.
- **Selection:** instant ring change. The day card fades in (160ms, 2px rise) on a tap or click, and swaps instantly on keys.
- **Press:** the cell scales to 0.96 in 90ms and eases back in 160ms.
- **Signup:** today fills over 400ms.
- **Reduced motion:** no fill sequence (the month is simply there inside the card's fade); signup and day card use a short opacity fade only.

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
- **Don't** show or announce the sample month's name or year. The site stays live for months.
- **Don't** add charts, comparisons, or "you spent more/less" language to the heatmap or day card.
- **Don't** introduce a second accent colour, gradients, or red or green signalling.
- **Don't** set readable text in Pencil (`#6B665C`).
- **Don't** replace the look. Refine it.
