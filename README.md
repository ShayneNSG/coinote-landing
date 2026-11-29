# Coinote Landing Page

Pre-launch landing page for Coinote — "A quiet place for your spending."

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template and fill in your Supabase credentials:

```bash
cp .env.local.example .env.local
```

3. Create a `waitlist` table in your Supabase project:

```sql
CREATE TABLE waitlist (
  email TEXT PRIMARY KEY,
  source TEXT DEFAULT 'landing',
  wants_desktop BOOLEAN NOT NULL DEFAULT false
);
```

`wants_desktop` records the "I'd use Coinote on desktop." checkbox. On an existing table, add it with:

```sql
ALTER TABLE public.waitlist
  ADD COLUMN IF NOT EXISTS wants_desktop BOOLEAN NOT NULL DEFAULT false;
```

The API route still saves the email if this column is missing.

4. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Link preview card

`src/app/opengraph-image.png` and `twitter-image.png` are rendered from `scripts/og/og-card.html`:

```bash
node scripts/og/render.mjs
```

## TODO

- **When the unlock ships (build spec B4 paywall + B5 Settings):** add a "How do I restore a purchase?" section back to `/support` (`src/app/support/page.tsx`, marked with a TODO comment). Suggested text:
  1. Make sure you're signed in with the Apple ID you used to buy the unlock.
  2. Open Coinote and go to Settings.
  3. Tap Restore Purchases. (It's also on the unlock screen.)

  If you're in a Family Sharing group with the person who bought it, the unlock works for you too. If it still doesn't show up, email us and we'll help.

  Check the wording against the shipped Settings and paywall screens first.

## Design

Read `PRODUCT.md` and `DESIGN.md` before changing the look. The brand rules marked LOCKED don't change without Shayne.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Supabase
