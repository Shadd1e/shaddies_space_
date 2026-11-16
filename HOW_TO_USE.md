# How to hand this to Claude Code

## 1. Put the files in your project

Unzip this folder and copy its contents into the **root** of your Shaddies.Space project (the folder with `package.json`):

```
your-project/
├── CLAUDE.md                ← Claude Code reads this automatically
├── docs/
│   ├── REDESIGN_PLAN.md     ← the full plan, phases and copy
│   └── design/              ← the mockups (Home, Projects, KippBooking case study, product visuals)
└── … your existing code
```

If your project already has a `CLAUDE.md`, paste this one's contents at the top of it.

Make sure the project is in Git and everything is committed first, so every phase can be undone.

## 2. Open Claude Code in the project folder

```
cd your-project
claude
```

## 3. Run one phase at a time

Paste these prompts one by one. Check the result (run `npm run dev`, look at the site) before moving to the next.

**Phase 1**
> Read CLAUDE.md and docs/REDESIGN_PLAN.md fully. Then do Phase 1 only. Stop and summarise.

**Phase 2**
> Do Phase 2 of docs/REDESIGN_PLAN.md. Before deleting the Web3 pages, ask me to confirm. Stop and summarise.

**Phase 3**
> Do Phase 3 of the plan: split Automate-X into its own app. Ask me any [CONFIRM] questions in that phase before starting. Stop and summarise.

**Phase 4**
> Do Phase 4 of the plan: the foundation. Stop and summarise.

**Phase 5** (one page per prompt works best)
> Do Phase 5 for the Home page only. Match docs/design/Main.dc.html for layout, copy and motion. Stop and summarise.

> Now the Projects page and the case-study pages, matching docs/design/Projects.dc.html and docs/design/ProjectKipp.dc.html.

> Now the Learn page and the Automation Playbook page (§7.4 and §7.5).

> Now Build with me and About (§7.6 and §7.7), then add the redirects.

**Phase 6**
> Do Phase 6 of the plan using [Paystack/Flutterwave]. Stop and summarise.

**Phase 7**
> Do Phase 7 of the plan. Show me the Lighthouse results.

## 4. When you have the missing pieces

Drop files in, then tell Claude Code, for example:

> I've added public/logos/logo-1.png to logo-13.png. The names are: … Update src/content/logos.js.

> Here's my photo at public/images/shaddie-piano.jpg. Use it on Home and About.

> The Learn video is https://youtu.be/… and the Playbook video is https://youtu.be/… Update src/content/courses.js.

All placeholders are listed at the end of docs/REDESIGN_PLAN.md (§10).

## Tips

- If Claude Code drifts from the design, say: "Compare your result with docs/design/Main.dc.html and fix the differences."
- If a phase gets messy: `git reset --hard` back to the last commit and run the phase again.
- Keep secrets (Supabase service key, Brevo, Paystack) in `.env.local` and Vercel settings only, never in chat or code.
