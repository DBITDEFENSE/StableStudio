# Doppel Marketing + Intake Portal

Production-ready marketing site and onboarding intake wizard for Doppel.

## Features
- Futuristic marketing website with animated hero background
- Pricing page with usage estimator driven by config
- Multi-step intake wizard with autosave
- Supabase-backed intake submissions + admin view
- Akool client stub + usage estimator utility

## Local development

```bash
cd apps/doppel
yarn install

yarn dev
```

The app runs at `http://localhost:3000`.

## Environment variables

Create a `.env.local` file in `apps/doppel` with:

```bash
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
ADMIN_PASSWORD="set-a-password"
AKOOL_API_KEY="your-akool-api-key"
AKOOL_BASE_URL="https://api.akool.com/v1"
```

## Supabase table

Create an `intake_submissions` table with columns:
- `id` uuid (primary key)
- `created_at` timestamp (default now())
- `status` text
- `payload` jsonb

## Tests

```bash
yarn test
```
