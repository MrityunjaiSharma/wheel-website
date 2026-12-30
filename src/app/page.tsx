import { HeroSection } from "@/components/hero/HeroSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";
import { CustomizeSection } from "@/components/sections/CustomizeSection";
import { FeaturesBento } from "@/components/sections/FeaturesBento";
import { PerAppShowcase } from "@/components/sections/PerAppShowcase";
import { PricingSection } from "@/components/sections/PricingSection";
import { StorePreviewSection } from "@/components/sections/StorePreviewSection";
import { WorksWithSection } from "@/components/sections/WorksWithSection";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    operatingSystem: `macOS ${siteConfig.platform.minMacOs}+`,
    applicationCategory: "UtilitiesApplication",
    description: siteConfig.description,
    url: siteConfig.url,
    offers: [
      {
        "@type": "Offer",
        name: "Demo",
        price: "0",
        priceCurrency: siteConfig.pricing.currencyCode,
      },
      {
        "@type": "Offer",
        name: "Lifetime",
        price: String(siteConfig.pricing.lifetimePrice),
        priceCurrency: siteConfig.pricing.currencyCode,
        availability: siteConfig.flags.checkoutEnabled
          ? "https://schema.org/InStock"
          : "https://schema.org/PreOrder",
      },
    ],
  };

  return (
    <div className="relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <FeaturesBento />
      <PerAppShowcase />
      <CustomizeSection />
      <WorksWithSection />
      <StorePreviewSection />
      <PricingSection />
      <ClosingCtaSection />
    </div>
  );
}
