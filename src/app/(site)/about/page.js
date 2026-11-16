import { Container, Eyebrow, Section, TextLink } from "@/components/ui";
import { Reveal } from "@/components/motion";
import CtaSection from "@/components/sections/CtaSection";
import PhotoPlaceholder from "@/components/sections/PhotoPlaceholder";
import SectionHeading from "@/components/sections/SectionHeading";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import { pianoParagraph } from "@/components/sections/home/AboutTeaser";
import { siteConfig } from "@/config/site";
import { about } from "@/content/about";
import { site, ogImages } from "@/content/site";

export const metadata = {
  title: "About",
  description:
    "Shaddie: co-founder and CTO of Rachwin Technologies, lead engineer at Aether Jade Innovations. Builds systems, runs companies, and teaches what he uses.",
  openGraph: { title: "About | Shaddies.Space", url: "/about", images: ogImages() },
};

// Plan §7.7
export default function AboutPage() {
  return (
    <>
      <header className="bg-bg bg-stars">
        <Container className="flex flex-wrap items-center gap-14 pb-20 pt-20 md:pt-[104px]">
          <div className="flex flex-[1_1_480px] flex-col gap-6">
            <Eyebrow className="mb-0">About</Eyebrow>
            <h1 className="text-[clamp(38px,5vw,64px)] font-bold leading-[1.05] tracking-[-0.035em]">
              I&rsquo;m Shaddie. I build systems, run companies, and teach what I use.
            </h1>
            <p className="max-w-[560px] text-lg leading-relaxed text-soft">
              Co-founder &amp; CTO of Rachwin Technologies. Lead engineer at Aether Jade Innovations. Based in {site.city}.
            </p>
          </div>
          <PhotoPlaceholder className="min-w-[260px] flex-[0_1_380px]" />
        </Container>
      </header>

      <Section bordered labelledBy="story-h" containerClassName="flex flex-wrap gap-12">
        <div className="flex-[1_1_280px]">
          <Eyebrow>The story</Eyebrow>
          <h2 id="story-h" className="text-h2 font-bold">
            From developer to builder-founder.
          </h2>
        </div>
        <div className="flex flex-[2_1_480px] flex-col gap-5 text-lg leading-[1.7] text-body">
          {about.story.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>
      </Section>

      <Section tone="alt" bordered labelledBy="do-h">
        <SectionHeading id="do-h" eyebrow="What I do" title="Build. Run. Teach." />
        <Reveal className="grid gap-6 md:grid-cols-3">
          {about.pillars.map((p) => (
            <article
              key={p.title}
              className="flex flex-col gap-4 rounded-card border border-line bg-surface p-8 transition duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-glow motion-reduce:hover:translate-y-0"
            >
              <h3 className="text-[28px] font-bold tracking-[-0.02em]">{p.title}</h3>
              <p className="text-base leading-relaxed text-body">{p.text}</p>
              <TextLink href={p.link.href} className="mt-auto">
                {p.link.label} <span aria-hidden="true">&nbsp;→</span>
              </TextLink>
            </article>
          ))}
        </Reveal>
      </Section>

      <Section labelledBy="timeline-h">
        <SectionHeading id="timeline-h" eyebrow="Timeline" title="How I got here." />
        <ol className="relative max-w-[760px] border-l border-line-strong pl-8">
          {about.timeline.map((t) => (
            <li key={t.title} className="relative pb-10 last:pb-0">
              <span aria-hidden="true" className="absolute -left-[37px] top-1.5 h-[9px] w-[9px] rounded-full bg-neon ring-4 ring-bg" />
              <p className="mb-1 font-mono text-xs tracking-[0.14em] text-neon">{t.date}</p>
              <h3 className="mb-1 text-xl font-bold">{t.title}</h3>
              <p className="text-base leading-relaxed text-soft">{t.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="stars" bordered labelledBy="piano-h" containerClassName="flex flex-wrap items-center gap-12">
        <div className="flex-[1_1_280px]">
          <Eyebrow>Off the clock</Eyebrow>
          <h2 id="piano-h" className="text-h2 font-bold">
            At the piano.
          </h2>
        </div>
        <p className="flex-[2_1_480px] text-xl leading-[1.7] text-body">{pianoParagraph}</p>
      </Section>

      <TestimonialsSection tone="alt" bordered />

      <Section bordered labelledBy="find-h">
        <SectionHeading id="find-h" eyebrow="Elsewhere" title="Find me online." />
        <ul className="flex flex-wrap gap-x-10 gap-y-2 text-lg">
          {siteConfig.socials.map((s) => (
            <li key={s.label}>
              <TextLink href={s.href} external>
                {s.label} <span aria-hidden="true">&nbsp;↗</span>
              </TextLink>
            </li>
          ))}
          <li>
            <TextLink href={`mailto:${siteConfig.email}`} external>
              {siteConfig.email}
            </TextLink>
          </li>
        </ul>
      </Section>

      <CtaSection
        title="Got a process that eats your time?"
        text="Tell me about it. If a system can fix it, I'll build it."
        actions={[
          { label: "Start a project", href: "/build-with-me" },
          { label: "Or learn to build it", href: "/learn", variant: "outline" },
        ]}
      />
    </>
  );
}
