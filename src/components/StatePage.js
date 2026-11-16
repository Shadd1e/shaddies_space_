import Link from "next/link";
import { site } from "@/content/site";

/**
 * Whole-page state (docs/STATES.md §1, §6): dark starfield, one short heading,
 * one sentence, one or two actions. Used by 404, error, maintenance and offline.
 * Kept free of client hooks so error and offline pages can reuse it.
 *
 * actions: [{ label, href } | { label, onClick }] (first one is primary)
 */
export default function StatePage({ eyebrow, title, text, actions = [], children }) {
  return (
    <main className="flex min-h-screen flex-col bg-bg bg-stars">
      <div className="mx-auto w-full max-w-container px-6 py-6">
        <Link href="/" className="font-logo text-sm font-bold tracking-logo text-neon hover:text-neon-soft">
          {site.wordmark}
        </Link>
      </div>
      <div className="mx-auto flex w-full max-w-container flex-1 items-center px-6 pb-24">
        <div className="max-w-[620px]">
          {eyebrow && <p className="mb-4 font-mono text-xs uppercase tracking-eyebrow text-neon">{eyebrow}</p>}
          <h1 className="mb-5 text-[clamp(32px,4.6vw,52px)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">{title}</h1>
          <p className="mb-9 text-lg leading-relaxed text-soft">{text}</p>
          {children}
          {actions.length > 0 && (
            <div className="flex flex-wrap gap-3.5">
              {actions.map((a, i) => {
                const cls =
                  "inline-flex min-h-[48px] items-center justify-center rounded-full px-6 text-[15px] font-bold transition " +
                  (i === 0
                    ? "bg-neon text-bg hover:text-bg hover:shadow-glow"
                    : "border border-line-strong text-ink hover:border-neon hover:text-ink");
                return a.href ? (
                  <Link key={a.label} href={a.href} className={cls}>
                    {a.label}
                  </Link>
                ) : (
                  <button key={a.label} type="button" onClick={a.onClick} className={cls}>
                    {a.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
