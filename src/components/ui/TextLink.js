import Link from "next/link";
import { cx } from "./cx";

// Bold blue text link with a 44px touch target, e.g. "Read the case study →".
export default function TextLink({ href, external = false, className, children }) {
  const classes = cx("inline-flex min-h-[44px] items-center font-bold text-neon hover:text-neon-soft", className);
  if (external) {
    return (
      <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
