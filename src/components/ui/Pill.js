import { cx } from "./cx";

const variants = {
  // e.g. "Free", status badges
  soft: "bg-neon/15 text-neon-soft",
  // e.g. a price on a featured card
  solid: "bg-neon text-bg",
};

// Filled badge for prices and statuses.
export default function Pill({ variant = "soft", className, children }) {
  return (
    <span className={cx("inline-flex items-center rounded-full px-3 py-1.5 text-[13px] font-bold", variants[variant], className)}>
      {children}
    </span>
  );
}
