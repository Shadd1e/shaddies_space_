import { Button, Container, Eyebrow } from "@/components/ui";
import { buildCourse as c } from "@/content/buildCourse";

export default function CourseBanner() {
  return (
    <aside aria-label={c.name} className="border-b border-line bg-bg-2">
      <Container className="flex flex-wrap items-center justify-between gap-5 py-6">
        <div>
          <Eyebrow>New live course · {c.dates}</Eyebrow>
          <p className="text-2xl font-bold">{c.name}</p>
          <p className="text-soft">{c.time} · {c.priceLabel}</p>
        </div>
        <Button href={c.href}>See modules and register</Button>
      </Container>
    </aside>
  );
}
