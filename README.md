# Wheel Website

Public landing page and 3D Wheel Store for **Wheel** (macOS radial quick-action launcher), separated from the private app source code repository.

## Stack

- **React 19 + Vite + TypeScript**
- **Tailwind CSS v4**
- **GSAP + ScrollTrigger** (scroll-driven rising Wheel horizon, 5-disc floating arc, sticky feature morph, store teaser fan-out)
- **Framer Motion** (spring-driven 3D circular tilt discs, cursor-tracking specular sheen, capsule nav transitions, interactive Wheel playground)
- **Open-source UI primitives:** `@radix-ui/react-dialog`, `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge`

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Features

- **Landing page (`#/`):**
  - Giant glowing backlit Wheel horizon rising on scroll (rotates and tilts back via GSAP ScrollTrigger).
  - 5-disc floating arc with real animated GIF wheels from `public/catalog.json`.
  - Light `+` crosshair studio section with a live interactive Wheel flick preview.
  - Sticky scroll showcase morphing between Context-Aware Rings, Self-Contained GIF Bundles, and OBS Live Control.
  - Live `latest.json` download card with one-click copy for the Gatekeeper `xattr` fix and SHA-256 checksum.
- **3D Wheel Store (`#/store`):**
  - Sculpted circular `preserve-3d` cards that tilt toward your cursor and corners with iridescent sheen and parallax floating icons.
  - Search, category filter pills, and Radix inspect modal listing every slice.
  - Local `.wheel.json` upload button and full-viewport drag-and-drop overlay to preview and download custom bundles without uploading to any server.
  - Automatic `wheel://import?url=https://...` deep links when hosted over HTTPS.

## Deployment (Free, GitHub Pages)

The included `.github/workflows/deploy.yml` builds and publishes `dist/` automatically on every push to `main`. In GitHub repository settings, enable **Pages -> Source: GitHub Actions**.
