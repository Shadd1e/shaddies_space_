"use client";

import { motion } from "framer-motion";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

/**
 * Fades content up 28px as it enters the viewport, once (plan §5.3).
 * With prefers-reduced-motion the content simply appears, with no movement.
 */
export default function Reveal({ as = "div", delay = 0, className, children, ...props }) {
  const reduce = usePrefersReducedMotion();
  const Tag = motion[as] || motion.div;

  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={reduce ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      {...props}
    >
      {children}
    </Tag>
  );
}
