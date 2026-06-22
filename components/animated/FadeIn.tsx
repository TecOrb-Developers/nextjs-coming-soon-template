"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

const offset: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 24 },
  down: { y: -24 },
  left: { x: 24 },
  right: { x: -24 },
  none: {},
};

/**
 * Reveal wrapper. By default animates once when it scrolls into view; pass
 * `immediate` for above-the-fold content that should animate on mount instead
 * of waiting for a scroll-in (e.g. the hero).
 */
export function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className,
  immediate = false,
}: {
  children: ReactNode;
  delay?: number;
  direction?: Direction;
  className?: string;
  immediate?: boolean;
}) {
  const reveal = { opacity: 1, x: 0, y: 0 };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset[direction] }}
      {...(immediate
        ? { animate: reveal }
        : { whileInView: reveal, viewport: { once: true, margin: "-80px" } })}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
