import Link from "next/link";
import { Button, Card, Container, Eyebrow, Pill, Section } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { cohortLine } from "@/components/sections/CourseCards";
import CtaSection from "@/components/sections/CtaSection";
import Faq from "@/components/sections/Faq";
import SectionHeading from "@/components/sections/SectionHeading";
import VideoEmbed from "@/components/sections/VideoEmbed";
import BlueprintTabs from "@/components/sections/playbook/BlueprintTabs";
import { siteConfig } from "@/config/site";
import { blueprint } from "@/content/blueprint";
import { automationPlaybook as pb, playbookFaq } from "@/content/courses";
import { ventures } from "@/content/projects";

export const metadata = {
  title: "The Automation Playbook",
  description: pb.summary,
  openGraph: { title: "The Automation Playbook | Shaddies.Space", description: pb.summary, url: "/learn/automation-playbook" },
};

// Until checkout is set up (Phase 6), joining happens by email.
const joinHref =
  pb.checkoutUrl ||
  `mailto:${siteConfig.email}?subject=${encodeURIComponent("Join the next Automation Playbook cohort")}`;

const Check = ({ children }) => (
  <li className="flex gap-3">
    <span aria-hidden="true" className="text-neon">✓</span>
    {children}
  </li>
);

// Plan §7.5. Replaces /n8n and /blueprint.
export default function AutomationPlaybookPage() {
  return (
    <>
      <header className="bg-bg bg-stars">
        <Container className="pb-14 pt-20 md:pt-[104px]">
          <Link href="/learn" className="inline-flex min-h-[44px] items-center font-mono text-xs tracking-[0.14em] text-muted hover:text-ink">
            ← LEARN
          </Link>
          <Eyebrow className="mt-6">{pb.step}</Eyebrow>
          <h1 className="mb-6 max-w-[900px] text-h1 font-bold">{pb.name}</h1>
          <p className="mb-8 max-w-[620px] text-[19px] leading-relaxed text-soft">{pb.summary}</p>
          <div className="mb-9 flex flex-wrap items-center gap-4">
            <Pill variant="solid" className="px-4 py-2 text-base">
              {pb.priceLabel}
            </Pill>
            <span className="font-mono text-xs text-muted">{cohortLine()}</span>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <Button href="#join" className="min-h-[52px] px-7 text-base">
              {pb.cta.label}
            </Button>
            <Button href="#curriculum" variant="outline" className="min-h-[52px] px-7 text-base">
              See what&rsquo;s inside
            </Button>
          </div>
        </Container>
      </header>

      <Container className="pb-4">
        <VideoEmbed url={pb.videoUrl} title="The Automation Playbook" caption="Watch: what you'll build" className="max-w-[960px]" />
      </Container>

      <Section labelledBy="teacher-h">
        <Card className="flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-[640px]">
            <Eyebrow>Taught by</Eyebrow>
            <h2 id="teacher-h" className="mb-3 text-[clamp(24px,2.6vw,32px)] font-bold tracking-[-0.02em]">
              Taught by the builder behind ShopprHQ, KippBooking and SunPay.
            </h2>
            <p className="text-base leading-relaxed text-body">
              Learn from someone who builds and runs these systems for real businesses.
            </p>
          </div>
          <ul className="flex flex-wrap gap-3">
            {ventures.map((v) => (
              <li key={v.slug}>
                <Button href={`/projects/${v.slug}`} variant="outline" className="text-sm">
                  {v.name}
                </Button>
              </li>
            ))}
          </ul>
        </Card>
      </Section>

      <Section id="curriculum" tone="alt" bordered labelledBy="curriculum-h">
        <SectionHeading
          id="curriculum-h"
          eyebrow="Curriculum"
          title="Eight modules. Each one builds on the last."
          intro="From your first workflow to selling automation as a service."
        />
        <Reveal as="ol" className="grid gap-4 md:grid-cols-2">
          {pb.curriculum.map((m) => (
            <li key={m.number} className="flex items-center gap-5 rounded-[18px] border border-line bg-surface p-6">
              <span className="font-mono text-sm text-neon">{m.number}</span>
              <span className="text-[17px] font-semibold leading-snug text-ink">{m.title}</span>
            </li>
          ))}
        </Reveal>
      </Section>

      <Section labelledBy="get-h">
        <SectionHeading id="get-h" eyebrow="What you get" title="Everything you need to build, and keep building." />
        <ul className="grid gap-x-8 gap-y-4 text-[17px] leading-normal text-body sm:grid-cols-2 lg:grid-cols-3">
          {pb.whatYouGet.map((item) => (
            <Check key={item}>{item}</Check>
          ))}
        </ul>
      </Section>

      <Section id="blueprint" tone="stars" bordered labelledBy="blueprint-h">
        <SectionHeading id="blueprint-h" eyebrow={pb.bonus.label} title={`Bonus: ${blueprint.name}`} intro={blueprint.intro} />
        <Reveal className="mb-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {blueprint.includes.map((item) => (
            <Card key={item.title} interactive className="flex flex-col gap-3 !p-7">
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="text-[15px] leading-relaxed text-soft">{item.text}</p>
            </Card>
          ))}
        </Reveal>

        <h3 className="mb-5 text-2xl font-bold">100 done-for-you tools</h3>
        <BlueprintTabs categories={blueprint.toolCategories} />

        <h3 className="mb-5 mt-14 text-2xl font-bold">Where to find clients</h3>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blueprint.clientSources.map((s) => (
            <li key={s.title} className="flex flex-col gap-2">
              <strong className="text-lg font-bold text-ink">{s.title}</strong>
              <span className="text-[15px] leading-relaxed text-soft">{s.text}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="join" bordered labelledBy="join-h">
        <article className="mx-auto flex max-w-[720px] flex-col items-center gap-5 rounded-card border-[1.5px] border-transparent p-8 text-center [background:linear-gradient(#0d1526,#0d1526)_padding-box,linear-gradient(135deg,#4d79ff,rgba(77,121,255,0.2))_border-box] md:p-12">
          <Eyebrow className="mb-0">Join the next cohort</Eyebrow>
          <h2 id="join-h" className="text-h2 font-bold">
            {pb.priceLabel}
          </h2>
          <p className="max-w-[480px] text-base leading-relaxed text-body">
            Live cohort, every session recorded, and {blueprint.name} included as a bonus.
          </p>
          <p className="font-mono text-xs text-muted">{cohortLine()}</p>
          <Button href={joinHref} className="min-h-[52px] w-full max-w-[360px] px-7 text-base">
            {pb.cta.label}
          </Button>
          {!pb.checkoutUrl && (
            <p className="text-sm text-muted">
              Email <span className="text-ink">{siteConfig.email}</span> to reserve your seat.
            </p>
          )}
        </article>
      </Section>

      <Faq items={playbookFaq} />

      <CtaSection
        title="Build it once. Let it run."
        text="Join a small, live cohort and leave with real automations, a reviewed capstone, and the Blueprint to start earning."
        actions={[
          { label: pb.cta.label, href: "#join" },
          { label: "Start free with Automate-X", href: siteConfig.automatexUrl, variant: "outline" },
        ]}
      />
    </>
  );
}
