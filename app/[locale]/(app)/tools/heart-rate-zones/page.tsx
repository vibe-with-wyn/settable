import { Metadata } from "next";
import { Locale } from "locales/types";
import { getI18n } from "locales/server";
import { HeartRateZonesCalculatorClient } from "app/[locale]/(app)/tools/heart-rate-zones/ui/HeartRateZonesCalculatorClient";
import { SEOOptimizedContentServer } from "app/[locale]/(app)/tools/heart-rate-zones/ui/components/SEOOptimizedContentServer";
import { EducationalContentServer } from "app/[locale]/(app)/tools/heart-rate-zones/ui/components/EducationalContentServer";
import { HEART_RATE_ZONES_CONTENT } from "app/[locale]/(app)/tools/heart-rate-zones/seo/page-content";
import { HEART_RATE_ZONES_SEO } from "app/[locale]/(app)/tools/heart-rate-zones/seo/config";
import { calculateHeartRateZones } from "app/[locale]/(app)/tools/heart-rate-zones/lib/utils";

import { getServerUrl } from "@/shared/lib/server-url";
import { env } from "@/env";
import { generateSEOMetadata, SEOScripts } from "@/components/seo/SEOHead";
import { HorizontalBottomBanner, HorizontalTopBanner } from "@/components/ads";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;

  // Use centralized SEO config
  const metadata = HEART_RATE_ZONES_SEO[locale] || HEART_RATE_ZONES_SEO.en;

  return generateSEOMetadata({
    title: metadata.title,
    description: metadata.description,
    keywords: metadata.keywords,
    locale,
    canonical: `${getServerUrl()}/${locale}/tools/heart-rate-zones`,
    structuredData: {
      type: "Calculator",
      calculatorData: {
        calculatorType: "heart-rate-zones",
        inputFields: ["age", "resting heart rate", "maximum heart rate", "calculation method"],
        outputFields: [
          "Maximum Heart Rate (MHR)",
          "Target Heart Rate (THR)",
          "VO2 Max Zone (90-100%)",
          "Anaerobic Zone (80-90%)",
          "Aerobic Zone (70-80%)",
          "Fat Burn Zone (60-70%)",
          "Warm Up Zone (50-60%)",
          "Heart Rate Reserve (HRR)",
        ],
        formula: "Basic: THR = MHR × %Intensity | Karvonen: THR = [(MHR - RHR) × %Intensity] + RHR",
        accuracy: "Scientifically validated formulas with personalized calculations",
        targetAudience: ["athletes", "runners", "cyclists", "fitness enthusiasts", "personal trainers"],
        relatedCalculators: ["bmi-calculator", "calorie-calculator", "macro-calculator"],
      },
    },
  });
}

