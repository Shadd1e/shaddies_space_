"use client";

import { useEffect, useRef } from "react";

const POINTS = 60;
const LINK_DISTANCE = 150;

// Faint drifting constellation behind the whole site (desktop only: on phones
// and tablets the CSS starfield is enough and saves battery and main-thread
// time). Starts once the browser is idle, draws one still frame for
// prefers-reduced-motion, and pauses while the tab is hidden.
export default function FlowBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0;
    let h = 0;
    let raf = null;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();

    const points = Array.from({ length: POINTS }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 0.8;
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DISTANCE) {
            ctx.strokeStyle = `rgba(77,121,255,${(1 - dist / LINK_DISTANCE) * 0.14})`;
            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[j].x, points[j].y);
            ctx.stroke();
          }
        }
      }
      ctx.fillStyle = "rgba(77,121,255,0.45)";
      for (const p of points) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      for (const p of points) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    };
    const start = () => {
      stop();
      if (reduceMotion.matches || document.visibilityState !== "visible") draw();
      else raf = requestAnimationFrame(step);
    };

    const onResize = () => {
      resize();
      if (!raf) draw();
    };

    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1200));
    const cancelIdle = window.cancelIdleCallback || clearTimeout;
    const idleId = idle(start);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", start);
    reduceMotion.addEventListener?.("change", start);

    return () => {
      cancelIdle(idleId);
      stop();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", start);
      reduceMotion.removeEventListener?.("change", start);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 hidden lg:block" />;
}
