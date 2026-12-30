# Wheel Website

Marketing website and free curated Pack Store for **Wheel**, a macOS radial quick-action launcher. Built as a standalone Next.js project, separate from the macOS app codebase.

## Stack

- **Next.js 16.5.3 (App Router, Turbopack)** + **React 19.3.1** + **TypeScript 5.9.3**
- **Tailwind CSS 4.3.5** with CSS variable tokens (`src/app/globals.css`)
- **Three.js 0.188.0** + **React Three Fiber 9.8.2** + **Drei 10.7.9** (procedural Fresnel glass 3D Wheel, zero external GLB)
- **GSAP 3.15.1** (`ScrollTrigger`) + **Lenis 1.3.32** (smooth scroll synced cleanly to GSAP ticker)
- **Motion 15.0.4** (component transitions, layout/filter animations, nav pill highlight)
- **Lucide React 1.97.0** (single monoline icon system, zero emoji)

## Commands

```bash
npm install
npm run dev        # local dev server (Turbopack)
npm run typecheck  # TypeScript check
npm run build      # syncs packs/ -> public/packs/ then builds static/SSG site
npm run start      # production server
```

## Single Config File

Update pricing, feature flags, release version, and navigation in [`src/config/site.ts`](src/config/site.ts):

- `pricing.lifetimePrice` — single configurable price value
- `flags.checkoutEnabled` — when `false`, **Buy lifetime** renders **Get notified** with email capture
- `flags.downloadCountsEnabled` — hook for optional edge download counter
- `release.demoDownloadUrl` — point to your hosted `.dmg` release URL

## Adding a Free Pack

Create `packs/<slug>/manifest.json` and `packs/<slug>/<slug>.wheel.json`. `npm run build` automatically mirrors downloads into `public/packs/<slug>/` and statically generates `/store/<slug>`.

## Environment Variables (Vercel)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical HTTPS URL for `sitemap.xml`, `robots.txt`, and Open Graph |
| `NEXT_PUBLIC_WAITLIST_ENDPOINT` | Optional POST endpoint for Lifetime notify & Windows waitlist forms |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Optional cookie-free Plausible analytics domain |
