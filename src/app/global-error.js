"use client";

import { useEffect } from "react";
import "./globals.css";

// Last-resort error page: replaces the root layout, so it brings its own <html>.
// Plain styles only (fonts from the root layout are not available here).
export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error("Global error:", error?.digest || "", error?.message || error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-bg bg-stars font-[system-ui,sans-serif] text-ink">
        <main className="mx-auto flex min-h-screen max-w-[620px] flex-col justify-center px-6">
          <p className="mb-6 font-mono text-sm font-bold tracking-logo text-neon">SHADDIES.SPACE</p>
          <h1 className="mb-5 text-4xl font-bold leading-tight">Something broke on our side.</h1>
          <p className="mb-9 text-lg leading-relaxed text-soft">It&rsquo;s not you. Try again in a moment.</p>
          <div className="flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={() => reset()}
              className="min-h-[48px] rounded-full bg-neon px-6 font-bold text-bg"
            >
              Try again
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- the router may be broken here */}
            <a href="/" className="inline-flex min-h-[48px] items-center rounded-full border border-line-strong px-6 font-bold text-ink">
              Go home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
