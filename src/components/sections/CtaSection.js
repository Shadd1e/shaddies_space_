import { Button, Container } from "@/components/ui";

/**
 * Closing call to action on a starfield.
 * actions: [{ label, href, variant }]
 */
export default function CtaSection({ id = "cta-h", title, text, actions = [] }) {
  return (
    <section aria-labelledby={id} className="border-t border-line bg-bg bg-stars">
      <Container className="py-24 md:py-[120px]">
        <div className="mx-auto flex max-w-[832px] flex-col items-center gap-6 text-center">
        <h2 id={id} className="text-[clamp(32px,4.4vw,54px)] font-bold leading-[1.08] tracking-[-0.03em]">
          {title}
        </h2>
        {text && <p className="max-w-[560px] text-lg leading-relaxed text-soft">{text}</p>}
        {actions.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3.5">
            {actions.map((a) => (
              <Button key={a.href} href={a.href} variant={a.variant || "primary"} className="min-h-[52px] px-7 text-base">
                {a.label}
              </Button>
            ))}
          </div>
        )}
        </div>
      </Container>
    </section>
  );
}
