import { Card } from "@/components/ui";

export const testimonialCaption = (t) =>
  t.role ? `${t.role}, ${t.company}` : `${t.company}, ${t.project.charAt(0).toLowerCase()}${t.project.slice(1)}`;

// Large quote card (Home and About "In their words").
export default function TestimonialCard({ testimonial: t }) {
  return (
    <Card as="figure" interactive className="m-0 flex flex-col gap-6 !p-8">
      <svg aria-hidden="true" width="32" height="24" viewBox="0 0 32 24" className="fill-neon">
        <path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h6v12zm18 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h6v12z" />
      </svg>
      <blockquote className="text-lg leading-relaxed text-ink">{t.quote}</blockquote>
      <figcaption className="mt-auto flex flex-col gap-1">
        <span className="text-base font-bold text-ink">{t.name}</span>
        <span className="text-sm text-muted">{testimonialCaption(t)}</span>
      </figcaption>
    </Card>
  );
}
