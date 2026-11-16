import Link from "next/link";
import { cx } from "./cx";

const base =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-bold " +
  "transition duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants = {
  // Dark text on blue: white on this blue fails contrast.
  primary: "bg-neon text-bg hover:text-bg hover:shadow-glow",
  outline: "border border-line-strong text-ink hover:border-neon hover:text-ink",
};

const isExternal = (href) => /^(https?:|mailto:|tel:)/.test(href);

/**
 * Renders a Next.js <Link> for internal hrefs, an <a> for external ones,
 * and a <button> when there is no href.
 */
export default function Button({ href, variant = "primary", className, children, ...props }) {
  const classes = cx(base, variants[variant], className);

  if (!href) {
    return (
      <button type="button" className={classes} {...props}>
        {children}
      </button>
    );
  }
  if (isExternal(href)) {
    // Other sites open in a new tab; our own subdomains (e.g. Automate-X) do not.
    const newTab = href.startsWith("http") && !/^https?:\/\/([a-z0-9-]+\.)*shaddies\.space/i.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
