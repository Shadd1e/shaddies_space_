# Shaddies.Space — redesign and restructure plan

Owner: Shaddie (Co-founder & CTO, Rachwin Technologies Ltd · Lead engineer & minority shareholder, Aether Jade Innovations Limited)
Plan agreed: 16 November 2026
Design references: `docs/design/` (open the `.dc.html` files to read layout, copy and styles)

Work through the phases in §9 in order. Each phase ends with a passing `npm run build`, a commit and a short summary.

---

## 0. Don't break what exists (read before every phase)

This rework builds on the current site. These must keep working:

1. **Old links redirect, never 404.** Besides the redirects in §2, add permanent redirects for removed pages: `/cybersecurity`, `/web3/:path*` → `/learn`; `/signl/:path*` → `/` **unless the owner confirms Signl's privacy/terms pages must stay live** (an app store listing may point to them) (**Decided:** Signl pages do not need to stay live; redirect to `/`.).
2. **Payment return URLs.** Before removing `/success`, check where Flutterwave (and Selar, if used) send buyers after payment. Keep `/success` redirecting to `/payment/success` **with its query string**, and update the return URL in the provider dashboard once the new page is live.
3. **Automate-X links already sent by email or printed** must keep working after the split: redirect `/automatex/:path*`, `/verify/:path*` and `/api/automatex/unsubscribe` (with query strings) to the Automate-X domain. Issued certificate verification links must work forever.
4. **Logged-in learners.** Moving Automate-X to a subdomain logs people out once. Set the Supabase auth cookie domain to `.shaddies.space` so one login works on both. Test sign-in, password reset and email links on both domains.
5. **Database changes are additive only.** New migrations add columns and tables, with defaults. Never drop, rename or edit applied migrations. Existing discount codes (30% and 50%) stay valid under the new `percent_off` check.
6. **Course bank imports stay upserts** (the current loader updates by ID and never deletes). Never delete questions: past attempts reference them. Retire a question with a flag instead.
7. **Environment variables** are copied to the new Automate-X Vercel project before switching DNS. The Vercel cron moves with the app.
8. **Fonts:** download Asimovian and load it locally with `next/font/local` (the current CSS import from cdnfonts can disappear).
9. **Every screen handles its fallback, error, loading and empty states** as listed in `docs/STATES.md` (404, error, offline, slow, maintenance, form and payment states).
10. Switch traffic only when the new version builds, passes the checks in Phase 7, and the redirects have been tested.

## 1. What the site is

Shaddies.Space is a personal brand with two doors:

- **Learn**: free Automate-X course → paid Automation Playbook (live n8n cohort, ₦15,000, Blueprint included as a bonus).
- **Build**: Shaddie builds systems for businesses, backed by products he co-owns and runs (ShopprHQ, KippBooking, SunPay).

Positioning line: *"I build systems for businesses, and run a few of my own."*

## 2. Final site map

| Route | Page | Notes |
|---|---|---|
| `/` | Home | Design: `docs/design/Main.dc.html` |
| `/projects` | Projects (Ventures + Client work, filter) | Design: `docs/design/Projects.dc.html` |
| `/projects/[slug]` | Case study | Template: `docs/design/ProjectKipp.dc.html`. Slugs: `kippbooking`, `shopprhq`, `sunpay` |
| `/learn` | Learning hub + intro video | Spec §7.4 (not mocked yet, build in the same design language) |
| `/learn/automation-playbook` | Sales page for the Playbook + video | Spec §7.5. Replaces `/n8n` **and** `/blueprint` |
| `/build-with-me` | Project enquiry (planner + form, one flow) | Spec §7.6. `/contact` redirects here |
| `/about` | About Shaddie | Spec §7.7 |
| `/payment/success` | Generic payment confirmation | Spec §7.8. Replaces `/success` |
| `/privacy` | Privacy | Keep, update wording |

Redirects (in `next.config.mjs`, permanent): `/solutions → /projects`, `/n8n → /learn/automation-playbook`, `/blueprint → /learn/automation-playbook`, `/courses → /learn`, `/contact → /build-with-me`, `/success → /payment/success`, `/automatex/:path* → https://[AUTOMATEX_DOMAIN]/:path*` (after phase 3).

