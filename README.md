# Next.js Coming-Soon / Launch Template

A production-ready starter for building **creative, animated** front ends in
Next.js that are **strong on SEO** out of the box. Ships with a polished
animated **"Coming Soon"** page as the showcase — swap the content and you have a
reusable foundation for any marketing site, launch page, or app.

> Everything you see is driven by **one config file** (`lib/siteConfig.ts`) and a
> handful of design tokens. Rename, recolor, and relaunch in minutes.

## Preview

![Screenshot of the coming-soon page: an animated hero with a "Coming Soon" badge, the headline "Something great is coming.", a waitlist email form, social proof, and a live launch countdown, over a dark particle/aurora background.](docs/screenshot.png)

> The hero showcase: animated particle field + aurora background, word-balanced
> headline, waitlist form with client-side validation, and a live countdown —
> all configured from `lib/siteConfig.ts`.

## Stack

- **Next.js 15** (App Router, React 19, TypeScript)
- **Tailwind CSS v4** with design tokens
- **Motion** (Framer Motion) for declarative animation
- **next/font** self-hosted Google Fonts (zero layout shift)

## Highlights

### 🎨 Creative & animated
- Canvas particle field + animated aurora/mesh gradient + drifting blurred orbs
- Word-by-word spring heading reveal (`components/animated/AnimatedHeading.tsx`)
- Scroll-in `FadeIn` wrapper for any element (`components/animated/FadeIn.tsx`)
- Live launch countdown (`components/CountdownTimer.tsx`)
- Animated node graph (`components/NodeGraph.tsx`)
- Interactive two-tab "How it works" section (`components/RoleToggle.tsx`)
- Animated waitlist form with success/error states (`components/WaitlistForm.tsx`)
- Honors `prefers-reduced-motion` for accessibility

### 🔍 SEO built-in
- Central config in `lib/siteConfig.ts` → one place to edit everything
- `lib/seo.ts` `buildMetadata()` helper: title templates, canonical URLs,
  OpenGraph, Twitter cards, robots directives
- Dynamic OG image at `app/opengraph-image.tsx` (1200×630, generated on demand)
- `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts` (PWA)
- JSON-LD structured data (Organization + WebSite) in the root layout
- Security headers + compression in `next.config.mjs`

## Use this template

Click **"Use this template" → "Create a new repository"** on GitHub, or clone it:

```bash
git clone <your-fork-url> my-app
cd my-app
npm install
npm run dev      # http://localhost:3000
```

## Make it yours

1. **Edit `lib/siteConfig.ts`** — name, description, URL, launch date, socials.
   The `url` must be your real production domain for canonical/OG/sitemap to work.
   Almost all on-page copy and metadata flow from here.
2. **Re-skin** by changing the design tokens in `app/globals.css` (`@theme` block) —
   colors, fonts, and surfaces are all variables.
3. **Edit section copy**: the feature lists live as plain arrays at the top of
   `app/page.tsx`, `components/RoleToggle.tsx`, and `components/FeatureGrid.tsx`.
4. **Add pages**: create `app/<route>/page.tsx` and export
   `metadata = buildMetadata({ title, description, path })`. Add the route to
   `app/sitemap.ts`.
5. **Wire the waitlist form** in `components/WaitlistForm.tsx` to your provider
   (Resend, Mailchimp, a route handler, etc.) — look for the `TODO`.
6. Add `public/icon-192.png` and `public/icon-512.png` for the PWA manifest.

## Project structure

```
app/
  layout.tsx            Root layout, fonts, JSON-LD structured data
  page.tsx              The coming-soon page composition
  globals.css           Tailwind v4 + design tokens (@theme) + keyframes
  opengraph-image.tsx   Dynamic 1200×630 social card
  sitemap.ts robots.ts manifest.ts
components/
  Navbar.tsx Footer.tsx WaitlistForm.tsx CountdownTimer.tsx
  RoleToggle.tsx FeatureGrid.tsx NodeGraph.tsx
  ParticleField.tsx FloatingOrbs.tsx
  animated/             FadeIn, AnimatedHeading
lib/
  siteConfig.ts         ← edit this first
  seo.ts                buildMetadata() + JSON-LD helpers
```

## Build & deploy

```bash
npm run build
npm run start
```

Deploys cleanly to Vercel or any Node host. Set `NEXT_PUBLIC_SITE_URL`
(see `.env.example`) in your host's environment.

## SEO launch checklist

- [ ] Set the real domain in `lib/siteConfig.ts`
- [ ] Verify `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/opengraph-image`
- [ ] Add favicons + PWA icons to `public/`
- [ ] Submit the sitemap in Google Search Console
- [ ] Validate structured data with the Rich Results Test
- [ ] Preview the social card with the Twitter/LinkedIn/Facebook debuggers

## License

[MIT](./LICENSE) — free to use, modify, and distribute. Attribution appreciated
but not required.
