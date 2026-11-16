import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Eyebrow, Section, Tag, TextLink } from "@/components/ui";
import { Reveal } from "@/components/motion";
import CtaSection from "@/components/sections/CtaSection";
import ProductWordmark from "@/components/sections/projects/ProductWordmark";
import ProductVisual from "@/components/visuals/ProductVisual";
import { caseStudies, getProject } from "@/content/projects";
import { ogImages } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = getProject(params.slug);
  if (!p) return {};
  const title = `${p.name}: ${p.oneLiner}`;
  return {
    title,
    description: p.summary,
    openGraph: {
      title: `${title} | Shaddies.Space`,
      description: p.summary,
      type: "article",
      url: `/projects/${p.slug}`,
      images: ogImages(p.slug, `${p.name} case study`),
    },
    twitter: { card: "summary_large_image", images: [`/og/${p.slug}.png`] },
  };
}

// Two-column block: eyebrow + heading on the left, paragraphs on the right.
function Split({ id, eyebrow, title, paragraphs, className = "" }) {
  return (
    <section aria-labelledby={id}>
      <Container className={`flex flex-wrap gap-12 ${className}`}>
        <div className="flex-[1_1_280px]">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id={id} className="text-[clamp(26px,3vw,36px)] font-bold leading-[1.15] tracking-[-0.02em]">
            {title}
          </h2>
        </div>
        <div className="flex flex-[2_1_480px] flex-col gap-[18px] text-lg leading-[1.7] text-body">
          {paragraphs.map((text) => (
            <p key={text.slice(0, 40)}>{text}</p>
          ))}
        </div>
      </Container>
    </section>
  );
}

const h2 = "text-[clamp(26px,3vw,36px)] font-bold tracking-[-0.02em]";

// Plan §7.3, template docs/design/ProjectKipp.dc.html
export default function CaseStudyPage({ params }) {
  const p = getProject(params.slug);
  if (!p || !p.caseStudy) notFound();

  const i = caseStudies.findIndex((c) => c.slug === p.slug);
  const prev = caseStudies[(i - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(i + 1) % caseStudies.length];

  const meta = [
    { label: "MY ROLE", value: p.role },
    { label: "COMPANY", value: p.company },
    { label: "PLATFORMS", value: p.platforms },
    { label: "STATUS", value: p.status },
  ];

  return (
    <>
      <header className="bg-bg bg-stars">
        <Container className="pb-14 pt-[72px]">
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center font-mono text-xs tracking-[0.14em] text-muted hover:text-ink"
          >
            ← ALL PROJECTS
          </Link>
          <div className="mb-5 mt-7">
            <ProductWordmark name={p.visual} />
          </div>
          <h1 className="mb-10 max-w-[960px] text-[clamp(36px,4.8vw,62px)] font-bold leading-[1.06] tracking-[-0.035em]">
            {p.oneLiner}
          </h1>
          <dl className="grid gap-6 border-t border-line pt-7 sm:grid-cols-2 lg:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="mb-2 font-mono text-[11px] tracking-[0.16em] text-muted">{m.label}</dt>
                <dd className="text-[17px] font-semibold text-ink">{m.value}</dd>
              </div>
            ))}
          </dl>
          {p.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-5">
              {p.links.map((l) => (
                <TextLink key={l.href} href={l.href} external>
                  {l.label} <span aria-hidden="true">&nbsp;↗</span>
                </TextLink>
              ))}
            </div>
          )}
        </Container>
      </header>

      <Container>
        <div className="overflow-hidden rounded-3xl border border-line">
          <ProductVisual name={p.visual} className="md:!h-[460px]" />
        </div>
      </Container>

      <Split
        id="prob-h"
        eyebrow="THE PROBLEM"
        title={p.problemHeadline || "What was broken"}
        paragraphs={p.problem}
        className="pb-10 pt-24 md:pt-[104px]"
      />
      <Split
        id="built-h"
        eyebrow="WHAT I BUILT"
        title={p.builtHeadline || "What I built"}
        paragraphs={p.built}
        className="pb-10 pt-14"
      />

      {p.steps.length > 0 && (
        <section aria-labelledby="how-h">
          <Container className="py-[72px]">
            <Eyebrow>HOW IT WORKS</Eyebrow>
            <h2 id="how-h" className={`${h2} mb-10`}>
              {p.stepsHeadline || "From first message to done."}
            </h2>
            <Reveal as="ol" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {p.steps.map((s, n) => (
                <li
                  key={s.title}
                  className="flex flex-col gap-2.5 rounded-[18px] border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-glow motion-reduce:hover:translate-y-0"
                >
                  <span className="font-mono text-[13px] text-neon">{String(n + 1).padStart(2, "0")}</span>
                  <strong className="text-lg font-bold text-ink">{s.title}</strong>
                  <span className="text-[15px] leading-relaxed text-soft">{s.text}</span>
                </li>
              ))}
            </Reveal>
          </Container>
        </section>
      )}

      <Section tone="alt" className="border-y border-line" labelledBy="feat-h">
        <Eyebrow>WHAT&rsquo;S INSIDE</Eyebrow>
        <h2 id="feat-h" className={`${h2} mb-10`}>
          {p.featuresHeadline || "What’s inside"}
        </h2>
        <Reveal className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {p.features.map((f) => (
            <div key={f.title} className="flex flex-col gap-2">
              <strong className="text-lg font-bold text-ink">{f.title}</strong>
              <span className="text-[15px] leading-relaxed text-soft">{f.text}</span>
            </div>
          ))}
        </Reveal>
      </Section>

      {p.results && (
        <Split id="results-h" eyebrow="RESULTS" title="Where it is now" paragraphs={[p.results]} className="pb-4 pt-20" />
      )}

      <section aria-labelledby="tech-h">
        <Container className="flex flex-wrap items-start gap-12 py-20">
          <div className="flex-[1_1_280px]">
            <Eyebrow>BUILT WITH</Eyebrow>
            <h2 id="tech-h" className={h2}>
              The stack
            </h2>
          </div>
          <ul className="flex flex-[2_1_480px] flex-wrap gap-2.5">
            {p.stack.map((s) => (
              <li key={s}>
                <Tag size="lg" className="text-body">
                  {s}
                </Tag>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <nav aria-label="More projects" className="border-t border-line">
        <Container className="flex flex-wrap items-center justify-between gap-6 py-10">
          <Link href={`/projects/${prev.slug}`} className="group flex min-h-[44px] flex-col">
            <span className="font-mono text-[11px] tracking-[0.16em] text-muted">PREVIOUS PROJECT</span>
            <span className="text-lg font-bold text-neon group-hover:text-neon-soft">← {prev.name}</span>
          </Link>
          <Link href={`/projects/${next.slug}`} className="group flex min-h-[44px] flex-col text-right">
            <span className="font-mono text-[11px] tracking-[0.16em] text-muted">NEXT PROJECT</span>
            <span className="text-lg font-bold text-neon group-hover:text-neon-soft">{next.name} →</span>
          </Link>
        </Container>
      </nav>

      <CtaSection
        title="Want something like this for your business?"
        actions={[{ label: "Start a project", href: "/build-with-me" }]}
      />
    </>
  );
}
