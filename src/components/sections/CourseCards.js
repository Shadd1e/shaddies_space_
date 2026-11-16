import { Button, Card, Pill } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { automateX, automationPlaybook } from "@/content/courses";

const Check = ({ children }) => (
  <li className="flex gap-3">
    <span aria-hidden="true" className="text-neon">✓</span>
    {children}
  </li>
);

export function BlueprintBonus() {
  const { bonus } = automationPlaybook;
  return (
    <div className="flex flex-1 basis-[220px] flex-col gap-2.5 rounded-[14px] border border-dashed border-line-strong bg-neon/[0.08] p-5">
      <span className="font-mono text-[11px] tracking-[0.16em] text-neon">{bonus.label}</span>
      <strong className="text-[19px] font-bold text-ink">{bonus.name}</strong>
      <ul className="flex flex-col gap-2 text-sm leading-snug text-body">
        {bonus.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export const cohortLine = () =>
  `Next cohort: ${automationPlaybook.cohort.date} · ${automationPlaybook.cohort.seats} seats`;

// Automate-X (free) + The Automation Playbook (featured). Used on Home and Learn.
export default function CourseCards() {
  const ax = automateX;
  const pb = automationPlaybook;
  return (
    <Reveal className="flex flex-wrap items-stretch gap-6">
      <Card interactive className="flex flex-[1_1_360px] flex-col gap-[18px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs tracking-[0.16em] text-neon">{ax.step}</span>
          <Pill>{ax.priceLabel}</Pill>
        </div>
        <h3 className="text-[30px] font-bold tracking-[-0.02em]">{ax.name}</h3>
        <p className="text-base leading-relaxed text-body">{ax.summary}</p>
        <ul className="flex flex-col gap-3 text-[15px] leading-normal text-body">
          {ax.features.map((f) => (
            <Check key={f}>{f}</Check>
          ))}
        </ul>
        <Button href={ax.cta.href} variant="outline" className="mt-auto w-full">
          {ax.cta.label}
        </Button>
      </Card>

      <article className="flex flex-[1.35_1_460px] flex-col gap-[18px] rounded-card border-[1.5px] border-transparent p-7 [background:linear-gradient(rgb(var(--c-surface)),rgb(var(--c-surface)))_padding-box,linear-gradient(135deg,rgb(var(--c-neon)),rgb(var(--c-neon)/0.2))_border-box] md:p-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs tracking-[0.16em] text-neon">{pb.step}</span>
          <Pill variant="solid">{pb.priceLabel}</Pill>
        </div>
        <h3 className="text-[30px] font-bold tracking-[-0.02em]">{pb.name}</h3>
        <p className="text-base leading-relaxed text-body">{pb.summary}</p>
        <div className="flex flex-wrap gap-6">
          <ul className="flex flex-1 basis-[220px] flex-col gap-3 text-[15px] leading-normal text-body">
            {pb.features.map((f) => (
              <Check key={f}>{f}</Check>
            ))}
          </ul>
          <BlueprintBonus />
        </div>
        <p className="mt-1 font-mono text-xs text-muted">{cohortLine()}</p>
        <Button href={pb.cta.href} className="mt-auto w-full">
          {pb.cta.label}
        </Button>
      </article>
    </Reveal>
  );
}
