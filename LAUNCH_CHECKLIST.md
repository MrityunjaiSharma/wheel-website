# Wheel Website Launch Checklist

## Before Public Launch

- [ ] Set `NEXT_PUBLIC_SITE_URL` in Vercel to your production HTTPS domain (for `sitemap.xml`, `robots.txt`, `opengraph-image`, and `wheel://import` URLs).
- [ ] Replace `siteConfig.release.demoDownloadUrl` in `src/config/site.ts` with your hosted macOS `.dmg` URL (and update `release.version` + SHA-256 note if desired).
- [ ] Replace the 6 sample placeholder packs in `packs/` with your final curated packs and verified command lists.
- [ ] Set `NEXT_PUBLIC_WAITLIST_ENDPOINT` to a real email/form backend (for Lifetime launch notify and Windows waitlist).
- [ ] Optional: set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` for cookie-free analytics.
- [ ] Review and finalize legal drafts with counsel, then remove the draft banners on `/privacy`, `/terms`, and `/refunds`.
- [ ] Run **Lighthouse** on the deployed HTTPS site (targets: LCP `< 2.5s`, CLS `< 0.1`, INP `< 200ms`).
- [ ] Spot-check **Safari**, **Chrome**, **Firefox**, and physical **iOS/Android** mobile devices (including `prefers-reduced-motion: reduce`).
- [ ] Verify one real `wheel://import?url=https://...` link end-to-end from a live pack detail page into Wheel on macOS.

## Later Milestone (When Checkout Is Ready)

- [ ] Choose final `pricing.lifetimePrice` in `src/config/site.ts`.
- [ ] Wire Merchant of Record checkout (Lemon Squeezy / Paddle) and license key delivery.
- [ ] Flip `flags.checkoutEnabled` to `true`.
