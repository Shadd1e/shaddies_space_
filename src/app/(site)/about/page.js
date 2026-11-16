import { Eyebrow, Section } from "@/components/ui";
import { site } from "@/content/site";

export const metadata = {
  title: "About",
};

// Temporary page. The real About page is built in Phase 5 (plan §7.7).
export default function AboutPage() {
  return (
    <Section tone="stars" labelledBy="about-h">
      <div className="max-w-3xl">
      <Eyebrow>About</Eyebrow>
      <h1 id="about-h" className="mb-5 text-h2 font-bold">
        {site.positioning}
      </h1>
      <p className="text-lg leading-relaxed text-soft">The full About page is on its way.</p>
      </div>
    </Section>
  );
}
