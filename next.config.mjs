/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Old routes removed in Phase 2 (plan §2/§3). Some targets are built in Phase 5.
  async redirects() {
    return [
      { source: "/solutions", destination: "/projects", permanent: true },
      { source: "/n8n", destination: "/learn/automation-playbook", permanent: true },
      { source: "/blueprint", destination: "/learn/automation-playbook", permanent: true },
      { source: "/courses", destination: "/learn", permanent: true },
      { source: "/contact", destination: "/build-with-me", permanent: true },
      { source: "/success", destination: "/payment/success", permanent: true },
      // Automate-X now lives in its own app (apps/automatex).
      { source: "/automatex", destination: "https://automatex.shaddies.space", permanent: true },
      { source: "/automatex/:path*", destination: "https://automatex.shaddies.space/:path*", permanent: true },
      { source: "/sign-in", destination: "https://automatex.shaddies.space/sign-in", permanent: true },
      { source: "/verify/:path*", destination: "https://automatex.shaddies.space/verify/:path*", permanent: true },
      // Unsubscribe links already sent by email (query string is kept).
      { source: "/api/automatex/unsubscribe", destination: "https://automatex.shaddies.space/api/automatex/unsubscribe", permanent: true },
      // Pages removed in Phase 2 (plan §0.1). Signl does not need to stay live.
      { source: "/cybersecurity/:path*", destination: "/learn", permanent: true },
      { source: "/web3/:path*", destination: "/learn", permanent: true },
      { source: "/signl/:path*", destination: "/", permanent: true },
      { source: "/signl-register.html", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [{
      // The service worker must always be re-checked so updates roll out.
      source: "/sw.js",
      headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }],
    }, {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        { key: "Strict-Transport-Security", value: "max-age=31536000" }
      ]
    }];
  }
};
export default nextConfig;
