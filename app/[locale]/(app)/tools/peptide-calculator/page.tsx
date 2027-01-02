import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Locale } from "locales/types";
import { getI18n } from "locales/server";

import { PeptideCalculatorClient } from "./ui/PeptideCalculatorClient";
import { SEOContentServer } from "./ui/components/SEOContentServer";
import { PEPTIDE_CALCULATOR_CONTENT, PEPTIDE_CALCULATOR_CONTENT_FALLBACK } from "./seo/page-content";
import { PEPTIDE_CALCULATOR_SEO } from "./seo/config";
import { DEFAULT_INPUT } from "./lib/presets";

import { getServerUrl } from "@/shared/lib/server-url";
import { env } from "@/env";
import { ToolGuideSheet } from "@/components/tools/ToolGuideSheet";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { generateSEOMetadata, SEOScripts } from "@/components/seo/SEOHead";
import { HorizontalBottomBanner, HorizontalTopBanner } from "@/components/ads";

const PATH = "/tools/peptide-calculator";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const seo = PEPTIDE_CALCULATOR_SEO[locale] || PEPTIDE_CALCULATOR_SEO.en;

  return generateSEOMetadata({
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    locale,
    canonical: `${getServerUrl()}/${locale}${PATH}`,
  });
}

export default async function PeptideCalculatorPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = await getI18n();
  const seo = PEPTIDE_CALCULATOR_SEO[locale] || PEPTIDE_CALCULATOR_SEO.en;
  const content = PEPTIDE_CALCULATOR_CONTENT[locale] ?? PEPTIDE_CALCULATOR_CONTENT_FALLBACK;
  const url = `${getServerUrl()}/${locale}${PATH}`;

  return (
    <>
      <SEOScripts canonical={url} description={seo.description} hreflangPath={PATH} locale={locale} title={seo.title} />

      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: seo.title,
              applicationCategory: "HealthApplication",
              operatingSystem: "Any",
              isAccessibleForFree: true,
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              author: { "@type": "Organization", name: "Settable", url: getServerUrl() },
              description: seo.description,
              inLanguage: locale,
              dateModified: new Date().toISOString().split("T")[0],
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: content.faq.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
            {
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: seo.title,
              description: content.heroSubtitle,
              step: content.sections.slice(0, 4).map((section, index) => ({
                "@type": "HowToStep",
                position: index + 1,
                name: section.heading,
                text: section.lead,
              })),
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Tools", item: `${getServerUrl()}/${locale}/tools` },
                { "@type": "ListItem", position: 2, name: seo.title, item: url },
              ],
            },
          ]),
        }}
        type="application/ld+json"
      />

      <div className="mx-auto w-full max-w-4xl space-y-6 py-6 sm:py-10">
        {(env.NEXT_PUBLIC_TOP_PEPTIDE_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_TOP_PEPTIDE_PLACEMENT_ID) && (
          <HorizontalTopBanner
            adSlot={env.NEXT_PUBLIC_TOP_PEPTIDE_BANNER_AD_SLOT}
            ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_TOP_PEPTIDE_PLACEMENT_ID}
          />
        )}

        <header className="space-y-2">
          <Link
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C6670] transition-colors hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-white !no-underline"
            href={`/${locale}/tools`}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            {t("tools.title")}
          </Link>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <h1 className="font-display text-2xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-3xl">
                {t("tools.peptide-calculator.title")}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">{content.heroSubtitle}</p>
            </div>
            <ToolGuideSheet
              description="Step-by-step mixing instructions, reconstitution chart, unit conversions, and FAQs."
              title="Reconstitution Guide & FAQ"
              triggerLabel="Guide & charts"
            >
              <SEOContentServer content={content} />
            </ToolGuideSheet>
          </div>
        </header>

        <PeptideCalculatorClient
          defaultInput={DEFAULT_INPUT}
          disclaimer={content.disclaimer}
        />

        <RelatedTools
          heading={t("tools.related_title")}
          tools={[
            { href: `/${locale}/tools/calorie-calculator`, label: t("tools.calorie-calculator.title") },
            { href: `/${locale}/tools/heart-rate-zones`, label: t("tools.heart-rate-calculator.title") },
            { href: `/${locale}/tools/bmi-calculator`, label: t("tools.bmi-calculator.title") },
          ]}
        />

        {(env.NEXT_PUBLIC_BOTTOM_PEPTIDE_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_BOTTOM_PEPTIDE_PLACEMENT_ID) && (
          <HorizontalBottomBanner
            adSlot={env.NEXT_PUBLIC_BOTTOM_PEPTIDE_BANNER_AD_SLOT}
            ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_BOTTOM_PEPTIDE_PLACEMENT_ID}
          />
        )}
      </div>
    </>
  );
}
