import Script from "next/script";

/**
 * Privacy-friendly, cookie-free analytics integration hook.
 * Only loads when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is explicitly configured.
 */
export function AnalyticsStub() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain) return null;

  return (
    <Script
      defer
      data-domain={domain}
      src="https://plausible.io/js/script.js"
      strategy="afterInteractive"
    />
  );
}
