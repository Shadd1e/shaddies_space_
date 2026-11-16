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
    ];
  },
  async headers() {
    return [{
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
