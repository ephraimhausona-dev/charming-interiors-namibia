# Charming Interiors Namibia

Premium phygital furniture website — browse, configure, and book bespoke pieces with AR preview and real-time order tracking.

## Stack

- **Next.js 16** · React 19 · TypeScript
- **Tailwind CSS v4**
- **Supabase** — auth, database, real-time
- **Resend** — transactional email
- **React Three Fiber** — 3D furniture configurator
- **@google/model-viewer** — Web AR viewer

## Features

- Hero video showcase
- 3D Furniture Configurator with material swatches
- Web AR viewer (place furniture in your space)
- 4-step Consultation Booking form with email confirmation
- Craft-Trace order tracking portal (real-time Supabase updates)
- Admin panel — bookings management + order stage updater

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key |
| `RESEND_API_KEY` | Resend API key |
| `RESEND_FROM_EMAIL` | Verified sender email |
| `NEXT_PUBLIC_APP_URL` | App URL (e.g. `https://your-domain.com`) |

### 3. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run migrations in order:
   - `supabase/migrations/001_create_bookings.sql`
   - `supabase/migrations/002_create_orders.sql`
   - `supabase/migrations/003_rls_policies.sql`
3. Optionally run `supabase/seed.sql` for demo orders

### 4. Run the dev server

```bash
npm run dev
```

## Deployment

Deployed on [Vercel](https://vercel.com). Add all environment variables in your Vercel project settings before deploying.

## Demo Credentials (Craft-Trace)

| Order ID | Email |
|---|---|
| `CIN-ALPHA01` | `amara@example.com` |
| `CIN-GAMMA03` | `ndeshi@example.com` |
