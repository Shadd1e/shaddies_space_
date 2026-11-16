import { Card, Section, TextLink } from "@/components/ui";
import { Reveal } from "@/components/motion";
import SectionHeading from "../SectionHeading";

const doors = [
  {
    label: "DOOR 01 · LEARN",
    title: "Learn to build with automation.",
    points: [
      "Start free with the Automate-X course",
      "Go deeper, live, in the Automation Playbook",
      "Build real workflows, not just notes",
    ],
    link: { href: "/learn", label: "See the courses" },
    icon: (
      <>
        <path d="M2 7l10-4 10 4-10 4z" />
        <path d="M6 9v5c0 1.7 2.7 3 6 3s6-1.3 6-3V9" />
      </>
    ),
  },
  {
    label: "DOOR 02 · BUILD",
    title: "Bring the problem. I’ll build the system.",
    points: [
      "WhatsApp, booking and payment systems",
      "Automations that take manual work off your team",
      "From a rough idea to a working product",
    ],
    link: { href: "/build-with-me", label: "Start a project" },
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <path d="M10 6.5h4a3 3 0 0 1 3 3V14" />
      </>
    ),
  },
];

export default function TwoDoors() {
  return (
    <Section tone="alt" labelledBy="doors-h" className="border-y border-line">
      <SectionHeading id="doors-h" eyebrow="Two ways in" title="Learn it yourself, or have it built." />
      <Reveal className="grid gap-6 md:grid-cols-2">
        {doors.map((door) => (
          <Card key={door.label} interactive className="flex flex-col gap-5 md:!p-10">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs tracking-[0.18em] text-neon">{door.label}</span>
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" className="stroke-neon" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                {door.icon}
              </svg>
            </div>
            <h3 className="text-[30px] font-bold leading-tight tracking-[-0.02em]">{door.title}</h3>
            <ul className="flex flex-col gap-3 text-base leading-normal text-body">
              {door.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span aria-hidden="true" className="text-neon">→</span>
                  {p}
                </li>
              ))}
            </ul>
            <TextLink href={door.link.href} className="mt-auto">
              {door.link.label} <span aria-hidden="true">&nbsp;→</span>
            </TextLink>
          </Card>
        ))}
      </Reveal>
    </Section>
  );
}
