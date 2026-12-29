import { Section } from "@/components/ui";
import { Reveal } from "@/components/motion";
import CourseCards from "@/components/sections/CourseCards";
import CourseBanner from "@/components/sections/course/CourseBanner";
import CtaSection from "@/components/sections/CtaSection";
import LogoMarquee from "@/components/sections/LogoMarquee";
import ProjectCard from "@/components/sections/ProjectCard";
import SectionHeading from "@/components/sections/SectionHeading";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import AboutTeaser from "@/components/sections/home/AboutTeaser";
import Hero from "@/components/sections/home/Hero";
import TwoDoors from "@/components/sections/home/TwoDoors";
import { ventures } from "@/content/projects";

// Plan §7.1, design docs/design/Main.dc.html
export default function HomePage() {
  return (
    <>
      <CourseBanner />
      <Hero />
      <TwoDoors />

      <Section labelledBy="sys-h">
        <SectionHeading
          id="sys-h"
          eyebrow="Systems I’ve built"
          title="Products I co-own, build and run."
          link={{ href: "/projects", label: "All projects →" }}
        />
        <Reveal className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ventures.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </Reveal>
      </Section>

      <LogoMarquee />
      <TestimonialsSection />

      <Section id="learn" tone="stars" bordered labelledBy="learn-h">
        <SectionHeading
          id="learn-h"
          eyebrow="Ways to learn"
          title="Start free. Then go all the way."
          intro="Learn the fundamentals at your own pace, then build real automations live with me, and leave with the tools to earn from them."
        />
        <CourseCards />
      </Section>

      <AboutTeaser />

      <CtaSection
        title="Got a process that eats your time?"
        text="Tell me about it. If a system can fix it, I’ll build it, the same way I built ShopprHQ and KippBooking."
        actions={[
          { label: "Start a project", href: "/build-with-me" },
          { label: "Or learn to build it", href: "/learn", variant: "outline" },
        ]}
      />
    </>
  );
}
