import localFont from "next/font/local";
import { Providers } from "app/[locale]/providers";

import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";

import { cn } from "@/shared/lib/utils";
import { generateStructuredData, StructuredDataScript } from "@/shared/lib/structured-data";
import { getServerUrl } from "@/shared/lib/server-url";
import { SiteConfig } from "@/shared/config/site-config";
import { getLocalizedMetadata } from "@/shared/config/localized-metadata";
import { WorkoutSessionsSynchronizer } from "@/features/workout-session/ui/workout-sessions-synchronizer";
import { FavoriteExercisesSynchronizer } from "@/features/workout-builder/model/favorite-exercises-synchronizer";
import { ThemeSynchronizer } from "@/features/theme/ui/ThemeSynchronizer";
import { env } from "@/env";
import { Version } from "@/components/version";
import { TailwindIndicator } from "@/components/utils/TailwindIndicator";
import { NextTopLoader } from "@/components/ui/next-top-loader";
import { ServiceWorkerRegistration } from "@/components/pwa/ServiceWorkerRegistration";
import { AdScripts } from "@/components/ads/AdScripts";
import { AdBlockerForPremium } from "@/components/ads";

import "@/shared/styles/globals.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const localizedData = getLocalizedMetadata(locale);

  return {
    title: {
      default: localizedData.title,
      template: `%s | ${localizedData.title}`,
    },
    description: localizedData.description,
    keywords: localizedData.keywords as unknown as string[],
    applicationName: localizedData.applicationName,
    category: localizedData.category,
    classification: localizedData.classification,
    metadataBase: new URL(getServerUrl()),
    manifest: "/manifest.json",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
    },
    openGraph: {
      title: localizedData.title,
      description: localizedData.description,
      url: getServerUrl(),
      siteName: SiteConfig.title,
      locale:
        locale === "en"
          ? "en_US"
          : locale === "es"
            ? "es_ES"
            : locale === "pt"
              ? "pt_PT"
              : locale === "ru"
                ? "ru_RU"
                : locale === "zh-CN"
                  ? "zh_CN"
                  : "fr_FR",
      alternateLocale: [
        "fr_FR",
        "fr_CA",
        "fr_CH",
        "fr_BE",
        "en_US",
        "en_GB",
        "en_CA",
        "en_AU",
        "es_ES",
        "es_MX",
        "es_AR",
        "es_CL",
        "pt_PT",
        "pt_BR",
        "ru_RU",
        "ru_BY",
        "ru_KZ",
        "zh_CN",
        "zh_TW",
        "zh_HK",
      ].filter(
        (alt) =>
          alt !==
          (locale === "en"
            ? "en_US"
            : locale === "es"
              ? "es_ES"
              : locale === "pt"
                ? "pt_PT"
                : locale === "ru"
                  ? "ru_RU"
                  : locale === "zh-CN"
                    ? "zh_CN"
                    : "fr_FR"),
      ),
      images: [
        {
          url: `${getServerUrl()}/brand/settable-og.svg`,
          width: SiteConfig.seo.ogImage.width,
          height: SiteConfig.seo.ogImage.height,
          alt: `${SiteConfig.title} - Plateforme de fitness moderne`,
        },
        {
          url: `${getServerUrl()}/brand/settable-og.svg`,
          width: SiteConfig.seo.ogImage.width,
          height: SiteConfig.seo.ogImage.height,
          alt: `${SiteConfig.title} - Modern fitness platform`,
        },
        {
          url: `${getServerUrl()}/brand/settable-og.svg`,
          width: SiteConfig.seo.ogImage.width,
          height: SiteConfig.seo.ogImage.height,
          alt: `${SiteConfig.title} - Plataforma de fitness moderna`,
        },
        {
          url: `${getServerUrl()}/brand/settable-og.svg`,
          width: SiteConfig.seo.ogImage.width,
          height: SiteConfig.seo.ogImage.height,
          alt: `${SiteConfig.title} - Plataforma de fitness moderna`,
        },
        {
          url: `${getServerUrl()}/brand/settable-og.svg`,
          width: SiteConfig.seo.ogImage.width,
          height: SiteConfig.seo.ogImage.height,
          alt: `${SiteConfig.title} - Современная фитнес платформа`,
        },
        {
          url: `${getServerUrl()}/brand/settable-og.svg`,
          width: SiteConfig.seo.ogImage.width,
          height: SiteConfig.seo.ogImage.height,
          alt: `${SiteConfig.title} - 现代健身平台`,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: SiteConfig.seo.twitterHandle,
      creator: SiteConfig.seo.twitterHandle,
      title: localizedData.title,
      description: localizedData.description,
      images: [
        {
          url: `${getServerUrl()}/images/default-og-image_${locale === "zh-CN" ? "zh" : locale}.jpg`,
          width: SiteConfig.seo.ogImage.width,
          height: SiteConfig.seo.ogImage.height,
          alt: localizedData.ogAlt,
        },
      ],
    },
    alternates: {
      canonical: SiteConfig.prodUrl,
      languages: {
        "fr-FR": `${SiteConfig.prodUrl}/fr`,
        "en-US": `${SiteConfig.prodUrl}/en`,
        "es-ES": `${SiteConfig.prodUrl}/es`,
        "pt-PT": `${SiteConfig.prodUrl}/pt`,
        "ru-RU": `${SiteConfig.prodUrl}/ru`,
        "zh-CN": `${SiteConfig.prodUrl}/zh-CN`,
        "x-default": SiteConfig.prodUrl,
      },
    },
    authors: [{ name: SiteConfig.company.name, url: getServerUrl() }],
    creator: SiteConfig.company.name,
    publisher: SiteConfig.company.name,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: SiteConfig.title,
    },
    icons: {
      icon: [{ url: "/brand/settable-icon-brand.svg", type: "image/svg+xml" }],
      apple: [{ url: "/brand/settable-icon-light.svg", type: "image/svg+xml" }],
      shortcut: "/brand/settable-icon-brand.svg",
    },
    other: {
      "msapplication-TileColor": "#1B7A5E",
      "msapplication-TileImage": "/brand/settable-icon-brand.svg",
    },
  };
}

