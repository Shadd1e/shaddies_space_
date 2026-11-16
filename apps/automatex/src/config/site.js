// Site-wide values for the Automate-X app. Secrets live in env vars only.
const trim = (url) => url.replace(/\/$/, "");

// This app: https://automatex.shaddies.space
export const SITE_URL = trim(process.env.NEXT_PUBLIC_SITE_URL || "https://automatex.shaddies.space");
// The main Shaddies.Space site (Learn, About, Build with me…)
export const MAIN_SITE_URL = trim(process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://shaddies.space");
// Set to ".shaddies.space" in production to share one login across both sites.
// Leave empty locally (cookies on localhost cannot use a domain).
export const AUTH_COOKIE_DOMAIN = process.env.NEXT_PUBLIC_AUTH_COOKIE_DOMAIN || undefined;
