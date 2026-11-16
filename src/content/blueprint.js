// The Blueprint: bonus included with the Automation Playbook (plan §7.5).
// Tool categories and client sources come from the previous /blueprint page.
// Each category lists a sample; all 100 tools come with the Blueprint.

export const blueprint = {
  name: "The Blueprint",
  intro:
    "Everything you need to turn automation skills into paid work: done-for-you tools, where to find clients, how to price, and the templates to win the job.",
  includes: [
    { title: "100 done-for-you tools", text: "Pre-built automation tools across lead generation, client management, finance, content and productivity, ready to deploy or adapt." },
    { title: "How and where to find clients", text: "The channels to use and how to pitch a problem-solution offer that wins automation work." },
    { title: "Pricing and income playbook", text: "Pricing structures and service packages for turning automation into recurring revenue." },
    { title: "Proposal and outreach templates", text: "Proposal templates, client email scripts and onboarding docs, so you look professional from day one." },
  ],
  toolCategories: [
    {
      "id": "lead-generation",
      "category": "Lead Generation",
      "tools": [
        "Auto-qualify leads from contact forms",
        "Scrape and enrich LinkedIn leads automatically",
        "Send personalised cold outreach via email",
        "Track open rates and follow up on clicks",
        "Auto-notify when a hot lead visits your site",
        "Build a lead database from Instagram comments",
        "Sync new leads from ads directly to your CRM",
        "Auto-create prospect profiles from business cards",
        "Run A/B test sequences and log results",
        "Weekly lead pipeline report sent to WhatsApp"
      ]
    },
    {
      "id": "client-management",
      "category": "Client Management",
      "tools": [
        "Auto-send onboarding checklist after payment",
        "Monthly client health score report",
        "Escalate unresponsive clients to Slack",
        "Auto-log every call and meeting to CRM",
        "Send birthday messages to clients on autopilot",
        "Weekly client status update digest",
        "Flag contracts expiring within 30 days",
        "Auto-generate project briefs from intake forms",
        "Sync client notes across Notion, Gmail, WhatsApp",
        "NPS survey triggered 30 days after project close"
      ]
    },
    {
      "id": "revenue-and-finance",
      "category": "Revenue & Finance",
      "tools": [
        "Auto-send invoice on project completion",
        "Chase overdue invoices with polite reminders",
        "Weekly revenue summary to your email",
        "Alert when monthly spend exceeds budget",
        "Auto-categorise transactions from bank statements",
        "Generate monthly P&L report automatically",
        "Log expenses from WhatsApp receipt photos",
        "Auto-reconcile payments against invoices",
        "End-of-month tax summary for your accountant",
        "Forecast cash flow from pipeline data"
      ]
    },
    {
      "id": "content-and-social",
      "category": "Content & Social",
      "tools": [
        "Auto-post approved content across all platforms",
        "Repurpose blog posts into Twitter/X threads",
        "Monitor brand mentions and alert you instantly",
        "Schedule a week of content in one click",
        "Auto-reply to common DM questions",
        "Turn YouTube videos into LinkedIn posts",
        "Save viral posts from competitors to swipe file",
        "Auto-generate captions from product images",
        "Monthly social media performance digest",
        "Convert newsletters into social micro-content"
      ]
    },
    {
      "id": "productivity",
      "category": "Productivity",
      "tools": [
        "Daily task briefing sent to your phone every morning",
        "Auto-summarise long emails into 3 bullet points",
        "Create Notion task from any starred Gmail",
        "Weekly personal performance report",
        "Auto-block focus time on Google Calendar",
        "Meeting notes transcribed and saved automatically",
        "AI-written daily to-do list from your calendar",
        "End-of-day summary of everything you completed",
        "Reminder system for unread messages after 24hrs",
        "Auto-organise files by type, date and project"
      ]
    }
  ],
  clientSources: [
    {
      "title": "LinkedIn",
      "text": "Search for ops managers, agency founders, and e-commerce owners posting about manual work pains. DM them with a specific problem-solution hook."
    },
    {
      "title": "WhatsApp Groups",
      "text": "Business, tech, and entrepreneur groups are full of people who need automation. Be helpful first. Clients follow naturally."
    },
    {
      "title": "Upwork & Remote OK",
      "text": "International clients look for automation help here. Learn how to position your profile to win the work."
    },
    {
      "title": "Local Businesses",
      "text": "Restaurants, real estate agents, clinics, and logistics firms all have repetitive processes. Walk in with a problem-solution pitch."
    },
    {
      "title": "Referrals",
      "text": "Your first clients can refer your next ones. Learn how to build referrals into every project handoff."
    },
    {
      "title": "Cold Email",
      "text": "Targeted, personalised cold email campaigns, with swipe-file templates included."
    }
  ],
};
