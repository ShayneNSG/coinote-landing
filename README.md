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
  source TEXT DEFAULT 'landing'
);
```

4. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Supabase
