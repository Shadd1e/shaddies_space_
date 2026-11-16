import { Section } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { testimonials } from "@/content/testimonials";
import SectionHeading from "./SectionHeading";
import TestimonialCard from "./TestimonialCard";

export default function TestimonialsSection({ tone = "default", bordered = false }) {
  return (
    <Section labelledBy="quotes-h" tone={tone} bordered={bordered}>
      <SectionHeading id="quotes-h" eyebrow="In their words" title="What working with me is like." />
      <Reveal className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <TestimonialCard key={t.id} testimonial={t} />
        ))}
      </Reveal>
    </Section>
  );
}
