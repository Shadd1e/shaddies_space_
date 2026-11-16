// Site-wide values: URLs, contact details, socials, payment links.
// Secrets never go here; they live in env vars on the server.
// Anything set to null is not configured yet, and the UI must hide it.

const trim = (url) => url.replace(/\/$/, "");

export const siteConfig = {
  url: trim(process.env.NEXT_PUBLIC_SITE_URL || "https://shaddies.space"),
  automatexUrl: trim(process.env.NEXT_PUBLIC_AUTOMATEX_URL || "https://automatex.shaddies.space"),

  email: "support@shaddies.space",
  // International digits only, no "+". [PLACEHOLDER: owner to supply]
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || null,
  // [PLACEHOLDER: owner to supply]
  calendly: process.env.NEXT_PUBLIC_CALENDLY_URL || null,

  socials: [
    { label: "Substack", href: "https://shaddies.substack.com" },
    { label: "X", href: "https://x.com/shaddiesspace" },
  ],

  // Checkout links are added in Phase 6 once the payment provider is confirmed.
  payments: {
    provider: null, // [CONFIRM: "paystack" | "flutterwave"]
  },
};

export const whatsappLink = (text) =>
  siteConfig.whatsapp
    ? `https://wa.me/${siteConfig.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`
    : null;
