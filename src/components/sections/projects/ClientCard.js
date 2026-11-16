import { Card } from "@/components/ui";
import { getTestimonial } from "@/content/testimonials";

// Client work card with a short quote (Projects page).
export default function ClientCard({ project }) {
  const t = getTestimonial(project.testimonial);
  return (
    <Card interactive className="flex flex-col gap-4 !p-8">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-neon">{project.category}</span>
      <h3 className="text-2xl font-bold">{project.name}</h3>
      <p className="text-base leading-relaxed text-body">{project.oneLiner}</p>
      {t && (
        <figure className="mt-auto flex flex-col gap-4">
          <blockquote className="mt-2 border-t border-line pt-[18px] text-base leading-relaxed text-ink">
            &ldquo;{t.short}&rdquo;
          </blockquote>
          <figcaption className="text-sm text-muted">
            <strong className="font-bold text-ink">{t.name}</strong>
            {t.role && `, ${t.role}`}
          </figcaption>
        </figure>
      )}
    </Card>
  );
}
