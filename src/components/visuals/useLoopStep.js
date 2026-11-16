"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import useInViewport from "@/components/motion/useInViewport";

/**
 * Drives a looping step animation: 0 → max, then back to 0, every `interval` ms.
 * - Renders `final` on the server and for prefers-reduced-motion (the finished scene).
 * - Starts from 0 the first time it scrolls into view, and pauses off-screen.
 */
export default function useLoopStep({ max, interval, final }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const active = useInViewport(ref);
  const [step, setStep] = useState(final);
  const started = useRef(false);

  useEffect(() => {
    if (reduce) {
      setStep(final);
      return;
    }
    if (!active) return;
    if (!started.current) {
      started.current = true;
      setStep(0);
    }
    const id = setInterval(() => setStep((s) => (s >= max ? 0 : s + 1)), interval);
    return () => clearInterval(id);
  }, [reduce, active, max, interval, final]);

  return [ref, step];
}

// Classes for a bubble that fades/slides in when `on` becomes true.
export const appear = (on) =>
  `transition duration-[450ms] ease-out ${on ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`;
