import { ArrowRight } from "lucide-react";
import { Button, Container } from "@/components/ui";
import HeroOrbits from "./HeroOrbits";
import TypingHeadline from "./TypingHeadline";

// Plan §7.1.1. Subtitle and buttons are visible immediately; only the headline types.
export default function Hero() {
  return (
    <header className="relative flex min-h-[640px] items-center overflow-hidden bg-bg bg-stars md:min-h-[760px]">
      <HeroOrbits />
      <Container className="relative py-24">
        <p className="mb-7 font-mono text-xs uppercase tracking-[0.22em] text-neon">Builder · Founder · Teacher</p>
        <TypingHeadline
          lineA="Make technology work for you."
          lineB="Learn it. Build it. Put it to work."
          className="max-w-[900px] text-h1 font-bold leading-[1.04] [contain:layout]"
        />
        <p className="mb-10 mt-8 max-w-[560px] text-[19px] leading-relaxed text-soft">
          I build systems for businesses, and run a few of my own. Learn how I do it, or let me build yours.
        </p>
        <div className="flex flex-wrap gap-3.5">
          <Button href="/learn" className="min-h-[52px] px-7 text-base">
            I want to learn <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </Button>
          <Button href="/build-with-me" variant="outline" className="min-h-[52px] px-7 text-base font-semibold">
            Build something with me
          </Button>
        </div>
        <p className="mt-12 font-mono text-xs leading-loose text-muted">
          Co-founder &amp; CTO, Rachwin Technologies &nbsp;·&nbsp; Lead engineer, Aether Jade Innovations
        </p>
      </Container>
    </header>
  );
}
