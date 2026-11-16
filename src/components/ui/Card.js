import { cx } from "./cx";

/**
 * Surface card. interactive adds the hover lift + soft blue glow (plan §5.4).
 * featured uses the stronger border.
 */
export default function Card({ as: Tag = "article", interactive = false, featured = false, className, children, ...props }) {
  return (
    <Tag
      className={cx(
        "rounded-card border bg-surface p-7 md:p-9",
        featured ? "border-line-strong" : "border-line",
        interactive &&
          "transition duration-300 ease-out hover:-translate-y-1 hover:border-line-strong hover:shadow-glow motion-reduce:hover:translate-y-0",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
