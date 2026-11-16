import { Button, Container, Eyebrow, Section, cx } from "@/components/ui";
import { Reveal } from "@/components/motion";
import CtaSection from "@/components/sections/CtaSection";
import Faq from "@/components/sections/Faq";
import SectionHeading from "@/components/sections/SectionHeading";
import VideoEmbed from "@/components/sections/VideoEmbed";
import { learn } from "@/content/courses";
import { ogImages } from "@/content/site";

export const metadata = {
  title: "Learn",
  description:
    "Learn to make technology work for you: start free with Automate-X, then build real automations live in the Automation Playbook.",
  openGraph: { title: "Learn | Shaddies.Space", url: "/learn", images: ogImages() },
};

const Fact = ({ label, value }) => (
  <div className="flex flex-col gap-1">
    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{label}</dt>
    <dd className="text-[15px] leading-snug text-ink">{value}</dd>
  </div>
);

// Plan §7.4
export default function LearnPage() {
  return (
    <>
      <header className="bg-bg bg-stars">
        <Container className="grid items-center gap-12 pb-20 pt-20 md:pt-[104px] lg:grid-cols-[1fr_1.05fr]">
          <div>
            <Eyebrow className="mb-5">Learn</Eyebrow>
            <h1 className="mb-6 text-[clamp(38px,5vw,64px)] font-bold leading-[1.05] tracking-[-0.035em]">
              Learn to make technology work for you.
            </h1>
            <p className="mb-9 max-w-[520px] text-lg leading-relaxed text-soft">
              Start free with the fundamentals, then build real automations live with me, and leave with the tools to
              earn from them.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Button href={learn.path[0].cta.href}>{learn.path[0].cta.label}</Button>
              <Button href="#path" variant="outline">
                See the learning path
              </Button>
            </div>
          </div>
          <VideoEmbed url={learn.videoUrl} title="Learn with Shaddie: introduction" caption="Watch the intro" summary={learn.videoSummary} />
        </Container>
      </header>

      <Section id="path" bordered labelledBy="path-h">
        <SectionHeading
          id="path-h"
          eyebrow="The learning path"
          title="Start free. Then go all the way."
          intro="Three steps, from your first automation to building them for clients."
        />
        <Reveal as="ol" className="relative grid gap-6 lg:grid-cols-3">
          {/* Connecting line: vertical on mobile, horizontal on desktop */}
          <span aria-hidden="true" className="absolute bottom-8 left-[27px] top-8 w-px bg-line-strong lg:left-8 lg:right-8 lg:top-[27px] lg:h-px lg:w-auto lg:bottom-auto" />
          {learn.path.map((s, i) => (
            <li key={s.step} className="relative flex gap-5 lg:flex-col">
              <span
                aria-hidden="true"
                className={cx(
                  "relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border font-mono text-sm font-bold",
                  s.featured ? "border-neon bg-neon text-bg" : "border-line-strong bg-bg text-neon",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <article
                className={cx(
                  "flex flex-1 flex-col gap-4 rounded-card border bg-surface p-7 transition duration-300 hover:-translate-y-1 hover:shadow-glow motion-reduce:hover:translate-y-0",
                  s.featured ? "border-line-strong" : "border-line hover:border-line-strong",
                )}
              >
                <span className="font-mono text-xs tracking-[0.16em] text-neon">{s.step}</span>
                <h3 className="text-2xl font-bold tracking-[-0.01em]">{s.name}</h3>
                <p className="text-[15px] leading-relaxed text-body">{s.summary}</p>
                <dl className="grid gap-3 border-t border-line pt-4">
                  <Fact label="Format" value={s.format} />
                  <Fact label="Length" value={s.length} />
                  <Fact label="Price" value={s.price} />
                  <Fact label="Who it's for" value={s.forWho} />
                </dl>
                <Button href={s.cta.href} variant={s.featured ? "primary" : "outline"} className="mt-auto w-full">
                  {s.cta.label}
                </Button>
              </article>
            </li>
          ))}
        </Reveal>
      </Section>

      <Faq items={learn.faq} />

      <CtaSection
        title="Ready to build your first automation?"
        text="Start free with Automate-X today. When you're ready to go further, the Playbook is waiting."
        actions={[
          { label: learn.path[0].cta.label, href: learn.path[0].cta.href },
          { label: "See the Playbook", href: "/learn/automation-playbook", variant: "outline" },
        ]}
      />
    </>
  );
}