Navbar: **Projects · Learn · About** + primary button **Build with me**. Footer: Projects, Learn, About, Privacy, Substack, X, plus the "Now playing" line (§5).

## 3. Remove

Delete these (they are dead or no longer part of the brand):

- Cybersecurity: `src/app/cybersecurity/`, `src/components/HeaderBanner.js`
- Signl: `src/app/signl/` (incl. privacy, terms, SignlContent), `src/components/SignlSection.js`, `public/signl-register.html`
- Web3: `src/app/web3/` (all six pages), `src/components/Web3CoursePage.js` **[confirm with owner before deleting]**
- Unused components: `AboutSection`, `AutomateX`, `BookSection`, `Bridge`, `ContactSection`, `ProjectsSection`, `SolutionsSection`, `Testimonials`, `Cohortpopup`, `Coursepopup`, `HomeClient`, `Automatexsignup` (uses placeholder Formspree + hardcoded links), `src/legacy/`
- Old pages replaced by new ones: `src/app/solutions/`, `src/app/n8n/`, `src/app/blueprint/`, `src/app/courses/`, `src/app/contact/`, `src/app/success/` (keep redirects)
- About page content: fully replaced (it currently shows a fictional team and unverified stats; remove all of it)
- Unused packages: `@emailjs/browser`, `@react-three/fiber`, `@react-three/drei`, `@tsparticles/react`, `@tsparticles/slim`, `three-mesh-bvh`, `react-simple-typewriter`. Remove `three` too unless `FlowBackground`/`LineArt` still need it after phase 4.
- Clutter: `supabase/migrations/20261109080018_shaddies_space_main_site_foundation.zip`, `CHANGED_FILES.md`, `DELIVERY_NOTES.md`, `INTEGRATION_GUIDE.md` (merge anything still useful into README), default create-next-app README text.
- Check that `scripts/Automate-X-Course-Bank-v2.docx` is never committed (it holds answer keys; it is git-ignored, keep it that way).

## 4. Design system

**Light and dark** (owner decision, 16 Nov 2026): the site follows the device setting until the visitor uses the toggle in the navbar; the choice is remembered. First-time visitors see a one-time hint pointing to the toggle. Colours are CSS variables (`--c-*` in `globals.css`); every text colour passes 4.5:1 in both themes.

### Colours (`tailwind.config.js` → `theme.extend.colors`)

| Token | Value | Use |
|---|---|---|
| `bg` | `#050810` | page background |
| `bg-2` | `#080d1a` | alternate section background, footer |
| `surface` | `#0d1526` | cards |
| `line` | `rgba(77,121,255,0.14)` | borders, dividers |
| `line-strong` | `rgba(77,121,255,0.45)` | hover borders, outline buttons |
| `neon` | `#4d79ff` | accent, links, primary button |
| `ink` | `#e8eaf0` | headings, main text |
| `body` | `#c4c8d4` | body text |
| `soft` | `#b4b9c7` | secondary paragraphs |
| `muted` | `#8b91a3` | labels, captions (passes 4.5:1 on bg) |

Primary button: `bg-neon text-bg font-bold rounded-full` (dark text on blue; white on this blue fails contrast). Outline button: `border border-line-strong text-ink rounded-full`.

Product brand colours (used only inside product visuals and case-study headers):
- ShopprHQ: WhatsApp green `#25D366`, chat `#0b141a` / `#1f2c34` / `#005c4b`, font Plus Jakarta Sans
- SunPay: gold `#F5A623`, near-black `#070709` / `#17100A`, font Inter
- KippBooking: milk `#FAF7F0`, mint `#CFF2E3`, mint dark `#2f9e74`, text on mint `#1E6B4E`, ink `#1d2b25`, font DM Sans. No logo yet: wordmark `kipp.` + small `booking`

### Type
- Headings and body: **Syne** (already used). Labels/eyebrows/code: **Space Mono**, 11–12px, uppercase, letter-spacing 0.2em, colour `neon`.
- Logo wordmark: **Asimovian** (existing), letter-spacing 0.3em, colour `neon`.
- Load fonts with `next/font` (Google: Syne, Space Mono, Plus Jakarta Sans, Inter, DM Sans; local: Asimovian). Remove the CSS `@import` font loading.
- Scale: h1 `clamp(40px, 6vw, 76px)` tracking −0.035em · h2 `clamp(30px, 3.6vw, 44px)` tracking −0.02em · body 16–18px, line-height 1.6–1.7.