const DEFAULT_AGE = 30;
export default async function HeartRateZonesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = await getI18n();

  const defaultResults = calculateHeartRateZones(DEFAULT_AGE, t);

  // Use centralized configs
  const seoContent = HEART_RATE_ZONES_SEO[locale] || HEART_RATE_ZONES_SEO.en;
  const pageContent = HEART_RATE_ZONES_CONTENT[locale] || HEART_RATE_ZONES_CONTENT.en;

  return (
    <>
      <SEOScripts
        canonical={`${getServerUrl()}/${locale}/tools/heart-rate-zones`}
        description={seoContent.description}
        hreflangPath="/tools/heart-rate-zones"
        locale={locale}
        ogImage={`${getServerUrl()}/brand/settable-og.svg`}
        structuredData={{
          type: "Calculator",
          calculatorData: {
            calculatorType: "heart-rate-zones",
            inputFields: ["age", "resting heart rate", "maximum heart rate", "calculation method"],
            outputFields: [
              "Maximum Heart Rate (MHR)",
              "Zone 1: Warm Up (50-60%)",
              "Zone 2: Fat Burn (60-70%)",
              "Zone 3: Aerobic (70-80%)",
              "Zone 4: Anaerobic (80-90%)",
              "Zone 5: VO2 Max (90-100%)",
            ],
            formula: "Basic: THR = MHR × %Intensity | Karvonen: THR = [(MHR - RHR) × %Intensity] + RHR",
            accuracy: "Scientifically validated formulas with personalized calculations",
            targetAudience: ["athletes", "runners", "cyclists", "fitness enthusiasts", "personal trainers"],
            relatedCalculators: ["bmi-calculator", "calorie-calculator", "macro-calculator"],
          },
        }}
        title={seoContent.title}
      />

      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: seoContent.title,
            applicationCategory: "HealthApplication",
            operatingSystem: "Any",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: locale === "ru" ? "RUB" : locale === "zh-CN" ? "CNY" : locale === "en" ? "USD" : "EUR",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.8",
              ratingCount: "13",
              bestRating: "5",
              worstRating: "3",
            },
            author: {
              "@type": "Organization",
              name: "Settable",
            },
            datePublished: "2024-01-01",
            dateModified: new Date().toISOString().split("T")[0],
            description: seoContent.description,
            screenshot: `${getServerUrl()}/brand/settable-og.svg`,
            featureList: [
              "Heart rate zones calculation",
              "5 personalized training zones",
              "Basic & Karvonen formulas",
              "Age-based reference chart",
              "Complete training guide",
              "User-friendly interface",
            ],
          }),
        }}
        type="application/ld+json"
      />
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: seoContent.title,
            description: seoContent.description,
            image: {
              "@type": "ImageObject",
              url: `${getServerUrl()}/brand/settable-og.svg`,
              width: 1200,
              height: 630,
            },
            datePublished: "2024-01-01",
            dateModified: new Date().toISOString(),
            author: {
              "@type": "Organization",
              name: "Settable",
              url: getServerUrl(),
            },
            publisher: {
              "@type": "Organization",
              name: "Settable",
              logo: {
                "@type": "ImageObject",
                url: `${getServerUrl()}/brand/settable-icon-brand.svg`,
              },
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `${getServerUrl()}/${locale}/tools/heart-rate-zones`,
            },
            articleSection: "Health & Fitness",
            keywords: seoContent.keywords,
            about: {
              "@type": "Thing",
              name: "Heart Rate Training Zones",
              description: "Scientific method for optimizing cardiovascular training through personalized heart rate zones",
            },
            educationalLevel: "Beginner to Advanced",
            learningResourceType: "Calculator and Guide",
            isAccessibleForFree: true,
            inLanguage: locale,
          }),
        }}
        type="application/ld+json"
      />
      <div className="mx-auto w-full max-w-4xl space-y-8 py-6 sm:py-10">
        {(env.NEXT_PUBLIC_TOP_HEART_ZONES_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_TOP_HEART_ZONES_PLACEMENT_ID) && (
          <HorizontalTopBanner
            adSlot={env.NEXT_PUBLIC_TOP_HEART_ZONES_BANNER_AD_SLOT}
            ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_TOP_HEART_ZONES_PLACEMENT_ID}
          />
        )}

        <header className="space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-3xl">{seoContent.title}</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">{pageContent.heroSubtitle}</p>
        </header>

        <HeartRateZonesCalculatorClient defaultAge={DEFAULT_AGE} defaultResults={defaultResults} />

        <div className="space-y-8 pt-4">
          <EducationalContentServer />
          <SEOOptimizedContentServer />
        </div>

        {(env.NEXT_PUBLIC_BOTTOM_HEART_ZONES_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_BOTTOM_HEART_ZONES_PLACEMENT_ID) && (
          <HorizontalBottomBanner
            adSlot={env.NEXT_PUBLIC_BOTTOM_HEART_ZONES_BANNER_AD_SLOT}
            ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_BOTTOM_HEART_ZONES_PLACEMENT_ID}
          />
        )}
      </div>
    </>
  );
}
