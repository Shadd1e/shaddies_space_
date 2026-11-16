"use client";

import { useEffect, useState } from "react";

/**
 * Hydration-safe reduced-motion check.
 * Always false on the server AND on the first client render (so the HTML
 * matches), then updates after mount and whenever the OS setting changes.
 * Use this, not framer-motion's useReducedMotion, whenever the value changes
 * what gets rendered.
 */
export default function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  return reduce;
}
