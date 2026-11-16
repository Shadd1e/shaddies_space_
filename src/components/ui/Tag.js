import { cx } from "./cx";

// Small outlined chip for tech stack and project tags.
export default function Tag({ size = "sm", className, children }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border border-[rgba(77,121,255,0.25)] text-soft",
        size === "lg" ? "px-4 py-2.5 text-sm" : "px-2.5 py-1.5 text-xs",
        className,
      )}
    >
      {children}
    </span>
  );
}