// Awwwards-featured self-hosted variable font pairing (ITF / Fontshare):
// Cabinet Grotesk (sculpted athletic display) + Satoshi (crisp modernist UI sans).
const satoshi = localFont({
  src: "../fonts/Satoshi-Variable.woff2",
  variable: "--font-sans",
  weight: "300 900",
  display: "swap",
});

const cabinetGrotesk = localFont({
  src: "../fonts/CabinetGrotesk-Variable.woff2",
  variable: "--font-display",
  weight: "100 900",
  display: "swap",
});

export const preferredRegion = ["fra1", "sfo1", "iad1"];

interface RootLayoutProps {
  params: Promise<{ locale: string }>;
  children: ReactNode;
}

export default async function RootLayout({ params, children }: RootLayoutProps) {
  const { locale } = await params;
  // Generate structured data
  const websiteStructuredData = generateStructuredData({
    type: "WebSite",
    locale,
  });

  const organizationStructuredData = generateStructuredData({
    type: "Organization",
    locale,
  });

  const webAppStructuredData = generateStructuredData({
    type: "WebApplication",
    locale,
  });

  return (
    <>
      <html
        className={cn("h-full", satoshi.variable, cabinetGrotesk.variable)}
        dir="ltr"
        lang={locale}
        suppressHydrationWarning
      >
        <head>
          <meta charSet="UTF-8" />
          <meta content="light dark" name="color-scheme" />
          <meta content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover" name="viewport" />
          <AdScripts />

          {/* PWA Meta Tags */}
          <meta content="yes" name="apple-mobile-web-app-capable" />
          <meta content="black-translucent" name="apple-mobile-web-app-status-bar-style" />
          <meta content="Settable" name="apple-mobile-web-app-title" />
          <meta content="yes" name="mobile-web-app-capable" />
          <meta content="#1B7A5E" name="msapplication-TileColor" />
          <meta content="/brand/settable-icon-brand.svg" name="msapplication-TileImage" />

          {/* PWA Manifest */}
          <link href={`/${locale}/manifest.json`} rel="manifest" />

          {/* Adaptive Theme Colors for Light & Dark OLED */}
          <meta content="#F2F4F7" media="(prefers-color-scheme: light)" name="theme-color" />
          <meta content="#0B0D0F" media="(prefers-color-scheme: dark)" name="theme-color" />

          {/* Google Analytics 4 */}
          {env.NEXT_PUBLIC_GA4_MEASUREMENT_ID && (
            <>
              <script async src={`https://www.googletagmanager.com/gtag/js?id=${env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}`} />
              <script
                dangerouslySetInnerHTML={{
                  __html: `
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}');
                  `,
                }}
              />
            </>
          )}

          {/* Structured Data */}
          <StructuredDataScript data={websiteStructuredData} />
          <StructuredDataScript data={organizationStructuredData} />
          <StructuredDataScript data={webAppStructuredData} />
        </head>

        <body
          className={cn(
            "min-h-dvh w-full bg-settable-canvas font-sans text-[#111518] dark:text-[#F3F5F7] antialiased selection:bg-[#1B7A5E]/20 dark:selection:bg-[#22A07B]/25",
          )}
          suppressHydrationWarning
        >
          <Providers locale={locale}>
            <ServiceWorkerRegistration />
            <FavoriteExercisesSynchronizer />
            <Suspense fallback={null}>
              <WorkoutSessionsSynchronizer />
            </Suspense>
            <ThemeSynchronizer />
            {env.NEXT_PUBLIC_SHOW_ADS && <AdBlockerForPremium />}
            <Suspense fallback={null}>
              <NextTopLoader delay={140} />
            </Suspense>

            {children}
            <Version />

            <TailwindIndicator />
          </Providers>
        </body>
      </html>
    </>
  );
}
