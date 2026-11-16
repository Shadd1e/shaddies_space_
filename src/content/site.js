import { siteConfig } from "@/config/site";

export const site = {
  name: "Shaddies.Space",
  wordmark: "SHADDIES.SPACE",
  tagline: "Make technology work for you.",
  positioning: "I build systems for businesses, and run a few of my own.",
  description:
    "Shaddie builds systems for businesses and runs a few of his own. Learn how he does it, or have him build yours.",

  // Owner edits this whenever. Shown in the footer.
  nowPlaying: "Chopin, Nocturne in E-flat, Op. 9 No. 2",
  // [PLACEHOLDER: owner to supply]
  city: "[CITY]",
};

export const nav = {
  links: [
    { href: "/projects", label: "Projects" },
    { href: "/learn", label: "Learn" },
    { href: "/about", label: "About" },
  ],
  cta: { href: "/build-with-me", label: "Build with me" },
};

export const footerLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/learn", label: "Learn" },
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
  ...siteConfig.socials.map((s) => ({ ...s, external: true })),
];

// Share images in public/og/ (1200×630). Pages that set their own openGraph
// must include images too, because Next.js replaces the whole openGraph object.
export const ogImages = (name = "default", alt = `${site.name}: ${site.positioning}`) => [
  { url: `/og/${name}.png`, width: 1200, height: 630, alt },
];
