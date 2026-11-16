/** @type {import('tailwindcss').Config} */
// Design tokens: docs/REDESIGN_PLAN.md §4. Dark only.
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,mdx}",
    "./src/components/**/*.{js,jsx,mdx}",
    "./src/content/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#050810", // page background
        "bg-2": "#080d1a", // alternate sections, footer
        surface: "#0d1526", // cards
        line: "rgba(77,121,255,0.14)", // borders, dividers
        "line-strong": "rgba(77,121,255,0.45)", // hover borders, outline buttons
        neon: "#4d79ff", // accent, links, primary button
        "neon-soft": "#8aa6ff", // link hover
        ink: "#e8eaf0", // headings, main text
        body: "#c4c8d4", // body text
        soft: "#b4b9c7", // secondary paragraphs
        muted: "#8b91a3", // labels, captions (4.5:1 on bg)
        // Product brand colours: only inside product visuals and case-study headers
        shoppr: { green: "#25D366", chat: "#0b141a", panel: "#1f2c34", bubble: "#005c4b" },
        sunpay: { gold: "#F5A623", black: "#070709", brown: "#17100A" },
        kipp: { milk: "#FAF7F0", mint: "#CFF2E3", "mint-dark": "#2f9e74", "on-mint": "#1E6B4E", ink: "#1d2b25" },
      },
      fontFamily: {
        sans: ["var(--font-syne)", "system-ui", "sans-serif"],
        mono: ["var(--font-space-mono)", "ui-monospace", "monospace"],
        logo: ["var(--font-asimovian)", "var(--font-space-mono)", "monospace"],
        jakarta: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
        dm: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        h1: ["clamp(40px, 6vw, 76px)", { lineHeight: "1.05", letterSpacing: "-0.035em" }],
        h2: ["clamp(30px, 3.6vw, 44px)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
      },
      letterSpacing: {
        eyebrow: "0.2em",
        logo: "0.3em",
      },
      borderRadius: {
        card: "20px",
      },
      maxWidth: {
        container: "1200px",
      },
      boxShadow: {
        glow: "0 18px 48px rgba(77,121,255,.18)",
      },
      keyframes: {
        blink: { "0%,49%": { opacity: "1" }, "50%,100%": { opacity: "0" } },
        spin: { to: { transform: "rotate(360deg)" } },
        "spin-reverse": { to: { transform: "rotate(-360deg)" } },
        marquee: { to: { transform: "translateX(-50%)" } },
        eq: { "0%,100%": { transform: "scaleY(.3)" }, "50%": { transform: "scaleY(1)" } },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        "orbit-a": "spin 140s linear infinite",
        "orbit-b": "spin-reverse 190s linear infinite",
        marquee: "marquee 40s linear infinite",
        eq: "eq 1s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
