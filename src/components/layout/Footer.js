import Link from "next/link";
import { footerLinks, site } from "@/content/site";
import { Container } from "@/components/ui";
import NowPlaying from "./NowPlaying";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg-2">
      <Container className="flex flex-wrap items-center justify-between gap-6 py-10">
        <div className="flex flex-col gap-1.5">
          <span className="font-logo text-[13px] font-bold tracking-logo text-neon">{site.wordmark}</span>
          <span className="text-sm text-muted">
            {site.tagline} © {new Date().getFullYear()}
          </span>
          <NowPlaying />
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {footerLinks.map((link) => (
            <li key={link.label}>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-neon"
                >
                  {link.label}
                </a>
              ) : (
                <Link href={link.href} className="inline-flex min-h-[44px] items-center text-body hover:text-ink">
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
