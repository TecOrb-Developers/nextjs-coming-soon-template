/**
 * Central site configuration — edit these values once and they propagate to
 * metadata, sitemap, robots, manifest, structured data, the OG image, and the
 * page copy. This is the first file to change when you make the template yours.
 */
export const siteConfig = {
  // Your product / brand name.
  name: "Acme",
  // Short name used in title templates and the PWA manifest.
  shortName: "Acme",
  // Full <title> for the home page and the title-template suffix.
  title: "Acme — Something great is coming",
  description:
    "Acme is launching soon. Join the waitlist to be the first to know when we go live — and get early access at launch.",
  // IMPORTANT: set this to your real production URL (no trailing slash).
  // Canonical URLs, the sitemap, robots, and OG tags all depend on it.
  url: "https://example.com",
  locale: "en_US",
  // Launch date used by the countdown timer and the "Launching …" labels (ISO 8601).
  launchDate: "2026-12-01T00:00:00Z",
  // Small category/eyebrow badge shown above the hero headline.
  tagline: "Coming Soon",
  // Social proof shown under the hero form. Set to null to show "Be among the first".
  waitlistCount: 1000,
  keywords: [
    "coming soon",
    "waitlist",
    "product launch",
    "startup",
    "next.js template",
    "landing page",
  ],
  authors: [{ name: "Acme", url: "https://example.com" }],
  creator: "Acme",
  // Twitter/X handle (include the @).
  twitter: "@acme",
  ogImage: "/opengraph-image", // dynamic route defined in app/opengraph-image.tsx
  social: {
    twitter: "https://twitter.com/acme",
    linkedin: "https://linkedin.com/company/acme",
  },
} as const;

export type SiteConfig = typeof siteConfig;
