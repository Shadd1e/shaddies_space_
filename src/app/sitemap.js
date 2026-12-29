import { siteConfig } from "@/config/site";
import { caseStudies } from "@/content/projects";

export default function sitemap() {
  const pages = ["", "/projects", "/learn", "/learn/automation-playbook", "/learn/build-software", "/build-with-me", "/about", "/privacy"];
  const now = new Date();
  return [
    ...pages.map((p) => ({ url: `${siteConfig.url}${p}`, lastModified: now })),
    ...caseStudies.map((p) => ({ url: `${siteConfig.url}/projects/${p.slug}`, lastModified: now })),
  ];
}
