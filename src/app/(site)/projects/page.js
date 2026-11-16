import { Suspense } from "react";
import { Container, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/motion";
import CtaSection from "@/components/sections/CtaSection";
import LogoMarquee from "@/components/sections/LogoMarquee";
import ClientCard from "@/components/sections/projects/ClientCard";
import ProjectFilter, { ProjectsLayout } from "@/components/sections/projects/ProjectFilter";
import VentureFeature from "@/components/sections/projects/VentureFeature";
import { clientWork, ventures } from "@/content/projects";

export const metadata = {
  title: "Projects",
  description:
    "Systems Shaddie has built: ShopprHQ, KippBooking and SunPay, which he co-owns and runs, plus client work in logistics, fashion and social.",
  openGraph: { title: "Projects | Shaddies.Space", url: "/projects" },
};

const GroupHeading = ({ id, title, sub }) => (
  <div className="mb-12 flex flex-wrap items-baseline gap-4">
    <h2 id={id} className="text-[clamp(28px,3.2vw,40px)] font-bold tracking-[-0.02em]">
      {title}
    </h2>
    <span className="text-base text-muted">{sub}</span>
  </div>
);

// Plan §7.2, design docs/design/Projects.dc.html
export default function ProjectsPage() {
  const intro = (
    <>
      <Eyebrow className="mb-5 tracking-[0.22em]">Work</Eyebrow>
      <h1 className="mb-6 max-w-[900px] text-[clamp(38px,5vw,64px)] font-bold leading-[1.05] tracking-[-0.035em]">
        Systems I&rsquo;ve built, for my own companies and for clients.
      </h1>
      <p className="mb-10 max-w-[600px] text-lg leading-relaxed text-soft">
        I don&rsquo;t just build for other people. I co-own and run the products below, so I build like the outcome is
        mine, because it is.
      </p>
    </>
  );

  const venturesSection = (
    <section aria-labelledby="ven-h" className="border-t border-line">
      <Container className="pb-10 pt-20 md:pt-[88px]">
        <GroupHeading id="ven-h" title="Ventures" sub="Products I co-own, build and run" />
        <div className="flex flex-col gap-8">
          {ventures.map((p, i) => (
            <VentureFeature key={p.slug} project={p} reverse={i % 2 === 1} />
          ))}
        </div>
      </Container>
    </section>
  );

  const clientSection = (
    <section aria-labelledby="cli-h">
      <Container className="pb-24 pt-[72px]">
        <GroupHeading id="cli-h" title="Client work" sub="Systems built for other teams" />
        <Reveal className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {clientWork.map((p) => (
            <ClientCard key={p.slug} project={p} />
          ))}
        </Reveal>
      </Container>
    </section>
  );

  const sections = { intro, ventures: venturesSection, client: clientSection };

  return (
    <>
      {/* The prerendered fallback shows everything; the client filter takes over on load. */}
      <Suspense fallback={<ProjectsLayout {...sections} />}>
        <ProjectFilter {...sections} />
      </Suspense>
      <LogoMarquee />
      <CtaSection
        title="Your system could be next."
        text="Tell me what you’re trying to fix. We’ll work out what to build together."
        actions={[{ label: "Start a project", href: "/build-with-me" }]}
      />
    </>
  );
}
