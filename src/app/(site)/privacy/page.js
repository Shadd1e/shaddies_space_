import { Eyebrow, Section } from "@/components/ui";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Privacy",
  description: "How Shaddies.Space handles the information you share.",
};

const sections = [
  {
    title: "Information we collect",
    body: "When you send a project enquiry, we collect the details you choose to provide (your name, email, project details and, if you prefer WhatsApp, your number) so we can understand and respond to it. We also store a one-way hash of your IP address to limit spam; the raw address is not stored.",
  },
  {
    title: "How we use it",
    body: "We use this information only to review and respond to your enquiry and to send you a confirmation. We never need your passwords, payment card details or other sensitive information in messages or forms.",
  },
  {
    title: "Service providers",
    body: "Enquiries are stored with Supabase (database). Confirmation and notification emails are sent with Brevo. Answers you enter into the project idea explorer are sent to DeepSeek to generate a preliminary exploration. API credentials stay on the server and are never exposed in browser code.",
  },
  {
    title: "Project ideas and AI",
    body: "Do not enter passwords, payment card details or sensitive personal information into the idea explorer. The generated result is an early planning aid, not professional, legal, financial or technical advice.",
  },
  {
    title: "Courses and accounts",
    body: `Sign-in, course progress and certificates live on the Automate-X site (${siteConfig.automatexUrl.replace("https://", "")}), which has its own privacy note.`,
  },
  {
    title: "Retention and requests",
    body: `Information is kept only for as long as needed for the purpose it was collected, subject to applicable legal obligations. To ask about, correct or request deletion of your information, contact ${siteConfig.email}.`,
  },
];

export default function PrivacyPage() {
  return (
    <Section tone="stars" labelledBy="privacy-h">
      <article className="max-w-3xl">
        <Eyebrow>Privacy</Eyebrow>
        <h1 id="privacy-h" className="mb-5 text-h2 font-bold">
          Your information should have a purpose.
        </h1>
        <p className="mb-12 text-lg leading-relaxed text-soft">
          This page describes how Shaddies.Space handles what you share. It is a draft and will be reviewed and approved
          as a formal policy before launch.
        </p>
        <div className="space-y-10 text-base leading-[1.75] text-body">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="mb-2 text-xl font-semibold">{s.title}</h2>
              <p>{s.body}</p>
            </section>
          ))}
          <section>
            <h2 className="mb-2 text-xl font-semibold">Contact</h2>
            <p>
              Privacy questions: <a href={`mailto:${siteConfig.email}`} className="font-semibold underline">{siteConfig.email}</a>{" "}
              (backup: shaddiesspace@aol.com).
            </p>
            {/* [PLACEHOLDER] Before publication: operator's legal/business identity, applicable jurisdiction,
                retention periods and any additional provider disclosures. */}
          </section>
        </div>
      </article>
    </Section>
  );
}
