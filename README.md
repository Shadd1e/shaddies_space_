# Shaddies.Space

Personal site for Shaddie: learn automation, or have a system built. Next.js 14 (App Router), JavaScript, Tailwind CSS, Supabase, Brevo.

This repo holds two apps:

- **Main site** (repo root) → `shaddies.space`
- **Automate-X course** (`apps/automatex`) → `automatex.shaddies.space`. Setup: [`apps/automatex/README.md`](./apps/automatex/README.md)

The site is being reworked. The plan is in [`docs/REDESIGN_PLAN.md`](./docs/REDESIGN_PLAN.md) and the working rules are in [`CLAUDE.md`](./CLAUDE.md).

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm run lint
```

## Environment variables

Set these in `.env.local` locally and in the hosting provider's server environment. Never commit `.env.local`, and never put a server-only key in a `NEXT_PUBLIC_` variable.

| Variable | Notes |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://sgimgcpmijutzlgbbwkp.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only |
| `EMAIL_VERIFICATION_SECRET` | Server only, at least 32 random characters (hashes enquiry IPs) |
| `BREVO_API_KEY` | Server only |
| `BREVO_SENDER_EMAIL` | An address/domain verified in Brevo |
| `BREVO_SENDER_NAME` | e.g. `Shaddies.Space` |
| `PROJECT_ENQUIRY_TO` | Optional, defaults to `support@shaddies.space` |
| `DEEPSEEK_API_KEY` / `DEEPSEEK_MODEL` | Server only; project planner (`/api/project-planner`). Model defaults to `deepseek-chat` |
| `NEXT_PUBLIC_CALENDLY_URL` | Optional |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional; international digits only, no `+` |
| `NEXT_PUBLIC_SITE_URL` | e.g. `https://shaddies.space` |
| `NEXT_PUBLIC_AUTOMATEX_URL` | Optional, defaults to `https://automatex.shaddies.space` |
| `FLW_SECRET_KEY` | Server only. Flutterwave secret key |
| `FLW_WEBHOOK_HASH` | Server only. Same value as the webhook "Secret hash" in Flutterwave |
| `PLAYBOOK_WHATSAPP_GROUP_URL` / `BLUEPRINT_DOWNLOAD_URL` | Server only. Shown after a verified Playbook payment |
| `MAINTENANCE_MODE` / `MAINTENANCE_UNTIL` | `true` shows the maintenance page on every route (503); optional expected time |
| `SIMULATE_FAILURES` | Staging only: `submit,payment` forces those to fail, to test error states |

Automate-X has its own variables in `apps/automatex/.env.example`.

## Supabase

Project `sgimgcpmijutzlgbbwkp` (EU Central). Main-site migrations in `supabase/migrations/` are already applied: **do not re-run them.**

- `public.profiles`: linked to `auth.users`.
- `public.project_inquiries`: private enquiry submissions, written by the server-only admin client with an atomic 5-per-IP-per-hour limit (IPs stored hashed).
- `public.email_verification_challenges`: HMAC-hashed, single-use, 10-minute registration codes. Direct access denied to `anon`/`authenticated`.
- `ax_*` tables: Automate-X course. Migrations live in `apps/automatex/supabase/migrations/`; apply only by following its README.

## Main flows

- `/build-with-me`: project planner (`/api/project-planner`, DeepSeek on the server; shows an honest "not connected" state without a key) and enquiry form (`/api/project-inquiries` → Supabase + Brevo notification and acknowledgement).
- `/automatex/*`, `/sign-in`, `/verify/*`: permanently redirect to `automatex.shaddies.space` (sign-in, registration and the course all live there now).

## Payments (Flutterwave)

1. Playbook "Join the next cohort" → `POST /api/checkout` creates a Flutterwave Standard payment link (price from `src/content/courses.js`, never from the browser).
2. Flutterwave redirects to `/payment/success`, which verifies the transaction with Flutterwave's API on the server (status, our `tx_ref`, currency, amount) before showing anything.
3. Flutterwave also calls `POST /api/payments/flutterwave/webhook` (checked with the `verif-hash` header, then re-verified via the API).
4. Each verified payment is saved once in `public.payments` (migration `supabase/migrations/20261116120000_payments.sql`); the first save sends the confirmation email via Brevo.

Setup: apply the payments migration, set the env vars above, and in the Flutterwave dashboard set the webhook URL to `https://shaddies.space/api/payments/flutterwave/webhook` with the same secret hash.

## Page states (docs/STATES.md)

- 404 (`src/app/not-found.js`), error (`error.js`, `global-error.js`), maintenance (`/maintenance` via `src/middleware.js`).
- Offline: `public/sw.js` only serves `public/offline.html` when a page can't load; it caches nothing else.
- Payments: verifying, success, pending, failed/cancelled, unknown reference, and older Flutterwave payment links.
- Enquiry form: inline field errors, sending, slow (>10 s), sent, stored-but-email-failed, rate limited, server error and offline (details always kept).

## Before launch (owner)

- Configure Brevo (API key, verified sender/domain and its DNS records) and test enquiry and registration emails end to end.
- Have the privacy page reviewed (legal identity, jurisdiction, retention, providers).
- Confirm business name and certificate branding.
- `apps/automatex/scripts/Automate-X-Course-Bank-v2.docx` and the generated `automatex-course-bank.json` hold answer keys. They are git-ignored; keep it that way.
