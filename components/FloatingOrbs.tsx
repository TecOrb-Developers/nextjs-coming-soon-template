"use client";

import { motion } from "motion/react";

const orbs = [
  { size: 320, top: "12%", left: "8%", color: "var(--color-accent)", dur: 9 },
  { size: 240, top: "60%", left: "78%", color: "var(--color-accent-2)", dur: 11 },
  { size: 180, top: "75%", left: "18%", color: "#2bd9c4", dur: 13 },
];

/**
 * Soft, slowly drifting blurred orbs for ambient depth behind the hero.
 * Purely decorative — marked aria-hidden.
 */
export function FloatingOrbs() {
  return (
    <div aria-hidden className="absolute inset-0 z-0 overflow-hidden">
      {orbs.map((orb, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: orb.left,
            background: orb.color,
            filter: "blur(90px)",
            opacity: 0.35,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: orb.dur,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
