import Image from "next/image";
import { Container } from "@/components/ui";
import { logos } from "@/content/logos";

const Logo = ({ logo, hidden }) => (
  <li
    aria-hidden={hidden || undefined}
    className={`flex h-14 w-[140px] shrink-0 items-center justify-center rounded-[10px] border border-dashed border-ink/20 ${hidden ? "motion-reduce:hidden" : ""}`}
  >
    {logo.available ? (
      <Image src={logo.src} alt={hidden ? "" : logo.name} width={120} height={40} className="max-h-10 w-auto object-contain opacity-80" />
    ) : (
      <span className="font-mono text-[11px] tracking-[0.1em] text-muted">{logo.name}</span>
    )}
  </li>
);

// "Teams I've worked with": infinite marquee, faded edges, pauses on hover (plan §5.5).
export default function LogoMarquee() {
  return (
    <section aria-labelledby="teams-h" className="border-y border-line bg-bg-2">
      <Container className="py-14">
        <h2 id="teams-h" className="mb-7 text-center font-mono text-xs font-normal uppercase tracking-eyebrow text-muted">
          Teams I&rsquo;ve worked with
        </h2>
        <div className="group mask-fade-x overflow-hidden">
          <ul className="flex w-max animate-marquee gap-3 group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:animate-none">
            {logos.map((logo) => (
              <Logo key={logo.src} logo={logo} />
            ))}
            {/* Second copy makes the loop seamless; hidden from screen readers, and dropped when motion is reduced. */}
            {logos.map((logo) => (
              <Logo key={`dup-${logo.src}`} logo={logo} hidden />
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