### Layout
- Container: `max-w-[1200px] mx-auto px-6`. Section padding ~96–112px top/bottom on desktop.
- Cards: `bg-surface border border-line rounded-[20px]`, padding 28–40px.
- Background: keep the starfield (`.ss-stars` in the mockups: two radial-gradient dot layers) and the existing `FlowBackground` if it performs well; otherwise use the CSS starfield only. **Done:** `FlowBackground` runs on desktop only (≥1024px, fine pointer), starts when idle; phones and tablets use the CSS starfield.

## 5. Motion (all must respect `prefers-reduced-motion`)

1. **Hero typing headline**: types "Make technology work for you." then "Learn it. Build it. Put it to work." (45ms per character, blinking blue cursor). **The subtitle and both buttons are visible immediately**, never delayed. Reserve the headline's height so nothing jumps. **Built as:** the full headline is drawn faintly (12% opacity) underneath and the typing writes over it, so it doesn't hold back Largest Contentful Paint.
2. **Hero line art**: two groups of ellipses rotating very slowly in opposite directions (140s and 190s per turn) and drifting up to ~24px away from the mouse (eased transition ~1.2s).
3. **Scroll reveal**: sections and card groups fade up 28px as they enter the viewport, once. (Built with IntersectionObserver + CSS instead of framer-motion, for performance.)
4. **Card hover**: lift 4px, soft blue glow `0 18px 48px rgba(77,121,255,.18)`, border brightens.
5. **Logo strip**: infinite horizontal marquee (40s loop, edges faded with a mask, pauses on hover).
6. **Animated product visuals** (one client component each, loop forever, pause when off-screen):
   - ShopprHQ: chat messages appear one by one (every ~1.1s): customer asks → bot sends menu → customer orders "2 jelo rice and chicken" → bot totals and upsells a drink → "Payment confirmed · Out for delivery" pill. Hold, then restart.
   - KippBooking: voice note bubble with transcript appears → agent reply → the third booking row changes to the new guest and highlights → status flips "On hold" → "Confirmed". Restart.
   - SunPay: balance counts up from ₦0 to ₦24,500.00 (ease-out), then the three activity rows fade in. Restart.
7. **"Now playing" footer line**: tiny 4-bar equaliser animation + text from `src/content/site.js` (`nowPlaying`, default "Chopin, Nocturne in E-flat, Op. 9 No. 2"). Owner edits it whenever.

## 6. Content files (`src/content/`)

- `site.js`: name, tagline, nav, footer links, socials (Substack `https://shaddies.substack.com`, X `https://x.com/shaddiesspace`), email `support@shaddies.space`, WhatsApp `[NUMBER]`, Calendly `[URL]`, `nowPlaying`.
- `projects.js`: array of projects (shape below). Ventures and client work both live here.
- `testimonials.js`
- `courses.js`: Automate-X and Automation Playbook (prices, features, bonus, cohort date, seats, video URLs).
- `logos.js`: 13 entries `{ name: '[CLIENT n]', src: '/logos/logo-n.png' }`. Files go in `public/logos/logo-1.png` … `logo-13.png` (owner will supply; render a neutral placeholder box when a file is missing). Delete the old files in `public/logos/` after the owner confirms.

Project shape:

```js
{
  slug: 'kippbooking',
  name: 'KippBooking',
  kind: 'venture',            // 'venture' | 'client'
  role: 'Co-founder & CTO',
  company: 'Rachwin Technologies Ltd',
  oneLiner: '…',
  summary: '…',               // card paragraph
  problem: ['…'],             // paragraphs
  built: ['…'],
  steps: [{ title, text }],   // how it works
  features: [{ title, text }],
  stack: ['Python', …],
  platforms: '…',
  status: '…',
  links: [{ label, href }],
  visual: 'kipp',             // 'shoppr' | 'kipp' | 'sunpay' | null
  tags: ['AI agent', …],
  testimonial: null,
}
```

