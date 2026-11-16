# Automate-X design references

Approved course screens (mockup format: `<x-dc>`, `<sc-if>`, `<sc-for>`, `<dc-import>`, `{{holes}}`, a `DCLogic` class). Read them for layout, copy, colours, spacing and motion; rebuild as React components with Tailwind.

| File | Screen |
|---|---|
| `Main.dc.html` | Dashboard (desktop) |
| `Lesson.dc.html` | Lesson: every section type, interactive pieces, voice player, Ask Coda panel |
| `Test.dc.html` | Module test, one question at a time, pass celebration |
| `Exam.dc.html` | Final exam room (Tweak `connection` shows the paused state) |
| `Result.dc.html` | Result, certificate with constellation seal, reward, What's next (Tweak `outcome`) |
| `TryIt.dc.html` | Try-it workspace and Coda feedback |
| `PhoneDashboard.dc.html`, `PhoneLesson.dc.html`, `PhoneAsk.dc.html`, `PhoneTest.dc.html`, `PhoneResult.dc.html` | Phone versions (390 × 844) |
| `Constellation.dc.html` | The 8 module star patterns (`module` 1–8, `mode` lit/current/dim): copy the coordinates exactly |
| `StarMap.dc.html` | Course star map (horizontal and vertical) |
| `CodaOrb.dc.html` | Coda's orb (idle / thinking / speaking) |

The keyframes used by the child components (`ax-breathe`, `ax-spin`, `ax-ripple`, `ax-pulse-ring`, `ax-draw`, `ax-burst`, `ax-fall`, `ax-wave`) are defined in the `<style>` blocks of `Main`, `Lesson`, `Test`, `Result` and the phone files. In the app, put them in one global stylesheet.

Sample people and numbers in the mockups (Tolu, 82%, PLAYBOOK-TOLU-30, AX-2026-4F7K2Q) are illustrative only.
