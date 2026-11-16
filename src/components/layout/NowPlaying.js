import { site } from "@/content/site";

const delays = ["[animation-delay:0s]", "[animation-delay:.2s]", "[animation-delay:.4s]", "[animation-delay:.6s]"];

// Tiny 4-bar equaliser + the track from src/content/site.js (plan §5.7).
// CSS only; the global reduced-motion rule stops the bars.
export default function NowPlaying() {
  if (!site.nowPlaying) return null;
  return (
    <p className="flex items-center gap-2.5 font-mono text-xs text-muted">
      <span aria-hidden="true" className="inline-flex h-3 items-end gap-0.5">
        {delays.map((d) => (
          <span key={d} className={`inline-block h-3 w-[3px] origin-bottom animate-eq rounded-sm bg-neon ${d}`} />
        ))}
      </span>
      <span>Now playing: {site.nowPlaying}</span>
    </p>
  );
}
