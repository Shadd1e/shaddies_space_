import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, ClipboardList, Mail, MessageCircle, Workflow } from "lucide-react";
import { Button, Container, Eyebrow, Section } from "@/components/ui";
import { Reveal } from "@/components/motion";
import SectionHeading from "@/components/sections/SectionHeading";
import BuildFlow from "@/components/sections/build/BuildFlow";
import { siteConfig, whatsappLink } from "@/config/site";
import { ventures } from "@/content/projects";
import { ogImages } from "@/content/site";

export const metadata = {
  title: "Build with me",
  description:
    "Bring the problem. Shaddie builds the system: WhatsApp, booking and payment systems, and automations that take manual work off your team.",
  openGraph: { title: "Build with me | Shaddies.Space", url: "/build-with-me", images: ogImages() },
};

const steps = [
  { icon: ClipboardList, n: "01", title: "Tell us what you know", text: "Share the idea, the problem, what you have tried and what you hope to achieve. It is fine if some parts are still unclear." },
  { icon: Workflow, n: "02", title: "We explore the right approach", text: "We review the context, ask the important questions and work out whether the best answer is automation, software, integration or a different approach." },
  { icon: CalendarDays, n: "03", title: "Agree on the next step", text: "If there is a fit, we arrange a conversation, clarify the scope and discuss a practical way forward." },
];

const h2 = "text-[clamp(28px,3.2vw,40px)] font-bold leading-tight tracking-[-0.02em]";

function ContactCard({ href, icon: Icon, title, text, external }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex min-h-[64px] items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-glow motion-reduce:hover:translate-y-0"
    >
      <Icon className="shrink-0 text-neon" aria-hidden="true" />
      <span className="flex-1">
        <strong className="block text-sm text-ink">{title}</strong>
        <small className="text-sm text-muted">{text}</small>
      </span>
      <ArrowUpRight size={16} className="text-muted" aria-hidden="true" />
    </a>
  );
}

// Plan §7.6
export default function BuildWithMePage() {
  const wa = whatsappLink();

  const plannerIntro = (
    <>
      <Eyebrow>Not sure where to begin?</Eyebrow>
      <h2 id="plan-h" className={`${h2} mb-5`}>
        Let&rsquo;s give the idea some shape.
      </h2>
      <p className="mb-6 leading-relaxed text-soft">
        Answer a few prompts and get a rough first-pass project exploration: possible direction, an initial scope,
        questions to resolve and things to watch out for. Your answers carry straight into the enquiry form below.
      </p>
      <div className="flex items-start gap-3 rounded-xl border border-line bg-bg-2 p-4">
        <MessageCircle size={18} className="mt-0.5 shrink-0 text-neon" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-muted">
          This is an exploratory starting point. It is not a commitment, quote, technical specification or substitute
          for a proper project discussion.
        </p>
      </div>
    </>
  );

  const enquiryIntro = (
    <>
      <Eyebrow>Tell us about it</Eyebrow>
      <h2 id="enquiry-h" className={`${h2} mb-5`}>
        A few details are enough to start.
      </h2>
      <p className="mb-8 leading-relaxed text-soft">Share as much or as little as you know. We can fill in the gaps together.</p>
      <div className="space-y-4">
        {siteConfig.calendly && (
          <ContactCard href={siteConfig.calendly} external icon={CalendarDays} title="Book a conversation" text="Choose a time that works for you." />
        )}
        {wa && <ContactCard href={wa} external icon={MessageCircle} title="Chat on WhatsApp" text="Start a direct conversation." />}
        <ContactCard href={`mailto:${siteConfig.email}`} icon={Mail} title="Send an email" text={siteConfig.email} />
      </div>
      <p className="mt-8 text-sm text-muted">
        Just want to say hi?{" "}
        <a href={`mailto:${siteConfig.email}`} className="font-semibold">
          Email me
        </a>
        .
      </p>
    </>
  );

  return (
    <>
      <header className="relative overflow-hidden bg-bg bg-stars">
        <Container className="relative pb-20 pt-20 md:pt-28">
          <Eyebrow className="mb-6">Build with me</Eyebrow>
          <h1 className="mb-7 max-w-[900px] text-[clamp(38px,5vw,64px)] font-bold leading-[1.05] tracking-[-0.035em]">
            You bring the problem.
            <br />
            <span className="text-neon">We&rsquo;ll work out what to build.</span>
          </h1>
          <p className="mb-9 max-w-[640px] text-lg leading-relaxed text-soft">
            You do not need a complete brief or a technical plan. Start with what you know. We&rsquo;ll help turn the
            moving parts into a clear direction.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Button href="#project-enquiry" className="min-h-[52px] px-7 text-base">
              Share your project <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
            <Button href="#plan-an-idea" variant="outline" className="min-h-[52px] px-7 text-base">
              I have an idea to explore
            </Button>
          </div>
        </Container>
      </header>

      <section aria-labelledby="proof-h" className="border-y border-line bg-bg-2">
        <Container className="flex flex-wrap items-center justify-between gap-6 py-8">
          <h2 id="proof-h" className="text-base font-semibold text-ink">
            The same approach behind ShopprHQ and KippBooking.
          </h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {ventures.map((v) => (
              <li key={v.slug}>
                <Link href={`/projects/${v.slug}`} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold">
                  {v.name} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Section labelledBy="process-h">
        <SectionHeading
          id="process-h"
          eyebrow="A straightforward process"
          title="From a rough idea to a considered plan."
          intro="The first conversation is about understanding the problem, not forcing a solution."
        />
        <Reveal className="grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, n, title, text }) => (
            <article key={n} className="rounded-card border border-line bg-surface p-7">
              <div className="mb-8 flex items-center justify-between">
                <Icon size={22} className="text-neon" aria-hidden="true" />
                <span className="font-mono text-xs text-muted">{n}</span>
              </div>
              <h3 className="mb-3 text-lg font-semibold">{title}</h3>
              <p className="text-[15px] leading-relaxed text-soft">{text}</p>
            </article>
          ))}
        </Reveal>
      </Section>

      <div className="border-t border-line">
        <BuildFlow plannerIntro={plannerIntro} enquiryIntro={enquiryIntro} />
      </div>
    </>
  );
}
