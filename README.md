# Concert Cost Tracker

A local web app to log concerts you attended, track costs, rate how fun they were, and view a dashboard with stats and charts.

## What you need

- [Node.js](https://nodejs.org/) (version 18 or newer)
- A [Supabase](https://supabase.com/) project named **ConcertCosts**

## Setup

### 1. Install packages

```bash
npm install
```

### 2. Environment variables

Copy the example file:

```bash
copy .env.local.example .env.local
```

On Mac/Linux: `cp .env.local.example .env.local`

Open **Supabase** → your **ConcertCosts** project → **Settings** → **API Keys** (or the **Connect** dialog):

| Variable | What to copy |
|----------|----------------|
| `NEXT_PUBLIC_SUPABASE_URL` | **Project URL** |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | **Publishable** key (or the legacy **anon public** key) |

**Important:** Never put the service role or secret key in this app. Those are for server-only use.

After saving `.env.local`, **stop** the dev server (Ctrl+C) and start it again so the new values load.

### 3. Database table

Run the SQL migration once on your **ConcertCosts** project:

1. Supabase → **SQL Editor** → **New query**
2. Open `supabase/migrations/20250519000000_create_concerts_table.sql` in this repo, copy all of it, paste into the editor, and click **Run**

See `supabase/README.md` for more detail. This creates the `concerts` table and **Row Level Security** so users only see their own data.

### 4. Auth redirect (if login fails)

In Supabase → **Authentication** → **URL Configuration**, add:

- Site URL: `http://localhost:3000`
- Redirect URLs: `http://localhost:3000/**`

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database: edit & delete

To enable **Edit** and **Delete** on concerts, run this SQL in Supabase (after the first migration):

`supabase/migrations/20250519100000_concerts_update_delete_policies.sql`

## How to test

1. Open the app → you should see the login page.
2. Click **Sign up**, enter email and password, create an account.
3. If Supabase asks you to confirm email, check your inbox, then **Log in**.
4. Go to **Add Concert**, fill in the form, click **Save concert**.
5. Open **My Concerts** — your concert should appear.
6. Open **Dashboard** — stats and charts should update.
7. Change the **theme** dropdown and try another style.
8. Click **Log out**.

## Tech stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS + daisyUI
- Supabase (Auth + Postgres with Row Level Security)
- Recharts
