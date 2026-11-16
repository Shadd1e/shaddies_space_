import { Eyebrow, TextLink, cx } from "@/components/ui";

/**
 * Eyebrow + h2 (+ optional intro and a link on the right).
 * `id` goes on the h2 so the section can use aria-labelledby.
 */
export default function SectionHeading({ id, eyebrow, title, intro, link, className }) {
  return (
    <div className={cx("mb-12 flex flex-wrap items-end justify-between gap-6", className)}>
      <div className="max-w-[680px]">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 id={id} className="text-h2 font-bold">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-[620px] text-[17px] leading-relaxed text-soft">{intro}</p>}
      </div>
      {link && <TextLink href={link.href}>{link.label}</TextLink>}
    </div>
  );
}
