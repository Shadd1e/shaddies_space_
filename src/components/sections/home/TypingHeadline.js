"use client";

import { useEffect, useState } from "react";
import usePrefersReducedMotion from "@/components/motion/usePrefersReducedMotion";

const SPEED = 45; // ms per character (plan §5.1)

/**
 * Types line A, then line B, with a blinking blue cursor.
 * - The full text is always drawn faintly underneath (a "type over" effect). It
 *   reserves the headline's height so nothing jumps, and it paints at first
 *   paint, so the headline doesn't hold back Largest Contentful Paint.
 * - Screen readers get the full sentence once (sr-only), not the typing.
 * - Reduced motion: the full headline shows straight away. Without JS, a
 *   <noscript> rule reveals the reserved full text.
 */
export default function TypingHeadline({ lineA, lineB, className = "" }) {
  const reduce = usePrefersReducedMotion();
  const total = lineA.length + lineB.length;
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) {
      setCount(total);
      return;
    }
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= total) {
          clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, SPEED);
    return () => clearInterval(id);
  }, [reduce, total]);

  const n = count;
  const typedA = lineA.slice(0, Math.min(n, lineA.length));
  const typedB = lineB.slice(0, Math.max(0, n - lineA.length));
  const cursorOnA = !reduce && n < lineA.length;
  const cursorOnB = !reduce && !cursorOnA;

  const cursor = (
    <span aria-hidden="true" className="animate-blink text-neon">
      |
    </span>
  );

  return (
    <>
    <noscript>
      <style>{".typing-ph{opacity:1!important}.typing-live{display:none!important}"}</style>
    </noscript>
    <h1 className={className}>
      <span className="sr-only">
        {lineA} {lineB}
      </span>
      <span aria-hidden="true" className="relative block text-ink">
        <span className="typing-ph opacity-[0.12]">{lineA}</span>
        <span className="typing-live absolute inset-0">
          {typedA}
          {cursorOnA && cursor}
        </span>
      </span>
      <span aria-hidden="true" className="relative block text-neon">
        <span className="typing-ph opacity-[0.12]">{lineB}</span>
        <span className="typing-live absolute inset-0">
          {typedB}
          {cursorOnB && cursor}
        </span>
      </span>
    </h1>
    </>
  );
}