## 7. Page specs and copy

All copy below is final unless marked **[PLACEHOLDER]** or **[CONFIRM]**.

### 7.1 Home (`/`): match `docs/design/Main.dc.html`

Sections in order:
1. **Hero**: typing headline (§5.1). (Owner removed the eyebrow and the credit line under the buttons.) Sub: "I build systems for businesses, and run a few of my own. Learn how I do it, or let me build yours." Buttons: "I want to learn" (primary, → `/learn`), "Build something with me" (outline, → `/build-with-me`). Line art right side.
2. **Two doors**: eyebrow "Two ways in", h2 "Learn it yourself, or have it built." Two cards:
   - DOOR 01 · LEARN: "Learn to build with automation." → Start free with the Automate-X course / Go deeper, live, in the Automation Playbook / Build real workflows, not just notes. Link "See the courses →" (`/learn`).
   - DOOR 02 · BUILD: "Bring the problem. I'll build the system." → WhatsApp, booking and payment systems / Automations that take manual work off your team / From a rough idea to a working product. Link "Start a project →" (`/build-with-me`).
3. **Systems I've built**: eyebrow "Systems I've built", h2 "Products I co-own, build and run.", link "All projects →". Three cards (ShopprHQ, KippBooking, SunPay) with animated visual, role line, name, one-liner, 3 tags, "Read the case study →".
4. **Teams I've worked with**: logo marquee (13 logos).
5. **Testimonials**: eyebrow "In their words", h2 "What working with me is like." Three quotes (§8). **No video on Home.**
6. **Ways to learn** (`id="learn"`): eyebrow "Ways to learn", h2 "Start free. Then go all the way.", sub "Learn the fundamentals at your own pace, then build real automations live with me, and leave with the tools to earn from them." Two cards: Automate-X (Free) and The Automation Playbook (₦15,000, featured, Blueprint bonus box, "Next cohort: [DATE] · [SEATS] seats").
7. **About teaser** (`id="about"`): photo placeholder "YOUR PHOTO — at the grand piano" **[PLACEHOLDER: owner photo]**. h2 "I'm Shaddie. I build systems, run companies, and teach what I use." Paragraph 1: "I co-founded Rachwin Technologies, where I'm CTO behind ShopprHQ and KippBooking. I'm also lead engineer at Aether Jade Innovations, the team behind SunPay. Based in [CITY], I've built systems for teams across fashion, logistics, hospitality and fintech." Paragraph 2: "When I'm not building, I'm at the piano. I have a genuine addiction to the grand piano, and when I'm not playing, there's usually some classical music on." Link "More about me →".
8. **Final CTA**: "Got a process that eats your time?" / "Tell me about it. If a system can fix it, I'll build it, the same way I built ShopprHQ and KippBooking." Buttons "Start a project", "Or learn to build it".
9. **Footer** with Now playing.

### 7.2 Projects (`/projects`): match `docs/design/Projects.dc.html`

Header: eyebrow "Work", h1 "Systems I've built, for my own companies and for clients.", sub "I don't just build for other people. I co-own and run the products below, so I build like the outcome is mine, because it is." Filter pills: All work / Ventures / Client work (client component, `aria-pressed`, filters `projects.js` by `kind`; reflect the filter in the URL `?filter=`).

Ventures: large alternating cards (visual + text). Client work: grid of cards with quote. Then logo marquee and CTA "Your system could be next."

### 7.3 Case studies (`/projects/[slug]`): template `docs/design/ProjectKipp.dc.html`

Generate statically from `projects.js` (`generateStaticParams`). Sections: back link, product wordmark, h1 (one-liner), meta row (Role, Company, Platforms, Status), big visual, The problem, What I built, How it works (numbered steps), What's inside (features grid), Built with (stack pills), Previous/next project, CTA. Per-page metadata + Open Graph.

**KippBooking**: copy is in the design file. Status **[CONFIRM: live / pilot]**. Promos & bonanzas feature: **[CONFIRM: not found in the backend code reviewed]**.

