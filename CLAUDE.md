# Shaddies.Space — instructions for Claude Code

This repo is being reworked. The full plan lives in `docs/REDESIGN_PLAN.md`. Read it before changing anything, and work **one phase at a time**. Stop at the end of each phase and summarise what changed.

## Ground rules

- Next.js App Router, JavaScript for now (TypeScript is a later, separate phase only if the owner asks).
- **One styling system: Tailwind.** Colours, fonts and radii come from the theme tokens in `tailwind.config.js` (see plan §4). No new inline `style={{…}}` blocks; replace old ones as you touch files.
- Shared layout lives in route-group layouts (`app/(site)/layout.js`). Never import `Navbar` or `Footer` inside a page.
- Reusable UI goes in `src/components/ui/` (Button, Card, Section, Container, Eyebrow, Tag, Pill). Page sections go in `src/components/sections/`.
- Content (projects, courses, testimonials, nav links, contact details, prices) lives in `src/content/*.js`, never hard-coded in pages.
- One config file for site-wide values: `src/config/site.js` (URLs, WhatsApp, email, socials, payment links). Secrets only in env vars.
- Marketing pages are **server components**. Only interactive pieces (typing headline, filters, animated product visuals, forms) are client components.
- Respect `prefers-reduced-motion` for every animation.
- Accessibility: real `<button>`/`<a>`, labels on inputs, alt text, 4.5:1 text contrast, 44px touch targets.
- Never invent numbers, testimonials, team members or client names. Missing facts stay as clearly marked `[PLACEHOLDER]` values in `src/content/`.
- The files in `docs/design/` are **design references** (HTML mockups). Match their layout, copy, colours and motion. Do not copy their runtime (`support.js`, `x-dc`, `sc-if`, `DCLogic`) into the app.
- Every page handles its states from `docs/STATES.md` (404, error, loading, offline, form and payment states).
- Run `npm run build` and `npm run lint` at the end of every phase; fix what breaks before moving on.
- Commit at the end of each phase with a clear message.
