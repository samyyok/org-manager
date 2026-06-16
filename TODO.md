# TODO

## Backend Setup (do before connecting frontend to real data)

### 1. Supabase
- [ ] Create a project at https://supabase.com
- [ ] Copy `.env.local.example` → `.env.local`
- [ ] Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from Supabase → Project Settings → API
- [ ] Fill in `SUPABASE_SERVICE_ROLE_KEY` from the same page
- [ ] Fill in `DATABASE_URL` and `DIRECT_URL` from Supabase → Project Settings → Database → Connection string (use the pooler URL for `DATABASE_URL` and direct URL for `DIRECT_URL`)

### 2. Prisma
- [ ] Run `npx prisma migrate dev --name init` to push the schema to your Supabase database
- [ ] Run `npx prisma generate` to generate the Prisma client

### 3. Stripe
- [ ] Create an account at https://stripe.com
- [ ] Fill in `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` from Stripe → Developers → API keys
- [ ] Set up Stripe Connect for org payouts (Stripe → Connect)
- [ ] Set up the webhook: run `stripe listen --forward-to localhost:3000/api/stripe/webhook` locally, copy the webhook secret into `STRIPE_WEBHOOK_SECRET`

### 4. QR Secret
- [ ] Generate a random secret (min 32 chars) and fill in `QR_HMAC_SECRET`
- [ ] Example: `openssl rand -hex 32`

### 5. Supabase Auth
- [ ] Enable Email auth in Supabase → Authentication → Providers
- [ ] (Optional) Enable Google / GitHub OAuth providers
- [ ] Set Site URL in Supabase → Authentication → URL Configuration → `http://localhost:3000`
- [ ] Add `http://localhost:3000/auth/callback` to the Redirect URLs list
- [ ] Create `app/api/auth/callback/route.ts` to handle the OAuth redirect
