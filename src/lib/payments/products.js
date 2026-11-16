import "server-only";
import { automationPlaybook } from "@/content/courses";

/**
 * Products that can be bought. Prices come from src/content (never from the
 * browser). Private delivery links (group invite, downloads) are server-only
 * env vars and are shown only after a payment is verified.
 */
const products = {
  "automation-playbook": {
    id: "automation-playbook",
    name: automationPlaybook.name,
    amount: automationPlaybook.price,
    currency: "NGN",
    code: "PB", // tx_ref prefix
    nextSteps: () => [
      {
        title: "Join the cohort WhatsApp group",
        text: "This is where session links, announcements and the community live.",
        href: process.env.PLAYBOOK_WHATSAPP_GROUP_URL || null,
        cta: "Join the group",
        fallback: "We'll email you the group link shortly.",
      },
      {
        title: "Save the date",
        text: `The next cohort starts ${automationPlaybook.cohort.date}. Sessions are live on Google Meet, and every one is recorded.`,
      },
      {
        title: `Download ${automationPlaybook.bonus.name}`,
        text: "Your bonus: 100 done-for-you tools, client-finding guide, pricing playbook and templates.",
        href: process.env.BLUEPRINT_DOWNLOAD_URL || null,
        cta: "Download the Blueprint",
        fallback: "We'll email you the download link shortly.",
      },
    ],
  },
};

export const getProduct = (id) => products[id] || null;
export const productFromTxRef = (txRef) =>
  Object.values(products).find((p) => typeof txRef === "string" && txRef.startsWith(`SS-${p.code}-`)) || null;
