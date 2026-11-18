"use client";

import { useEffect, useRef } from "react";
import usePrefersReducedMotion from "@/components/motion/usePrefersReducedMotion";

const DRIFT = 24; // px, away from the mouse (plan §5.2)

const groupA = [
  { rx: 300, ry: 160, rot: -25, stroke: "stroke-[rgba(77,121,255,0.55)]" },
  { rx: 270, ry: 190, rot: 40, stroke: "stroke-[var(--orbit-soft)]" },
  { rx: 230, ry: 120, rot: 75, stroke: "stroke-[rgba(77,121,255,0.35)]" },
  { rx: 310, ry: 90, rot: 10, stroke: "stroke-[var(--orbit-soft)]" },
];
const groupB = [
  { rx: 200, ry: 200, rot: 0, stroke: "stroke-[rgba(77,121,255,0.18)]" },
  { rx: 260, ry: 140, rot: -60, stroke: "stroke-[var(--orbit-soft)]" },
  { rx: 150, ry: 280, rot: 20, stroke: "stroke-[rgba(77,121,255,0.28)]" },
];

const Ellipses = ({ items }) =>
  items.map((e) => (
    <ellipse key={`${e.rx}-${e.ry}-${e.rot}`} cx="350" cy="350" rx={e.rx} ry={e.ry} transform={`rotate(${e.rot} 350 350)`} className={e.stroke} />
  ));

// Two groups of ellipses turning slowly in opposite directions (140s / 190s),
// drifting away from the mouse. Still for prefers-reduced-motion.
export default function HeroOrbits() {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!host || reduce || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = null;
    const setDrift = ({ x, y }) => {
      el.style.transform = `translate(${x}px, ${y}px)`;
    };
    const onMove = (e) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        const r = host.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        setDrift({ x: -nx * 2 * DRIFT, y: -ny * 2 * DRIFT });
      });
    };
    const onLeave = () => setDrift({ x: 0, y: 0 });
    host.addEventListener("mousemove", onMove);
    host.addEventListener("mouseleave", onLeave);
    return () => {
      host.removeEventListener("mousemove", onMove);
      host.removeEventListener("mouseleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduce]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute -right-16 top-10 w-[720px] max-w-[70%] opacity-90 transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.7,.2,1)] max-md:opacity-40"
    >
      {/* Each group is its own layer rotated as an HTML element, so the browser
          composites the spin on the GPU instead of repainting the SVG every frame. */}
      <div className="relative aspect-square w-full">
        <div className="absolute inset-0 animate-orbit-a will-change-transform">
          <svg viewBox="0 0 700 700" className="h-full w-full" fill="none" strokeWidth="1.2">
            <Ellipses items={groupA} />
          </svg>
        </div>
        <div className="absolute inset-0 animate-orbit-b will-change-transform">
          <svg viewBox="0 0 700 700" className="h-full w-full" fill="none" strokeWidth="1.2">
            <Ellipses items={groupB} />
          </svg>
        </div>
      </div>
    </div>
  );
}
