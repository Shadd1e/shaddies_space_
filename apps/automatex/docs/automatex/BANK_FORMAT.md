# Automate-X course bank: format guide

The course content is split in two:

| Part | Where it lives | Public? | Who edits it |
|---|---|---|---|
| **Lessons**: text, stories, interactive pieces, Try-it tasks | `content/lessons/M1.md` … `M8.md` inside the Automate-X project | Yes, safe in Git | Owner (and Claude, as drafts) |
| **Questions**: module tests, scenarios, final exam, placement, with answer keys | `scripts/Automate-X-Course-Bank-v3.docx` (private) | **No: never committed** | Owner only |

The lesson files are plain Markdown with small YAML blocks for the structured parts. A build script validates them and loads them into the database. If a file breaks a rule, the script stops and names the line, and nothing is loaded.

---

## Part 1: Lesson files (`content/lessons/M<n>.md`)

One file per module. Every new section is **optional** except the lesson text and quick check, so a short lesson still loads.

### 1. Module header (YAML front matter, top of the file)

```yaml
---
module: M1
title: Ideas are cheap, shipping is the product
summary: Explain why delivery matters more than ideas, tell automation from an AI agent, and describe what a customer is really paying for.
constellation: 1            # 1–8, which star pattern (see design)
badge: Shipper              # badge name shown when the module is passed
pass_message: Module 1 done. You now see the difference between having an idea and delivering a solution, and that is the whole game.
fail_message: Not there yet, and that's fine. Read the explanations, then try again when you're ready.
---
```

### 2. Lessons

Each lesson starts with a level-1 heading: `# M1-L1 · The idea trap`. IDs follow `M<1-8>-L<1-5>`, five per module, in order.

Inside a lesson, use these level-2 headings. **Order on the page = order in the file**, so interactive pieces can sit between sections.

| Heading | What it is | Voice |
|---|---|---|
| `## Story: <title>` | Short scenario. The **last paragraph must start with** `**Lesson:**`: that's the lesson in the story. | Abeo |
| `## Explained` | **Required.** The main lesson text, in Markdown. Lists and bold are fine; no images or links. May appear more than once, so an interactive piece can sit in the middle. | Ezinne |
| `## Picture it: <title>` | An everyday comparison. Optional first line `figure: <id>` picks a drawing from the design set. | Ezinne |
| `## Real world (<product>): <title>` | How this showed up in a real product. `<product>` is `shopprhq`, `kippbooking` or `sunpay`; it sets the card colours. | Ezinne |
| `## In simple terms` | **One** sentence or two, the line to remember. | Ezinne |
| `## Quick check` | **Required.** A YAML block (below). | — |
| `## Go deeper` | Optional extra. Folded by default. May mention the Automation Playbook by name. | Ezinne |
| `## Interact: <type>` | An interactive piece, with a YAML block (below). | — |

Reading time is **calculated** (spoken words ÷ 180, rounded up). Don't type it.

### 3. Quick check

````markdown
## Quick check
```yaml
prompt: What is the main difference between an agent and plain automation?
options:
  A: Agents need no setup
  B: Agents choose their own steps toward a goal
  C: Agents never make mistakes
  D: Agents are always cheaper
answer: B
explanation: Choosing its own steps is the defining feature of an agent.
```
````

### 4. Interactive pieces

All interactive pieces are optional. Use at most three per lesson.

**`choice`: What would you do?** (usually straight after a story)
````markdown
## Interact: choice
```yaml
prompt: You run this shop. What do you change?
options:
  - text: Add more keywords like "cancel" and "never came"
    feedback: That patches this case, but customers will find a hundred new ways to say it.
  - text: Let something read what the customer actually means
    feedback: Yes. That's the job of an AI agent.
    best: true
```
````

**`predict`: guess, then reveal**
````markdown
## Interact: predict
```yaml
prompt: Agents are powerful. What do you think they cost you?
reveal:
  - They can misunderstand what someone meant.
  - They can take a wrong step, confidently.
  - They usually cost more to run.
```
````