**ShopprHQ**
- Role: Co-founder & CTO · Rachwin Technologies Ltd · Platforms: WhatsApp + web dashboard · Status: Live · Link: https://www.shopprhq.com
- One-liner: WhatsApp commerce that sells, takes payment and arranges delivery on its own.
- Problem: Nigerian businesses sell through WhatsApp, but every order is manual. Someone answers "what do you have?", sends prices, checks payment screenshots and chases delivery. Owners become full-time typists, orders get lost when chats pile up, and sales stop the moment the phone goes quiet.
- Built: A multi-tenant platform that turns any business's WhatsApp number into a 24/7 shop. One system serves many businesses at once, and each one gets its own catalogue, branches, orders, payments and assistant personality. The ShopprHQ team onboards each business onto WhatsApp, so owners never touch the technical setup.
- Steps: Customer says hi → Bot sends the catalogue with prices → Builds the order, understands typos, suggests add-ons → Sends a payment link and confirms automatically → Arranges delivery by area and fee, owner sees it live.
- Features: Catalogue and stock that sync to WhatsApp instantly · Store assistant personality (Friendly & Casual, Professional, Warm & Enthusiastic) · Order pipeline: pending payment → pending → awaiting pickup → out for delivery → fulfilled · Multi-branch: each branch its own number, catalogue and orders · Delivery radius and fees · Payout account and daily revenue snapshots · Bulk product import · Customer records for faster repeat orders · Admin panel for merchant applications · Pricing: no setup fee, no monthly fee, under 1% per transaction.
- Results: Since launching in Q3 2026, ShopprHQ has grown steadily across Southern Nigeria, with high merchant adoption and outstanding feedback from users on the product itself.
- Stack: Python · FastAPI · Next.js · React · multi-tenant architecture

**SunPay**
- Role: Lead engineer & shareholder · Aether Jade Innovations Limited **[CONFIRM: public site says "Sun Jade Nigeria Limited"; use the correct legal name]** · Platforms: iOS, Android · Status: Early access · Link: https://www.sunpaynigeria.online
- One-liner: Everyday payments, bills and transfers in one secure app.
- Problem: Nigerians juggle bank apps, USSD codes and vendors to pay for transfers, airtime, data, electricity and cable. Every payment happens somewhere different, and fraud is a constant worry.
- Built: One codebase for iPhone and Android: a wallet funded in SunCredits (₦1 = 1 credit), transfers between users, bill payments, a tap-to-pay SunPay card, biometric login and PIN, and tiered verification (NIN/BVN) that unlocks higher limits. A fraud check marks every payment Safe, Review or Blocked before money moves. Merchants can accept SunPay too.
- Features: SunCredits wallet · Transfers by SunPay ID · Airtime, data, electricity, cable · NFC SunPay card, tap to pay · Biometric login + PIN · Tier 1 / Tier 2 verification · SunPay Secure fraud screening · Refer & earn · Merchant side. **Do not list QR Pay (currently suspended in the app) or Sun AutoWash (coming soon) as live features.**
- Stack: React Native · Expo SDK 58 · JavaScript · Python · Java

### 7.4 Learn (`/learn`)

Purpose: the single entrance to everything Shaddie teaches.
1. Hero: eyebrow "Learn", h1 "Learn to make technology work for you.", short sub, **intro video** (YouTube/Vimeo embed, lazy-loaded with a poster image; URL `[LEARN_VIDEO_URL]`, show a styled placeholder until set).
2. **Learning path** (horizontal on desktop, vertical on mobile, connected by a line): Step 1 Automate-X (Free, self-paced, no meetings) → Step 2 Automation Playbook (₦15,000, live cohort, Blueprint bonus) → Step 3 "Get featured / start earning" (capstone builds shown on `/projects`). Each card: format, length, price, who it's for, button.
3. FAQ (accordion), CTA.

Only these two courses are offered. Do not add or mention any other course, "coming soon" card or waitlist.

Remove: stock photos, the tilted caption card, the generic "how classes work" filler, duplicate buttons.

### 7.5 Automation Playbook (`/learn/automation-playbook`)

