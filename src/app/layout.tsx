import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "motion/react";
import { siteConfig } from "@/config/site";
import { AnalyticsStub } from "@/components/AnalyticsStub";
import { Footer } from "@/components/Footer";
import { NavPill } from "@/components/NavPill";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export const viewport: Viewport = {
  themeColor: "#07080B",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="relative bg-[var(--bg)] text-[var(--text)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[var(--radius-pill)] focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-[#07080B]"
        >
          Skip to main content
        </a>

        {/* Subtle persistent grain overlay */}
        <div
          aria-hidden="true"
          className="wheel-grain pointer-events-none fixed inset-0 z-40"
        />

        <MotionConfig reducedMotion="user">
          <SmoothScrollProvider>
            <NavPill />
            <main id="main-content" className="relative min-h-screen">
              {children}
            </main>
            <Footer />
          </SmoothScrollProvider>
        </MotionConfig>
        <AnalyticsStub />
      </body>
    </html>
  );
}
