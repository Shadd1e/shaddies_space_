import Container from "./Container";
import { cx } from "./cx";

const tones = {
  default: "bg-bg",
  alt: "bg-bg-2",
  stars: "bg-bg bg-stars",
};

/**
 * Page section with standard vertical rhythm (~96–112px on desktop).
 * tone: "default" | "alt" | "stars". bordered adds the thin top divider.
 */
export default function Section({
  id,
  labelledBy,
  tone = "default",
  bordered = false,
  className,
  containerClassName,
  children,
  ...props
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx(tones[tone], bordered && "border-t border-line", className)}
      {...props}
    >
      <Container className={cx("py-20 md:py-24 lg:py-28", containerClassName)}>{children}</Container>
    </section>
  );
}
