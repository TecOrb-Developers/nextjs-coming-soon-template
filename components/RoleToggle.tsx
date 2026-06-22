"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Audience = "creators" | "teams";

const STEPS: Record<Audience, { title: string; body: string }[]> = {
  creators: [
    {
      title: "Start in seconds",
      body: "Clone the template and run one command. You're live on localhost with everything wired up.",
    },
    {
      title: "Make it yours",
      body: "Edit one config file for branding and SEO, then tweak the design tokens to match your look.",
    },
    {
      title: "Ship it",
      body: "Deploy to Vercel or any Node host with a single push. SEO, OG images, and PWA are ready to go.",
    },
  ],
  teams: [
    {
      title: "A shared foundation",
      body: "A clean, typed, component-driven structure your whole team can read and extend with confidence.",
    },
    {
      title: "Built-in best practices",
      body: "Accessibility, performance, and SEO are handled, so reviews focus on product, not plumbing.",
    },
    {
      title: "Scale with ease",
      body: "Add routes and sections that inherit metadata and styling automatically — consistency for free.",
    },
  ],
};

const TOGGLE: { audience: Audience; label: string; sub: string }[] = [
  { audience: "creators", label: "For Creators", sub: "Solo & indie" },
  { audience: "teams", label: "For Teams", sub: "Build together" },
];

export function RoleToggle() {
  const [audience, setAudience] = useState<Audience>("creators");

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
      <h2 className="font-display text-center text-3xl font-bold tracking-tight sm:text-4xl">
        How it works
      </h2>

      {/* Toggle */}
      <div className="relative mt-9 grid w-full max-w-md grid-cols-2 rounded-full border border-[var(--color-border)] bg-white/[0.03] p-1">
        <motion.span
          aria-hidden
          className="absolute inset-y-1 w-1/2 rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-2)]"
          animate={{ x: audience === "creators" ? "0%" : "100%" }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          style={{ left: 4, right: 4, width: "calc(50% - 4px)" }}
        />
        {TOGGLE.map((t) => (
          <button
            key={t.audience}
            type="button"
            onClick={() => setAudience(t.audience)}
            className={`relative z-10 flex flex-col items-center rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
              audience === t.audience ? "text-white" : "text-[var(--color-muted)] hover:text-[var(--color-fg)]"
            }`}
          >
            {t.label}
            <span className="text-[10px] font-normal uppercase tracking-[0.18em] opacity-80">
              {t.sub}
            </span>
          </button>
        ))}
      </div>

      {/* Panels */}
      <div className="mt-12 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={audience}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-5 sm:grid-cols-3"
          >
            {STEPS[audience].map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="glass rounded-2xl p-6 text-left"
              >
                <span className="font-display text-sm font-bold text-[var(--color-accent-2)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
