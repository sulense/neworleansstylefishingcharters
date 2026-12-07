"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const TAGS = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  section: motion.section,
};

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
  duration = 0.55,
  margin = "-80px",
  from = "up",
  mode = "view",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  margin?: string;
  from?: "up" | "left" | "right";
  mode?: "view" | "mount";
  as?: keyof typeof TAGS;
}) {
  const prefersReduced = useReducedMotion();
  const MotionTag = TAGS[as];
  const offset = from === "left" ? { opacity: 0, x: -24 } : from === "right" ? { opacity: 0, x: 24 } : { opacity: 0, y };
  const shown = { opacity: 1, x: 0, y: 0 };
  const transition = { duration, delay, ease: EASE };

  return (
    <MotionTag
      initial={prefersReduced ? false : offset}
      {...(mode === "mount"
        ? { animate: shown }
        : { whileInView: shown, viewport: { once: true, margin } })}
      transition={transition}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
