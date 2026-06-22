"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

function getTimeLeft(target: number): TimeLeft {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Live countdown to the launch date. Hydration-safe: starts rendering the
 * ticking value only after mount to avoid a server/client mismatch.
 */
export function CountdownTimer({ target }: { target: string }) {
  const targetMs = new Date(target).getTime();
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTime(getTimeLeft(targetMs));
    const id = setInterval(() => setTime(getTimeLeft(targetMs)), 1000);
    return () => clearInterval(id);
  }, [targetMs]);

  const units: { label: string; value: number }[] = [
    { label: "Days", value: time?.days ?? 0 },
    { label: "Hours", value: time?.hours ?? 0 },
    { label: "Minutes", value: time?.minutes ?? 0 },
    { label: "Seconds", value: time?.seconds ?? 0 },
  ];

  return (
    <div className="flex items-stretch justify-center gap-3 sm:gap-4" role="timer" aria-label="Time until launch">
      {units.map((unit, i) => (
        <motion.div
          key={unit.label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
          className="flex min-w-[68px] flex-col items-center rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-4 backdrop-blur-sm sm:min-w-[88px]"
        >
          <span className="font-display text-3xl font-bold tabular-nums sm:text-5xl">
            {String(unit.value).padStart(2, "0")}
          </span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[var(--color-muted)] sm:text-xs">
            {unit.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
