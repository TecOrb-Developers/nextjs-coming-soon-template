import { FadeIn } from "@/components/animated/FadeIn";
import { CountdownTimer } from "@/components/CountdownTimer";
import { FloatingOrbs } from "@/components/FloatingOrbs";
import { ParticleField } from "@/components/ParticleField";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RoleToggle } from "@/components/RoleToggle";
import { NodeGraph } from "@/components/NodeGraph";
import { FeatureGrid } from "@/components/FeatureGrid";
import { WaitlistForm } from "@/components/WaitlistForm";
import { siteConfig } from "@/lib/siteConfig";

// Three highlighted features for the "what's inside" section. Edit freely —
// add or remove cards and the layout adapts.
const FEATURES = [
  {
    name: "Fast by default",
    desc: "Built on Next.js 15 and React 19 for instant loads and smooth navigation.",
  },
  {
    name: "Beautiful motion",
    desc: "Tasteful, accessible animation that honors reduced-motion preferences.",
  },
  {
    name: "SEO out of the box",
    desc: "Metadata, sitemap, robots, OG images, and structured data, all wired up.",
  },
];

// Human-readable launch date derived from siteConfig.launchDate (no hardcoding).
const launchLabel = new Date(siteConfig.launchDate).toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="top">
        {/* ───────────────────────── HERO ───────────────────────── */}
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-16 pt-28">
          {/* Animated background layers */}
          <div className="absolute inset-0 z-0 opacity-90" aria-hidden>
            <ParticleField className="h-full w-full" />
          </div>
          <div className="aurora" aria-hidden />
          <div className="grid-overlay" aria-hidden />
          <FloatingOrbs />

          {/* Foreground */}
          <div className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center">
            <FadeIn immediate>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-2)]/30 bg-[var(--color-accent-2)]/10 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-[var(--color-fg)]/90">
                <span className="text-[var(--color-accent-2)]">✦</span>
                {siteConfig.tagline}
              </span>
            </FadeIn>

            <FadeIn immediate delay={0.1}>
              <h1 className="font-display mt-7 text-balance text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl md:text-7xl">
                Something great
                <br />
                <span className="gradient-text">is coming.</span>
              </h1>
            </FadeIn>

            <FadeIn immediate delay={0.25}>
              <p className="mx-auto mt-6 max-w-xl text-pretty text-base text-[var(--color-muted)] sm:text-lg">
                {siteConfig.description}
              </p>
            </FadeIn>

            <FadeIn immediate delay={0.4} className="mt-9 w-full">
              <WaitlistForm variant="hero" />
            </FadeIn>

            <FadeIn immediate delay={0.5}>
              <p className="text-sm text-[var(--color-faint)]">
                {siteConfig.waitlistCount
                  ? `${siteConfig.waitlistCount.toLocaleString()}+ people already on the list.`
                  : "Be among the first."}
              </p>
            </FadeIn>

            <FadeIn immediate delay={0.6} className="mt-12 w-full max-w-md">
              <div className="divider-line" />
            </FadeIn>

            <FadeIn immediate delay={0.7}>
              <p className="mt-8 text-sm uppercase tracking-[0.2em] text-[var(--color-muted)]">
                Launching {launchLabel}
              </p>
            </FadeIn>

            <FadeIn immediate delay={0.8} className="mt-5">
              <CountdownTimer target={siteConfig.launchDate} />
            </FadeIn>
          </div>
        </section>

        {/* ──────────────────── HOW IT WORKS ──────────────────── */}
        <section className="bg-[var(--color-bg-soft)] px-6 py-24">
          <RoleToggle />
        </section>

        {/* ──────────────────── FEATURE SPOTLIGHT ──────────────────── */}
        <section className="px-6 py-24">
          <div className="mx-auto grid w-full max-w-5xl items-center gap-12 md:grid-cols-2">
            <div>
              <FadeIn>
                <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Designed for what&rsquo;s next
                </h2>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="mt-4 text-pretty text-[var(--color-muted)]">
                  A thoughtfully crafted experience on a modern foundation.
                  Replace this section with the story of your product.
                </p>
              </FadeIn>

              <div className="mt-7 space-y-3">
                {FEATURES.map((f, i) => (
                  <FadeIn key={f.name} delay={0.15 + i * 0.08}>
                    <div className="glass rounded-xl px-4 py-3.5">
                      <p className="font-display text-sm font-semibold">{f.name}</p>
                      <p className="mt-0.5 text-sm text-[var(--color-faint)]">{f.desc}</p>
                    </div>
                  </FadeIn>
                ))}
                <FadeIn delay={0.4}>
                  <p className="px-4 text-sm font-medium text-[var(--color-accent)]">
                    + fully yours to customize
                  </p>
                </FadeIn>
              </div>

              <FadeIn delay={0.5}>
                <p className="mt-7 text-pretty text-[var(--color-muted)]">
                  Every detail considered, so you can focus on what makes your
                  product special.
                </p>
              </FadeIn>
            </div>

            <FadeIn delay={0.2} direction="left" className="flex justify-center">
              <NodeGraph />
            </FadeIn>
          </div>
        </section>

        {/* ──────────────────── WHY IT MATTERS ──────────────────── */}
        <section className="bg-[var(--color-bg-soft)] px-6 py-24">
          <FeatureGrid />
        </section>

        {/* ──────────────────── FINAL CTA ──────────────────── */}
        <section id="waitlist" className="relative overflow-hidden px-6 py-28">
          <div className="absolute inset-0 z-0 opacity-50" aria-hidden>
            <ParticleField className="h-full w-full" />
          </div>
          <div className="aurora" aria-hidden style={{ opacity: 0.3 }} />

          <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center text-center">
            <FadeIn>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Launching {launchLabel}
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="mt-3 text-lg text-[var(--color-muted)]">
                Reserve your early access now. Be among the first.
              </p>
            </FadeIn>

            <FadeIn delay={0.2} className="mt-9 w-full">
              <WaitlistForm variant="final" />
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="mt-2 text-xs text-[var(--color-faint)]">
                No credit card required. Privacy-first. No spam. Unsubscribe any time.
              </p>
            </FadeIn>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
