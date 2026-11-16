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
  cta: { label: "Join the next cohort", href: "/learn/automation-playbook" },
};

export const learn = {
  videoUrl: null, // [PLACEHOLDER: LEARN_VIDEO_URL]
};

export const courses = [automateX, automationPlaybook];
