import type { Metadata } from "next";
import { Suspense } from "react";
import "./self-hosted-fonts.css";
import "./globals.css";
import { GAMLISH_CANONICAL_ORIGIN } from "@/lib/gamlish-canonical";
import { getAppOrigin } from "@/src/lib/api-base-url";
import { GAMLISH_BRAND } from "@/src/lib/gamlish-brand";
import { GAMLISH_PUBLIC_FACTS } from "@/src/lib/seo/gamlish-public-facts";
import { ThemeProvider } from "@/src/components/shared/ThemeProvider";
import { UiLocaleProvider } from "@/src/contexts/UiLocaleContext";
import { AppShellFallback } from "@/src/components/shared/AppShellFallback";
import { AppShellWithAuth } from "@/src/components/shared/AppShellWithAuth";
import { SiteJsonLd } from "@/src/components/seo/SiteJsonLd";
import {
  DeferredGoogleTagManager,
  GoogleTagManagerBody,
} from "@/src/components/analytics/GoogleTagManager";
import {
  MetaPixelBody,
  MetaPixelHead,
} from "@/src/components/analytics/MetaPixel";
import { LANDING_FONT_VARIABLES } from "@/src/components/home/test-landing/landing-fonts";

const siteOrigin = getAppOrigin();

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: GAMLISH_BRAND.metaTitle,
    template: "%s | Gamlish",
  },
  description: GAMLISH_BRAND.metaDescription,
  applicationName: GAMLISH_BRAND.name,
  authors: [
    {
      name: GAMLISH_PUBLIC_FACTS.founder.name,
      url: GAMLISH_PUBLIC_FACTS.founder.url,
    },
  ],
  creator: GAMLISH_PUBLIC_FACTS.founder.name,
  publisher: GAMLISH_BRAND.name,
  category: "education",
  alternates: {
    canonical: GAMLISH_CANONICAL_ORIGIN,
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    url: GAMLISH_CANONICAL_ORIGIN,
    siteName: GAMLISH_BRAND.name,
    title: GAMLISH_BRAND.metaTitle,
    description: GAMLISH_BRAND.metaDescription,
    images: [
      {
        url: "/brand/gamlish-logo.png",
        alt: "Gamlish logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: GAMLISH_BRAND.metaTitle,
    description: GAMLISH_BRAND.metaDescription,
    images: ["/brand/gamlish-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Gamlish",
    statusBarStyle: "default",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className={LANDING_FONT_VARIABLES} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{localStorage.setItem('ielts-habib-theme','light');document.documentElement.classList.remove('dark');document.documentElement.style.colorScheme='light';}catch(e){}",
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});",
          }}
        />
        <SiteJsonLd />
        <link
          rel="preload"
          href="/fonts/hind-siliguri-bengali-500-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/hind-siliguri-bengali-700-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/hind-siliguri-latin-500-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/hind-siliguri-latin-700-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="author" href="/humans.txt" />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="llms.txt"
        />
        <link
          rel="alternate"
          type="application/json"
          href="/product.json"
          title="Gamlish product profile"
        />
        <MetaPixelHead />
      </head>
      <body className="antialiased font-bengali">
        <DeferredGoogleTagManager />
        <GoogleTagManagerBody />
        <MetaPixelBody />
        <ThemeProvider>
          <UiLocaleProvider>
            <Suspense fallback={<AppShellFallback />}>
              <AppShellWithAuth>{children}</AppShellWithAuth>
            </Suspense>
          </UiLocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
