"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { Button, Container, cx } from "@/components/ui";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md"
    >
      <Container className="flex min-h-[68px] items-center justify-between gap-4 py-3">
        <Link
          href="/"
          className="font-logo text-sm font-bold tracking-logo text-neon hover:text-neon-soft"
        >
          {site.wordmark}
        </Link>

        <div className="flex items-center gap-3 md:gap-7">
        <div className="hidden items-center gap-7 md:flex">
          {nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cx(
                "text-[15px] font-medium hover:text-ink",
                isActive(link.href) ? "text-ink" : "text-body",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
          <ThemeToggle />
          <Button href={nav.cta.href} className="hidden px-5 text-sm md:inline-flex">
            {nav.cta.label}
          </Button>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink hover:border-line-strong md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
        </div>
      </Container>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-bg md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {nav.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className="flex min-h-[44px] items-center text-base font-medium text-ink hover:text-neon"
              >
                {link.label}
              </Link>
            ))}
            <Button href={nav.cta.href} className="mt-3 w-full">
              {nav.cta.label}
            </Button>
          </Container>
        </div>
      )}
    </nav>
  );
}
