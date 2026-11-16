# Automate-X app: instructions for Claude Code

Copy this file to the **root of the Automate-X app** as `CLAUDE.md` (after the app is split out of the main site).

The plan is `docs/automatex/AUTOMATEX_PLAN.md`. Read it, `docs/automatex/BANK_FORMAT.md` and the design README before changing anything. Work **one phase at a time**, then stop and summarise.

## Ground rules

- Next.js App Router, Supabase (same project as the main site, `ax_*` tables), Tailwind only, Brevo for email, DeepSeek for Coda, Azure Speech for voices.
- **The server decides everything that matters:** grading, timers, unlocks, rewards, certificates. The browser never receives correct answers or exam pools before submission.
- **Never commit** `scripts/Automate-X-Course-Bank-*.docx` or `scripts/automatex-course-bank.json` (answer keys). Check `.gitignore` before every commit.
- Lessons live in `content/lessons/M*.md` and load with `npm run content:build`. Never hard-code lesson text in components.
- Coda must follow §7 of the plan exactly. Never give Coda access to `ax_questions`, exam data or any tool. If a change touches Coda, run the red-team and accuracy suites.
- New database changes go in **new** migration files. Never edit an applied migration.
- Secrets only in env vars on the server and CI (`SUPABASE_SERVICE_ROLE_KEY`, `DEEPSEEK_API_KEY`, `AZURE_SPEECH_KEY`, `BREVO_API_KEY`, `CRON_SECRET`). Nothing secret gets a `NEXT_PUBLIC_` prefix.
- Mobile first: check every screen at 390 px. Tap targets ≥ 44 px. Every animation respects `prefers-reduced-motion` and the low-data setting.
- Accessibility: real buttons, links and labels; 4.5:1 text contrast; interactive pieces usable by keyboard and screen reader.
- Design references in `docs/automatex/design/` are mockups. Match their layout, copy, colours and motion, but rebuild them as React components. Don't copy the mockup runtime.
- Every screen handles its states from `docs/STATES.md`: loading, empty, offline, error. Never a blank screen, raw error or endless spinner. Learners' work is never lost.
- Never invent statistics, testimonials or product facts. Product facts in lessons come only from the lesson files.
- `npm run build` and `npm run lint` pass at the end of each phase; commit with a clear message.
