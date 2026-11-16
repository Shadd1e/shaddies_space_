# Design references

These are the approved mockups, exported from the design canvas.

| File | What it is |
|---|---|
| `Main.dc.html` | Home page |
| `Projects.dc.html` | Projects page (with working filter) |
| `ProjectKipp.dc.html` | Case-study template, filled in for KippBooking |
| `ShopprArt.dc.html`, `KippArt.dc.html`, `SunpayArt.dc.html` | Animated product visuals used on the pages above |

They are written in a mockup format (`<x-dc>`, `<sc-if>`, `<sc-for>`, `<dc-import>`, `{{holes}}`, a `DCLogic` class).
Read them for layout, copy, colours, spacing and motion. Rebuild them as normal React/Next.js components with Tailwind. Do not copy the mockup runtime into the app.

`<dc-import name="ShopprArt">` means "render the ShopprHQ product visual component here".
Classes such as `ss-card`, `ss-reveal`, `ss-orbit-a`, `ss-track`, `ss-eq` are defined in each file's `<style>` block and are described in REDESIGN_PLAN.md §5.
