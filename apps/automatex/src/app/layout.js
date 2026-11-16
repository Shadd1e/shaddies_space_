import "./globals.css";
import FlowBackground from "@/components/FlowBackground";

export const metadata = {
  title: "Automate-X | Shaddies.Space",
  description: "Automate-X: a free, self-paced automation course from Shaddies.Space.",
  icons: { icon: "/favicon.ico" },
};

const themeScript = `(() => { try { const saved = localStorage.getItem('ss_theme_preference'); const dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches; document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light'); } catch (_) {} })();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body style={{ margin: 0, padding: 0, background: "var(--bg)", color: "var(--text)", overflowX: "hidden" }}>
        <FlowBackground />
        <div style={{ position: "relative", zIndex: 10 }}>{children}</div>
      </body>
    </html>
  );
}
