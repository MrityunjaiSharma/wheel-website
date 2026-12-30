/**
 * Single source of truth for Wheel marketing site pricing, feature flags,
 * download metadata, and navigation. Change price or flip flags here — never
 * hardcode values inside components.
 */
export const siteConfig = {
  name: "Wheel",
  tagline: "Your whole Mac, one gesture.",
  description:
    "A fast macOS radial quick-action launcher with per-app wheels, flows, clipboard ring, live OBS WebSocket control, and a free pack store.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://wheel.app",
  platform: {
    current: "macOS",
    minMacOs: "14.0",
    archLabel: "Apple Silicon",
  },
  pricing: {
    demoDays: 14,
    /** Single configurable lifetime price (update anytime before turning checkout on). */
    lifetimePrice: 19,
    currencySymbol: "$",
    currencyCode: "USD",
    majorVersionLabel: "Wheel 1.x",
  },
  flags: {
    /** When false, "Buy lifetime" CTAs switch cleanly to "Get notified" with email capture. */
    checkoutEnabled: false,
    /** Optional edge-function download counter for the free Pack Store (S5+). */
    downloadCountsEnabled: false,
    /** Shows Windows waitlist email capture on /download. */
    windowsWaitlistEnabled: true,
    /** Reflects actual app capabilities in Degital_Wheel. */
    obsLiveControlAvailable: true,
    wheelDeepLinkAvailable: true,
  },
  release: {
    version: "0.1.0",
    demoDownloadUrl: "/download",
    quarantineCommand: "xattr -dr com.apple.quarantine /Applications/Wheel.app",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Customize", href: "/customize" },
    { label: "Works with", href: "/works-with" },
    { label: "Store", href: "/store" },
    { label: "Docs", href: "/docs" },
  ],
  footer: {
    product: [
      { label: "Features", href: "/features" },
      { label: "Customize", href: "/customize" },
      { label: "Works with", href: "/works-with" },
      { label: "Pack Store", href: "/store" },
      { label: "Download", href: "/download" },
    ],
    resources: [
      { label: "Getting Started", href: "/docs" },
      { label: "Changelog", href: "/changelog" },
      { label: "FAQ & Support", href: "/faq" },
    ],
    legal: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms & EULA", href: "/terms" },
      { label: "Refund Policy", href: "/refunds" },
    ],
  },
} as const;

export function formatLifetimePrice(): string {
  return `${siteConfig.pricing.currencySymbol}${siteConfig.pricing.lifetimePrice}`;
}
