import { FadeIn } from "@/components/animated/FadeIn";
import { siteConfig } from "@/lib/siteConfig";

// Three value cards with bullet points + a closing banner. Swap the copy for
// your own selling points.
const FEATURES = [
  {
    name: "Modern stack",
    summary: "A fast, type-safe foundation.",
    points: ["Next.js 15 App Router", "React 19 + TypeScript", "Tailwind CSS v4"],
  },
  {
    name: "Production ready",
    summary: "The boring-but-essential parts, done.",
    points: ["SEO & metadata", "Security headers", "PWA manifest"],
  },
  {
    name: "Delightful UX",
    summary: "Polished motion that feels considered.",
    points: ["Fluid animations", "Reduced-motion aware", "Fully responsive"],
  },
];

export function FeatureGrid() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
      <FadeIn>
        <h2 className="font-display mx-auto max-w-3xl text-balance text-center text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          Everything you need to launch.{" "}
          <span className="text-[var(--color-muted)]">And everything after it.</span>
        </h2>
      </FadeIn>

      <div className="mt-12 grid w-full gap-5 md:grid-cols-3">
        {FEATURES.map((p, i) => (
          <FadeIn key={p.name} delay={i * 0.1} className="h-full">
            <div className="glass flex h-full flex-col rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-[var(--color-muted)]">{p.summary}</p>
              <ul className="mt-5 space-y-2.5">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5 text-sm text-[var(--color-faint)]">
                    <span className="text-emerald-400/90">✓</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.2} className="mt-8 w-full">
        <div className="relative overflow-hidden rounded-2xl border border-[var(--color-accent)]/30 bg-gradient-to-r from-[var(--color-accent)]/12 to-[var(--color-accent-2)]/12 p-7 text-center">
          <p className="font-display text-xl font-semibold sm:text-2xl">
            <span className="gradient-text">{siteConfig.name}</span> — your next project, ready to ship.
          </p>
          <p className="mt-2 text-[var(--color-muted)]">Clone it. Customize it. Launch it.</p>
        </div>
      </FadeIn>
    </div>
  );
}
