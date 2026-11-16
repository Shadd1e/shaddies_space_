"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { cx } from "@/components/ui";

// YouTube / Vimeo URL → privacy-friendly embed URL (autoplays after the click).
function toEmbedUrl(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}?autoplay=1&rel=0`;
    if (host.endsWith("youtube.com")) {
      const id = u.searchParams.get("v") || u.pathname.split("/").pop();
      return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    }
    if (host.endsWith("vimeo.com")) {
      const id = u.pathname.split("/").filter(Boolean).pop();
      return `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`;
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Lazy video: a styled poster with a play button; the iframe loads only on click.
 * With no URL configured it shows a neutral poster instead.
 * Once playing, a "Trouble playing?" line offers a text summary and the direct
 * link, in case the video service fails (docs/STATES.md §5).
 */
export default function VideoEmbed({ url, title, caption, summary, className }) {
  const [playing, setPlaying] = useState(false);
  const src = toEmbedUrl(url);

  const base = "relative aspect-video w-full overflow-hidden rounded-card border border-line bg-surface bg-stars";
  const frame = cx(base, className);

  if (playing && src) {
    return (
      <div className={className}>
        <div className={base}>
          <iframe
            src={src}
            title={title}
            className="absolute inset-0 h-full w-full"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
        <details className="mt-3 text-sm text-muted">
          <summary className="inline-flex min-h-[44px] cursor-pointer items-center hover:text-ink">Trouble playing the video?</summary>
          <p className="pb-2 leading-relaxed text-soft">
            {summary && <>{summary} </>}
            <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold">
              Watch it directly ↗
            </a>
          </p>
        </details>
      </div>
    );
  }

  return (
    <div className={frame}>
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_45%,rgba(77,121,255,0.22),transparent_70%)]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
        {src ? (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-neon text-bg shadow-glow transition hover:scale-105 motion-reduce:hover:scale-100"
          >
            <Play size={30} fill="currentColor" aria-hidden="true" />
            <span className="sr-only">Play video: {title}</span>
          </button>
        ) : (
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-line-strong text-muted" aria-hidden="true">
            <Play size={30} />
          </span>
        )}
        <span className="font-mono text-xs uppercase tracking-eyebrow text-soft">{src ? caption : "Video on the way"}</span>
      </div>
    </div>
  );
}
