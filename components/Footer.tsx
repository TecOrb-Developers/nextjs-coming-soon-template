import { siteConfig } from "@/lib/siteConfig";

export function Footer() {
  const [first, ...rest] = siteConfig.name;
  const year = new Date(siteConfig.launchDate).getUTCFullYear();
  const domain = new URL(siteConfig.url).host;

  return (
    <footer className="relative z-10 border-t border-[var(--color-border)] px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-base font-bold">
            <span className="gradient-text">{first}</span>
            {rest.join("")}
          </p>
          <p className="mt-1 text-sm text-[var(--color-faint)]">
            {siteConfig.tagline}
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[var(--color-muted)]"
        >
          <a href="#" className="transition hover:text-[var(--color-fg)]">Privacy</a>
          <a href="#" className="transition hover:text-[var(--color-fg)]">Terms</a>
          <a href="#" className="transition hover:text-[var(--color-fg)]">Contact</a>
          <a href={siteConfig.social.linkedin} className="transition hover:text-[var(--color-fg)]">
            LinkedIn
          </a>
          <a href={siteConfig.social.twitter} className="transition hover:text-[var(--color-fg)]">
            X
          </a>
        </nav>
      </div>

      <p className="mt-8 text-center text-xs text-[var(--color-faint)]">
        © {year} {siteConfig.name}. All rights reserved. · {domain}
      </p>
    </footer>
  );
}
