import { Tag, TextLink, cx } from "@/components/ui";
import { Reveal } from "@/components/motion";
import ProductVisual from "@/components/visuals/ProductVisual";

// Large alternating venture card (Projects page).
export default function VentureFeature({ project, reverse = false }) {
  return (
    <Reveal>
    <article
      className={cx(
        "flex flex-wrap items-center gap-10 rounded-3xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-glow motion-reduce:hover:translate-y-0",
        reverse && "flex-row-reverse",
      )}
    >
      <div className="flex-[1_1_460px] overflow-hidden rounded-2xl max-sm:flex-[1_1_100%]">
        <ProductVisual name={project.visual} />
      </div>
      <div className="flex flex-[1_1_420px] flex-col gap-4 p-3 max-sm:flex-[1_1_100%]">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          {project.role} · {project.company.replace(/ Limited$/, "")}
        </span>
        <h3 className="text-[34px] font-bold tracking-[-0.02em]">{project.name}</h3>
        <p className="text-[19px] leading-normal text-ink">{project.oneLiner}</p>
        <p className="text-base leading-[1.65] text-soft">{project.summary}</p>
        <div className="flex flex-wrap gap-2">
          {project.cardTags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <div className="flex flex-wrap gap-5">
          <TextLink href={`/projects/${project.slug}`}>
            Read the case study <span aria-hidden="true">&nbsp;→</span>
            <span className="sr-only">: {project.name}</span>
          </TextLink>
          {project.links.map((l) => (
            <TextLink key={l.href} href={l.href} external className="font-semibold text-body hover:text-ink">
              {l.label} <span aria-hidden="true">&nbsp;↗</span>
            </TextLink>
          ))}
        </div>
      </div>
    </article>
    </Reveal>
  );
}
