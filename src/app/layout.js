import { DM_Sans, Inter, Plus_Jakarta_Sans, Space_Mono, Syne } from "next/font/google";
import localFont from "next/font/local";
import FlowBackground from "@/components/layout/FlowBackground";
import ServiceWorker from "@/components/layout/ServiceWorker";
import { ogImages, site } from "@/content/site";
import { siteConfig } from "@/config/site";
import "./globals.css";

// Site fonts (plan §4)
const syne = Syne({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-syne", display: "swap" });
const spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-space-mono", display: "swap" });
const asimovian = localFont({ src: "./fonts/Asimovian-Regular.woff2", variable: "--font-asimovian", display: "swap" });

// Product brand fonts: only used inside product visuals, so not preloaded.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", preload: false });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap", preload: false });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap", preload: false });

const fontVariables = [syne, spaceMono, asimovian, jakarta, inter, dmSans].map((f) => f.variable).join(" ");

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${site.name}: Learn it. Build it. Put it to work.`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  icons: { icon: "/favicon.ico" },
  openGraph: { type: "website", siteName: site.name, locale: "en_NG", images: ogImages() },
  twitter: { card: "summary_large_image", site: "@shaddiesspace", images: ["/og/default.png"] },
};

export const viewport = {
  themeColor: "#050810",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <FlowBackground />
        <ServiceWorker />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
