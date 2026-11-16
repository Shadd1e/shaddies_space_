import { siteConfig } from "@/config/site";

// Plan §7.1 (Ways to learn), §7.4 (Learn), §7.5 (Automation Playbook).

export const automateX = {
  slug: "automate-x",
  name: "Automate-X",
  step: "STEP 1 · SELF-PACED",
  format: "Self-paced, online",
  price: 0,
  priceLabel: "Free",
  summary: "An introduction to automation and AI agents, written for complete beginners.",
  features: [
    "8 short modules with real scenarios",
    "Quick checks, module tests and a final exam",
    "A certificate anyone can verify online",
    "Graduates get a discount on the Playbook",
  ],
  cta: { label: "Start Automate-X free", href: siteConfig.automatexUrl },
};

export const automationPlaybook = {
  slug: "automation-playbook",
  name: "The Automation Playbook",
  step: "STEP 2 · LIVE COHORT",
  format: "Live cohort on Google Meet",
  price: 15000,
  priceLabel: "₦15,000",
  summary:
    "Build real automations with n8n, live with me and a small cohort, then learn to sell them as a service.",
  features: [
    "8 live modules, every session recorded",
    "A capstone build, reviewed live",
    "Best builds featured on this site",
    "Weekly office hours",
    "Lifetime community access",
  ],
  // Plan §7.5 "What you get". [CONFIRM which of these the owner offers]
  whatYouGet: [
    "Live sessions on Google Meet, plus recordings",
    "A capstone build, reviewed live",
    "Best builds featured on Shaddies.Space",
    "Weekly office hours",
    "Lifetime community access",
    "Template library",
  ],
  // From the previous /n8n page.
  curriculum: [
    { number: "01", title: "What is automation and why it matters now" },
    { number: "02", title: "Setting up n8n: free, fast, no code needed" },
    { number: "03", title: "Your first workflow in under 30 minutes" },
    { number: "04", title: "Connecting apps: Gmail, WhatsApp, Notion, Sheets" },
    { number: "05", title: "Triggers, conditions and logic flows" },
    { number: "06", title: "AI-powered automations with ChatGPT and Gemini" },
    { number: "07", title: "Building client-ready workflows" },
    { number: "08", title: "How to sell automation as a service" },
  ],
  bonus: {
    label: "BONUS INCLUDED",
    name: "The Blueprint",
    items: [
      "100 done-for-you automation tools",
      "How and where to find clients",
      "Pricing and income playbook",
      "Proposal and outreach templates",
    ],
  },
  cohort: {
    date: "[DATE]", // [PLACEHOLDER: owner to supply]
    seats: "[SEATS]", // [PLACEHOLDER: owner to supply]
  },
  // Automate-X graduates' discount. [CONFIRM] Codes exist in ax_discount_codes.
  graduateDiscount: null,
  videoUrl: null, // [PLACEHOLDER: PLAYBOOK_VIDEO_URL]
  videoSummary: "In short: build real n8n automations live with a small cohort, get your capstone reviewed, and learn to sell automation as a service.",
  cta: { label: "Join the next cohort", href: "/learn/automation-playbook" },
};

export const learn = {
  videoUrl: null, // [PLACEHOLDER: LEARN_VIDEO_URL]
  videoSummary: "In short: start free with Automate-X at your own pace, then build real automations live in the Automation Playbook.",

  // Learning path (plan §7.4). Each card: format, length, price, who it's for, button.
  path: [
    {
      step: "STEP 1",
      name: automateX.name,
      summary: automateX.summary,
      format: "Self-paced, online",
      length: "8 short modules",
      price: automateX.priceLabel,
      forWho: "Complete beginners curious about automation and AI agents",
      cta: automateX.cta,
    },
    {
      step: "STEP 2",
      name: automationPlaybook.name,
      summary: "Build real automations with n8n, live with me and a small cohort. The Blueprint is included as a bonus.",
      format: "Live cohort on Google Meet",
      length: "8 live modules, every session recorded",
      price: automationPlaybook.priceLabel,
      forWho: "People ready to build real workflows and sell them as a service",
      cta: { label: "See the Playbook", href: "/learn/automation-playbook" },
      featured: true,
    },
    {
      step: "STEP 3",
      name: "Get featured, start earning",
      summary: "Your capstone build is reviewed live, and the best builds are featured on Shaddies.Space.",
      format: "Capstone build",
      length: "Built during the Playbook",
      price: "Included with the Playbook",
      forWho: "Playbook graduates",
      cta: { label: "See the projects", href: "/projects" },
    },
  ],

  faq: [
    {
      q: "Do I need to know how to code?",
      a: "No. Automate-X is written for complete beginners, and the Playbook uses n8n, which is visual: if you can think through a process step by step, you can automate it.",
    },
    {
      q: "Is Automate-X really free?",
      a: "Yes. Automate-X is free and self-paced. It has quick checks, module tests and a final exam, and you get a certificate anyone can verify online.",
    },
    {
      q: "What's the difference between Automate-X and the Playbook?",
      a: "Automate-X teaches the fundamentals at your own pace. The Automation Playbook is a live cohort where you build real automations with n8n, have your capstone reviewed live, and learn to sell automation as a service.",
    },
    {
      q: "Should I do Automate-X first?",
      a: "It's the best place to start if automation is new to you, and graduates get a discount on the Playbook. If you already know the basics, you can join the Playbook directly.",
    },
    {
      q: "When does the next cohort start?",
      a: `The next cohort starts ${automationPlaybook.cohort.date}, with ${automationPlaybook.cohort.seats} seats.`,
    },
  ],
};

export const playbookFaq = [
  {
    q: "How do the live sessions work?",
    a: "Every session is live on Google Meet, so you can ask questions and get answers in real time. Each one is recorded, so you can catch up if you miss it.",
  },
  {
    q: "Do I need any experience?",
    a: "No coding is needed. n8n is visual, and the course starts from the basics. Doing Automate-X first helps, and graduates get a discount.",
  },
  {
    q: "What is the Blueprint?",
    a: "A bonus included with the Playbook: 100 done-for-you automation tools, how and where to find clients, a pricing and income playbook, and proposal and outreach templates.",
  },
  {
    q: "How much does it cost?",
    a: `${automationPlaybook.priceLabel} for the cohort, with the Blueprint included.`,
  },
  {
    q: "When does the next cohort start?",
    a: `The next cohort starts ${automationPlaybook.cohort.date}, with ${automationPlaybook.cohort.seats} seats.`,
  },
];

export const courses = [automateX, automationPlaybook];