**`sort`: put items into groups** (2–3 buckets, 4–8 items)
````markdown
## Interact: sort
```yaml
prompt: Automation or agent?
buckets: [Automation, Agent]
items:
  - text: Send the same fee reminder on the 1st of every month
    bucket: Automation
  - text: Read a voice note and recommend the right room
    bucket: Agent
success: All right. You can tell them apart.
```
````

**`order`: arrange steps** (3–7 steps, written in the correct order; the app shuffles them)
````markdown
## Interact: order
```yaml
prompt: Put the agent loop in order.
steps: [Read the goal, Decide the next step, Use a tool, Check the result, Repeat or finish]
```
````

**`spot`: tap the mistake** (3–8 lines; mark the wrong ones)
````markdown
## Interact: spot
```yaml
prompt: Tap the two security mistakes in this setup.
lines:
  - text: The payment key is written inside the web page's code.
    wrong: true
    why: Anyone can read a web page's code. Keys belong on the server.
  - text: Only admins can see the orders list.
  - text: Passwords are stored as plain text.
    wrong: true
    why: Passwords must be stored hashed, never as plain text.
```
````

**`calc`: a small calculator** (built-in presets only; no formulas in content)
````markdown
## Interact: calc
```yaml
preset: time-saved          # minutes × times a day × days a week → hours a week and ₦ a month
prompt: What does one repeated task really cost?
defaults: { minutes: 10, times_per_day: 12, days_per_week: 6, naira_per_hour: 1500 }
```
````

### 5. Try it (one per module, at the end of the file)

````markdown
# Try it · M1 · Write a problem statement for a real business
```yaml
minutes: 20
required: false            # true only for M8 (the capstone proposal)
tools: none
intro: |
  Pick a real business you know: a shop on your street, a relative's business, a salon you visit.
  Talk to the owner for five minutes if you can, or just observe. Then fill this in.
fields:
  - label: The business
    hint: What is it, and who runs it?
  - label: The repeated task
    hint: One task someone does again and again
rubric:                    # what Coda checks when giving feedback
  - Names a real, specific business
  - The task is repeated and predictable
  - Frequency and time are given as numbers
  - The cost to the owner is concrete (time, money, mistakes, missed customers)
  - The "fixed" answer describes the owner's day, not a tool
lessons: [M1-L1, M1-L2, M1-L3]   # Coda cites these in its feedback
```
````

### 6. Writing style (applies to every lesson)

- Write to "you". Short sentences. One idea per paragraph.
- Plain English first. Introduce a technical word only after the idea is clear, and explain it in the same sentence.
- Nigerian settings, names and money (naira). Recurring characters: **Tola** and **Kunle** (from Module 1).
- Warm, never preachy. A wrong answer is "not quite" or "not there yet".
- "Real world" sections use only true, approved facts about ShopprHQ, KippBooking and SunPay. **Never** mention SunPay's QR Pay (suspended) or Sun AutoWash (not live) as working features.
- Target length: 450–900 spoken words per lesson (about 3–5 minutes).

---

## Part 2: Question bank (private Word file)

Keep the existing Word structure and tables. Changes from v2 → v3:

1. **Add a last column `Lesson`** to the module-question table and the exam table: the lesson ID the explanation should link to (e.g. `M1-L4`).
2. **More questions:**
   - module questions per module: **20 standard + 10 scenario** (IDs `M1-Q01…Q20`, `M1-S01…S10`)
   - final exam pool: **120** (`X-001…X-120`), at least 12 per module
   - placement: unchanged (10)
3. **Better explanations:** 1–2 full sentences (15–40 words) saying *why* the answer is right.
4. **Better wrong options:** believable, same topic, **similar length to the correct answer**. No joke options.

The extractor must validate (and refuse to write anything if these fail):
- counts are **at least** the numbers above (not exactly), and every `Lesson` value is a real lesson ID
- no exam prompt duplicates a module prompt (existing rule)
- **length balance:** the correct option is the longest option in **no more than 35%** of questions. The script prints the offending IDs.
- correct letters spread: no single letter is correct in more than 35% of questions
- explanation length 8–60 words

The generated JSON with answers stays git-ignored (`scripts/automatex-course-bank.json`), exactly as now.
