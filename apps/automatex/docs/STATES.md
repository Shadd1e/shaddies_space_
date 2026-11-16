# Fallback, error, loading and empty states

Every screen must handle these. Same tone everywhere: calm, plain, never blaming the user, always offering a next step. Same look: the dark starfield, one short heading, one sentence, one or two buttons. Applies to **both** the main site and the Automate-X app unless marked.

Rule of thumb: **never show a blank screen, a raw error message, a stack trace or a spinner that never ends.**

---

## 1. Whole-page states

| State | When | What the user sees | Buttons |
|---|---|---|---|
| **Page not found (404)** | Wrong or old URL with no redirect | "This page drifted out of orbit." + a line saying the link may be old | Home · Learn · Projects (main site) / Dashboard (course) |
| **Something went wrong (500 / `error.js`)** | Unexpected server or render error | "Something broke on our side, not yours. We've been notified." | Try again (re-renders) · Home |
| **Offline** | No connection when opening a page | "You're offline." Course: "Lessons you've opened recently and downloaded audio still work." | Try again · Open downloaded lessons (course) |
| **Maintenance** | Owner switches `MAINTENANCE_MODE=true` | "We're making improvements. Back shortly." + expected time if set | (none) · Status link if any |
| **JavaScript off / very old browser** | `<noscript>` | Main site content still readable (server-rendered). Course: "Automate-X needs JavaScript to save your progress." | none |

Implementation: `app/not-found.js`, `app/error.js`, `app/global-error.js` in both apps. Errors are logged server-side (e.g. Vercel logs; Sentry if added). Users never see technical details.

## 2. Connection states (course: critical; main site: forms only)

| State | Behaviour |
|---|---|
| **Connection drops while reading** | Small bar at the top: "Offline. You can keep reading." Lesson stays on screen. Progress (lesson completed, quick-check answers, interactive results) is **queued locally** and sent when back online; then the bar shows "Back online. Progress saved." for 3 seconds. |
| **Slow connection** | Skeleton placeholders (not spinners) after 300 ms. If a request takes more than 10 s: "This is taking longer than usual." + Try again. Low-data mode suggested once ("Turn on low-data mode?"). |
| **Offline lesson access** | A service worker caches the app shell, the last 5 opened lessons and any downloaded audio. Tests, exam, Coda and Try-it submission need a connection and say so clearly. |
| **Module test offline** | Answers stay on screen; Submit shows "You're offline. Your answers are kept. Submit when you're back online." Never lose answers. |
| **Final exam offline** | Designed already: clock pauses (up to 15 min total), "Your answers are safe", countdown, connection light. After 15 min: attempt saved and closed, progress kept, learner told what happens next by screen and email. |

## 3. Account and session states (course + sign-in)

| State | What the user sees |
|---|---|
| **Session expired** | "You've been signed out for safety. Sign in to continue where you left off." Unsaved work is kept locally and restored after sign-in. Returns to the same page. |
| **Wrong password / unknown email** | One generic message: "That email and password don't match." (never say which one is wrong). Link: Forgot password. |
| **Verification code wrong / expired / too many tries** | Uses the existing rules (10-min expiry, 5 tries). Clear message for each + Resend code (with countdown) + Contact help. |
| **Email not arriving** | After 60 s: "Didn't get it? Check spam, or resend." After 2 resends: Contact help. |
| **Under 16** | Kind refusal, no data stored. |
| **Rate limited** | "You've done that a lot in a short time. Please wait a few minutes." Shows when to try again. |

## 4. Course feature states

| Feature | States to design |
|---|---|
| **Dashboard** | New learner (no progress: "Your sky is waiting. Start with Lesson 1.1."), placement not done, normal, all modules done (exam unlocked), passed (certificate + reward), not passed (retake countdown). |
| **Lesson** | Loading skeleton; content missing (shouldn't happen: "This lesson is being updated" + back to module); locked lesson opened by URL ("Finish the previous module first" + link). |
| **Voice player** | Audio loading; audio not available yet ("Audio for this lesson is coming soon", Listen button hidden or disabled); audio failed to load (Try again; text stays readable); downloaded/offline badge. |
| **Coda** | Thinking; answer with sources; not covered; refused; **Coda unavailable** (AI service down or key missing: "Coda is resting right now. Try again in a few minutes, or use Contact help."); rate limited; paused during test/exam; message too long (counter turns amber at 450, blocks at 500). |
| **Try it** | Empty; draft autosaved; saving failed (kept locally: "Not saved yet, we'll keep trying"); submitted, feedback pending ("Coda is reading your work…"); feedback ready; feedback failed (submission is safe, feedback retried later). |
| **Module test** | Not unlocked; in progress; offline (above); submitted, grading; passed; not passed; server error on submit (answers kept, Try again). |
| **Exam** | Locked (with checklist of what's missing); ready (rules screen); in progress; paused; voided (after 15 min offline); time up (auto-submit); passed; not passed; retake cooldown; monthly attempts used up ("You can try again on [DATE]"). |
| **Certificate verify page** | Valid; **revoked** (clearly "No longer valid"); not found ("We couldn't find that certificate. Check the ID."). |
| **Reward code** | Active (countdown); used; expired ("This code expired on [DATE]"); invalid at checkout. |

## 5. Main-site states

| Feature | States |
|---|---|
| **Project enquiry form** | Field errors inline (never only a banner); sending; sent and stored; stored but email failed (existing logic: "Received. Our confirmation email didn't go out, but we have your details."); rate limited (5/hour); server error (details kept, Try again, or email link). |
| **Payments** (`/payment/success`) | Verifying ("Confirming your payment…"); success (what was bought + next steps); **pending** (bank transfer still processing: "We'll email you as soon as it's confirmed."); failed or cancelled ("No money was taken." + Try again); unknown reference ("We couldn't find that payment." + Contact help with the reference shown). Never show "success" before the server confirms. |
| **Product visuals** (animated) | If animation fails or motion is reduced, show the final frame (static). |
| **Images** | Fixed-size placeholders so nothing jumps; alt text always. |
| **Videos** (Learn, Playbook) | Poster image first; play on tap; if the video service fails, a short text summary and the link. |

## 6. Copy rules for all states

- Heading of 3–7 words. One sentence explaining. One clear action.
- Never "Error 500", "Oops!" or technical words. Never blame the user.
- Always say whether their work is safe: it should be in every case above.
- Same voice as the lessons: warm, plain, Nigerian English.

## 7. Testing

Phase-end checks include: airplane mode on each course screen; throttled "Slow 3G" on Dashboard and Lesson; force each API to fail (env flag `SIMULATE_FAILURES=coda,audio,submit,payment` in staging only); open old URLs; expired session mid-lesson; exam disconnect 2 min and 16 min.
