"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fades content up 28px as it enters the viewport, once (plan §5.3).
 * Lightweight (IntersectionObserver + CSS transition, no animation library):
 * - Server HTML is fully visible, so no-JS visitors and crawlers see everything.
 * - Content already on screen at load stays put (no delay to first paint).
 * - Only content below the fold is hidden, then revealed when scrolled to.
 * - prefers-reduced-motion: nothing is hidden or moved.
 */
export default function Reveal({ as: Tag = "div", className = "", children, ...props }) {
  const ref = useRef(null);
  const [phase, setPhase] = useState("static"); // static | hidden | shown

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already visible

    setPhase("hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("shown");
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const motion =
    phase === "static"
      ? ""
      : `transition-[opacity,transform] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
          phase === "hidden" ? "translate-y-7 opacity-0" : "translate-y-0 opacity-100"
        }`;

  return (
    <Tag
      ref={ref}
      className={`${className} ${motion}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  );
}