Replaces `/n8n` and `/blueprint`. Same dark design, no cream sections.
1. Hero: "The Automation Playbook", sub "Build real automations with n8n, live with me and a small cohort, then learn to sell them as a service.", price ₦15,000, "Next cohort: [DATE] · [SEATS] seats", buttons "Join the next cohort" / "See what's inside". **Sales video** right under the hero (`[PLAYBOOK_VIDEO_URL]`).
2. Taught by: short block linking Shaddie's ventures ("Taught by the builder behind ShopprHQ, KippBooking and SunPay").
3. Curriculum (8 modules, reuse current list from old `src/app/n8n/page.js`).
4. What you get: live sessions on Google Meet + recordings · capstone build reviewed live · best builds featured on Shaddies.Space · weekly office hours · lifetime community access · template library **[CONFIRM which of these the owner offers]**.
5. **Bonus: The Blueprint** (from old `src/app/blueprint/page.js`): 100 done-for-you tools (keep the category tabs), how and where to find clients, pricing and income playbook, proposal and outreach templates.
6. Automate-X graduates' discount **[CONFIRM]** (codes already generated in `ax_discount_codes`).
7. FAQ, final CTA. No fake urgency ("Easter bonus", permanent "90% off" are removed). Remove "American Automations Agency" **[CONFIRM]**.
8. One checkout provider: **Flutterwave** (owner decision, 16 Nov 2026); payment returns to `/payment/success`.

### 7.6 Build with me (`/build-with-me`)

