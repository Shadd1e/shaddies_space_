# Shaddies.Space

Personal site for Shaddie: learn automation, or have a system built. Next.js 14 (App Router), JavaScript, Tailwind CSS, Supabase, Brevo.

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
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | The project's publishable key (name kept for compatibility) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only |
| `EMAIL_VERIFICATION_SECRET` | Server only, at least 32 random characters |
| `BREVO_API_KEY` | Server only |
| `BREVO_SENDER_EMAIL` | An address/domain verified in Brevo |
| `BREVO_SENDER_NAME` | e.g. `Shaddies.Space` |
| `PROJECT_ENQUIRY_TO` | Optional, defaults to `support@shaddies.space` |
| `DEEPSEEK_API_KEY` / `DEEPSEEK_MODEL` | Server only; project planner (`/api/project-planner`). Model defaults to `deepseek-chat` |
| `NEXT_PUBLIC_CALENDLY_URL` | Optional |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional; international digits only, no `+` |
| `NEXT_PUBLIC_SITE_URL` | e.g. `https://shaddies.space` |

Automate-X needs extra variables; see [`AUTOMATEX_SETUP.md`](./AUTOMATEX_SETUP.md).

## Supabase

Project `sgimgcpmijutzlgbbwkp` (EU Central). Main-site migrations in `supabase/migrations/` are already applied: **do not re-run them.**

- `public.profiles`: linked to `auth.users`.
- `public.project_inquiries`: private enquiry submissions, written by the server-only admin client with an atomic 5-per-IP-per-hour limit (IPs stored hashed).
- `public.email_verification_challenges`: HMAC-hashed, single-use, 10-minute registration codes. Direct access denied to `anon`/`authenticated`.
- `ax_*` tables: Automate-X course. Apply only by following `AUTOMATEX_SETUP.md`.

## Main flows

- `/build-with-me`: project planner (`/api/project-planner`, DeepSeek on the server; shows an honest "not connected" state without a key) and enquiry form (`/api/project-inquiries` → Supabase + Brevo notification and acknowledgement).
- `/sign-in`: email/password sign-in; registration uses a custom 6-digit code sent with Brevo (`/api/auth/register/*`), then creates a confirmed Supabase user.
- `/automatex/*`, `/verify/*`, `/api/automatex/*`: Automate-X course (moving to its own app in Phase 3 of the plan).

## Before launch (owner)

- Configure Brevo (API key, verified sender/domain and its DNS records) and test enquiry and registration emails end to end.
- Have the privacy page reviewed (legal identity, jurisdiction, retention, providers).
- Confirm business name and certificate branding.
- `scripts/Automate-X-Course-Bank-v2.docx` and the generated `scripts/automatex-course-bank.json` hold answer keys. They are git-ignored; keep it that way.
