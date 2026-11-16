import { cx } from "./cx";

// Small uppercase Space Mono label above headings.
export default function Eyebrow({ as: Tag = "p", className, children }) {
  return (
    <Tag className={cx("mb-3.5 font-mono text-xs uppercase tracking-eyebrow text-neon", className)}>
      {children}
    </Tag>
  );
}
