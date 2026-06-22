"use client";

import { motion } from "motion/react";

/**
 * Reveals a heading word-by-word with a spring stagger.
 * Renders semantic <h1> text so it stays SEO-friendly and accessible
 * (the full text is present in the DOM; only the transform is animated).
 */
export function AnimatedHeading({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");

  return (
    <h1 className={className} aria-label={text}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-flex flex-wrap justify-center gap-x-[0.28em]">
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            className="inline-block"
            initial={{ opacity: 0, y: "0.6em", rotateX: -40 }}
            animate={{ opacity: 1, y: "0em", rotateX: 0 }}
            transition={{
              delay: 0.15 + i * 0.08,
              type: "spring",
              stiffness: 120,
              damping: 14,
            }}
          >
            {word}
          </motion.span>
        ))}
      </span>
    </h1>
  );
}
