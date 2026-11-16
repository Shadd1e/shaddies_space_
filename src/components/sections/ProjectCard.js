import { Card, Tag, TextLink } from "@/components/ui";
import ProductVisual from "@/components/visuals/ProductVisual";

// Compact venture card with animated visual (Home "Systems I've built").
export default function ProjectCard({ project }) {
  return (
    <Card interactive className="flex flex-col overflow-hidden !p-0">
      <ProductVisual name={project.visual} />
      <div className="flex flex-1 flex-col gap-3 p-7">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          {project.role} · {project.companyShort}
        </span>
        <h3 className="text-[26px] font-bold tracking-[-0.01em]">{project.name}</h3>
        <p className="text-base leading-relaxed text-body">{project.oneLiner}</p>
        <div className="mt-1 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <TextLink href={`/projects/${project.slug}`} className="mt-auto pt-2 text-[15px]">
          Read the case study <span aria-hidden="true">→</span>
          <span className="sr-only">: {project.name}</span>
        </TextLink>
      </div>
    </Card>
  );
}
