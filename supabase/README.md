# Supabase setup for Concert Cost Tracker

## Create the `concerts` table

1. Open [Supabase Dashboard](https://supabase.com/dashboard) → **ConcertCosts** project.
2. Go to **SQL Editor** → **New query**.
3. Paste and run the contents of:

   `migrations/20250519000000_create_concerts_table.sql`

This creates the `concerts` table and turns on **Row Level Security** so each user only sees their own rows.

## Edit and delete (optional second migration)

If you need **Edit** and **Delete** on concerts, also run:

`migrations/20250519100000_concerts_update_delete_policies.sql`

## Auth for localhost

**Authentication** → **URL Configuration**:

- Site URL: `http://localhost:3000`
- Redirect URLs: `http://localhost:3000/**`