Keep the current structure (it's the best existing page) but:
- Planner answers pre-fill the enquiry form → one flow, not two competing forms.
- Calendly and WhatsApp cards render **only** when `site.js` has values (never show "will appear here once configured").
- Add a short proof strip: "The same approach behind ShopprHQ and KippBooking" + 3 small project links.
- `/contact` redirects here; add a small "Just want to say hi? Email me" line.
- Keep the existing API route `/api/project-inquiries` and its Supabase/Brevo logic.

### 7.7 About (`/about`)

Replace entirely. Sections: hero with photo at the grand piano **[PLACEHOLDER]**, story (developer → builder-founder; Rachwin Technologies Ltd, Aether Jade Innovations Limited), what I do (build / run / teach), short timeline **[owner to supply dates]**, the piano paragraph (§7.1), testimonials, socials, CTA. No team grid, no stats unless the owner supplies real ones.

### 7.8 Payment success (`/payment/success`)

Generic for every product. Reads `?reference=` (and provider), **verifies the payment on the server** with the provider's verify API, then shows: what was bought, amount, next steps per product (Playbook: WhatsApp group link + cohort date + Blueprint download; future products as added). Failure/unknown reference → friendly message + contact link. Remove all affiliate/Signl content.

## 8. Testimonials (wording pending each client's approval)

- **Ella Damogo**, Founder, Domo Domo Delivery (automated delivery tracking system): "The tracking system solved problems I didn't even realise existed in our process. I loved our brainstorming sessions. He listened, never talked down any of my ideas even though I'm not very technical, and he delivered."
- **Jade Crane**, Buzz (social marketing app): "What stood out was the response rate. He doesn't just do the work, he recommends better ideas and new directions for the app. It's like getting an extra pair of creative eyes, and I'm grateful for that."
- **Julianna Adedayo Temiloluwa**, Founder, House of Rhema Clothing (automated social media marketing): "Easy to work with from start to finish."

## 9. Phases (run one at a time)

### Phase 1: Baseline
- [x] `npm install`, `npm run build` passes on the current code. Commit "Baseline before redesign".

### Phase 2: Remove
- [x] Everything in §3. Remove dead imports. `npm uninstall` the unused packages.
- [x] Build passes. Commit.

### Phase 3: Split out Automate-X
- [x] Create a separate Next.js app for `automatex.shaddies.space`. **Decided:** monorepo folder `apps/automatex`, domain `automatex.shaddies.space`.
- [x] Move: `src/app/automatex/**`, `src/app/verify/**`, `src/app/sign-in/**`, `src/app/api/automatex/**`, `src/app/api/auth/**`, `src/lib/automatex/`, `src/lib/supabase/*`, `src/lib/email/*`, `middleware.js`, `scripts/*` (course bank), `requirements-course.txt`, `.github/workflows/automatex-course-import.yml`, `vercel.json` cron, `src/data/automatex-preview.json`, `AUTOMATEX_SETUP.md`, the two `ax_` migrations.
- [x] Same Supabase project. One login across both domains: set `NEXT_PUBLIC_AUTH_COOKIE_DOMAIN=.shaddies.space` in production (off by default).
- [x] The main site keeps only what it needs for `/api/project-inquiries` (server Supabase admin client + Brevo).
- [x] Add the `/automatex/*` redirect. Both apps build. Commit.
- [x] Copy `docs/automatex/` into the new app's `docs/automatex/`, and `docs/automatex/CLAUDE.md` to the new app's root as `CLAUDE.md`. All further Automate-X work follows `docs/automatex/AUTOMATEX_PLAN.md`.

### Phase 4: Foundation
- [x] Tailwind tokens (§4), fonts via `next/font`, global CSS trimmed to base styles + starfield + keyframes.
- [x] `src/config/site.js`, `src/content/*` (§6).
- [x] UI components: Container, Section, Eyebrow, Button (primary/outline, renders `Link` or `a`), Card, Tag, Pill.
- [x] Layout: `app/(site)/layout.js` with Navbar (mobile menu) + Footer (Now playing). **Decided (updated):** light and dark, following the device until the visitor chooses (toggle in the navbar).
- [x] Motion helpers: `Reveal`, reduced-motion checks. **Changed in Phase 7:** `Reveal` is a small IntersectionObserver + CSS component and framer-motion was removed (largest script on the page); `usePrefersReducedMotion` is hydration-safe.
- [x] Build passes. Commit.

### Phase 5: Pages
- [x] Home (§7.1) incl. typing hero, line art, product visuals (§5.6).
- [x] Projects + case studies (§7.2, §7.3).
- [x] Learn (§7.4), Automation Playbook (§7.5).
- [x] Build with me (§7.6), About (§7.7).
- [x] Redirects (§2). Commit after each page.

### Phase 6: Payments
- [x] One provider (**Flutterwave**), server-side checkout init + webhook + verify. `/payment/success` (§7.8).
- [ ] Discount code validation for Automate-X graduates: not built, still **[CONFIRM]**.

### Phase 7: Polish
- [x] Per-page `metadata` and Open Graph images; `sitemap.js`, `robots.js`.
- [x] Replace remote Unsplash images with local optimised images (`next/image`) or remove them.
- [x] Lighthouse accessibility ≥ 95 on Home, Projects, Learn (100 on all three; Best Practices and SEO 100).
- [ ] Lighthouse performance ≥ 90: best local runs 88–94, medians 78–85 on a loaded dev machine (CLS 0, TBT ~200 ms, 107 KB shared JS). Re-check with PageSpeed Insights after deploy.
- [x] Mobile check at 390px: no horizontal scroll, menus stack, tap targets ≥ 44px.
- [x] Reduced-motion check: all animation stops.
- [x] All main-site states in `docs/STATES.md` §1, §5 and §6, with the tests in §7 (old URLs, forced failures, offline with the server down, maintenance, form errors).

## 10. Placeholders the owner will supply

Photo at the grand piano · logos 1–13 (+ names and permission) · city · WhatsApp number and Calendly link · next cohort date and seats · Learn and Playbook video URLs · KippBooking status · KippBooking "Promos and bonanzas" feature · SunPay company legal name · which Playbook extras are confirmed · Automate-X graduate discount · timeline dates (About) · client approval of testimonial wording.

**Done (18 Nov 2026):** password reset in the Automate-X app (sign-in → "Forgot password?" → emailed code → new password). Needs migration `supabase/migrations/20261118120000_password_reset_challenges.sql` applied, then a live test on both domains (§0.4).

Settled: payment provider (Flutterwave) · Automate-X domain (`automatex.shaddies.space`) · monorepo · light and dark (follows device, toggle in navbar) · Web3 pages removed · no "coming soon" cards or coding classes.

Server-only env vars still to set: `FLW_SECRET_KEY`, `FLW_WEBHOOK_HASH`, `PLAYBOOK_WHATSAPP_GROUP_URL`, `BLUEPRINT_DOWNLOAD_URL`. Apply `supabase/migrations/20261116120000_payments.sql` and `supabase/migrations/20261118120000_password_reset_challenges.sql`.
