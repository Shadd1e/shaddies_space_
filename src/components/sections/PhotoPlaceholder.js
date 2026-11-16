import { cx } from "@/components/ui";

// [PLACEHOLDER: owner photo at the grand piano]. Swap for next/image once supplied.
export default function PhotoPlaceholder({ className }) {
  return (
    <div
      role="img"
      aria-label="Placeholder for a photo of Shaddie at the grand piano"
      className={cx(
        "flex aspect-[4/5] items-center justify-center rounded-3xl border border-dashed border-ink/25 bg-surface p-6 text-center font-mono text-xs leading-loose tracking-[0.14em] text-muted",
        className,
      )}
    >
      YOUR PHOTO
      <br />
      at the grand piano
    </div>
  );
}
