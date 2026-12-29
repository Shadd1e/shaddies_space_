import Image from "next/image";
import { Button, Card, Container, Eyebrow, Section } from "@/components/ui";
import Faq from "@/components/sections/Faq";
import SectionHeading from "@/components/sections/SectionHeading";
import RegistrationForm from "@/components/sections/course/RegistrationForm";
import { buildCourse as c } from "@/content/buildCourse";
import { ogImages } from "@/content/site";

export const metadata = {
  title: c.name,
  description: c.intro,
  openGraph: { title: `${c.name} | Shaddies.Space`, url: c.href, images: ogImages() },
};

const List = ({ title, items }) => (
  <div>
    <h4 className="mb-2 font-bold text-ink">{title}</h4>
    <ul className="list-disc space-y-1 pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul>
  </div>
);

export default function BuildSoftwarePage() {
  return (
    <>
      <header className="bg-bg bg-stars">
        <Container className="grid items-center gap-12 pb-16 pt-20 md:pt-[104px] lg:grid-cols-[1.2fr_1fr]">
          <div>
          <Eyebrow className="mb-5">{c.dates} · {c.time}</Eyebrow>
          <h1 className="mb-6 max-w-[800px] text-[clamp(38px,5vw,64px)] font-bold leading-[1.05]">{c.name}</h1>
          <p className="mb-8 max-w-[620px] text-lg text-soft">{c.intro}</p>
          <div className="flex flex-wrap gap-3.5">
            <Button href="#register">Register · {c.priceLabel}</Button>
            <Button href="#modules" variant="outline">See the 10 modules</Button>
          </div>
          </div>
          <Image src="/course/build-software-flyer.png" alt={`${c.name} flyer: ${c.dates}, ${c.priceLabel}`} width={1000} height={1500} sizes="(min-width: 1024px) 420px, 100vw" priority className="mx-auto h-auto w-full max-w-[420px] rounded-card border border-line" />
        </Container>
      </header>

      <Section id="modules" bordered labelledBy="modules-h">
        <SectionHeading id="modules-h" eyebrow="Course modules" title="What you learn, day by day." intro="You build one working app across the two weeks. Open any day for the full lesson, task and exercise." />
        <div className="max-w-[860px] divide-y divide-line border-y border-line">
          {c.modules.map((m, i) => (
            <details key={m.title} open={i === 0}>
              <summary className="cursor-pointer py-5 text-lg font-semibold text-ink hover:text-neon">
                Day {i + 1} · {m.title} <span className="text-sm font-normal text-muted">{m.date}</span>
              </summary>
              <div className="space-y-5 pb-8 leading-relaxed text-body">
                <p>{m.overview}</p>
                <List title="Lessons" items={m.lessons} />
                <p><strong className="text-ink">Hands-on:</strong> {m.build}</p>
                <p><strong className="text-ink">Exercise:</strong> {m.exercise}</p>
                <div className="grid gap-5 sm:grid-cols-2">
                  <List title="Do" items={m.dos} />
                  <List title="Don’t" items={m.donts} />
                </div>
              </div>
            </details>
          ))}
        </div>
      </Section>

      <Section tone="alt" bordered labelledBy="project-h">
        <SectionHeading id="project-h" eyebrow="Final project" title="Finish with something real." intro="Build an app for a real business, such as an order tracker, a salon booking app or a product caption tool." />
        <div className="grid gap-6 md:grid-cols-2">
          <Card><List title="Your app must have" items={["Mobile and desktop views", "At least one AI feature using an API key", "Saved data and a working login", "A live link with no exposed keys"]} /></Card>
          <Card><List title="To earn your certificate" items={["Submit at least 8 of the 10 exercises", "Send each by 5pm the next day, and Day 10’s before the demo", "Demonstrate your project on Friday 15 January"]} /></Card>
        </div>
      </Section>

      <Section id="register" bordered labelledBy="reg-h">
        <SectionHeading id="reg-h" eyebrow="Register" title={`Reserve your seat for ${c.priceLabel}.`} intro="Fill in the form, transfer the fee to the account shown, then send your receipt on WhatsApp. Data and any paid tools are not included." />
        <div className="max-w-[460px]"><RegistrationForm /></div>
      </Section>

      <Faq items={c.faq} />
    </>
  );
}
