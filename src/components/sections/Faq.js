import { Plus } from "lucide-react";
import { Section } from "@/components/ui";
import SectionHeading from "./SectionHeading";

// Accordion built on <details>/<summary>: keyboard and screen-reader friendly, no JS.
export default function Faq({ id = "faq-h", title = "Questions people ask", items, tone = "alt" }) {
  return (
    <Section tone={tone} bordered labelledBy={id}>
      <SectionHeading id={id} eyebrow="FAQ" title={title} />
      <div className="max-w-[820px] divide-y divide-line border-y border-line">
        {items.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-ink hover:text-neon [&::-webkit-details-marker]:hidden">
              {item.q}
              <Plus
                size={20}
                aria-hidden="true"
                className="shrink-0 text-neon transition-transform duration-200 group-open:rotate-45"
              />
            </summary>
            <p className="pb-6 pr-10 text-base leading-[1.7] text-body">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
