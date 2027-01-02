import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getI18n } from "locales/server";
import { BmiEducationalContent } from "app/[locale]/(app)/tools/bmi-calculator/shared/components/BmiEducationalContent";
import { BmiCalculatorClient } from "app/[locale]/(app)/tools/bmi-calculator/shared/BmiCalculatorClient";

import { getServerUrl } from "@/shared/lib/server-url";
import { env } from "@/env";
import { ToolGuideSheet } from "@/components/tools/ToolGuideSheet";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { generateSEOMetadata, SEOScripts } from "@/components/seo/SEOHead";
import { HorizontalBottomBanner, HorizontalTopBanner } from "@/components/ads";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getI18n();

  return generateSEOMetadata({
    title: t("tools.bmi-calculator-hub.meta.title"),
    description: t("tools.bmi-calculator-hub.meta.description"),
    keywords: [
      ...t("tools.bmi-calculator-hub.meta.keywords").split(", "),
      "BMI formula",
      "BMI prime",
      "ponderal index",
      "WHO BMI classification",
      "CDC BMI percentiles",
      "BMI health risks",
      "BMI limitations",
      "body mass index calculator",
      "BMI chart",
      "BMI table",
      "overweight risks",
      "underweight risks",
      "BMI for adults",
      "BMI for children",
      "BMI accuracy",
    ],
    locale,
    canonical: `${getServerUrl()}/${locale}/tools/bmi-calculator`,
    structuredData: {
      type: "Calculator",
      calculatorData: {
        calculatorType: "bmi",
        inputFields: ["height", "weight", "age", "gender"],
        outputFields: [
          "BMI",
          "BMI Prime",
          "Ponderal Index",
          "BMI category",
          "health risk assessment",
          "ideal weight range",
          "health recommendations",
        ],
        formula: "BMI = weight (kg) / height (m)²",
        accuracy: "Standard WHO classification with detailed health risk assessment",
        targetAudience: [
          "health conscious individuals",
          "fitness enthusiasts",
          "medical professionals",
          "general public",
          "parents",
          "athletes",
        ],
        relatedCalculators: ["standard-calculator", "adjusted-calculator", "pediatric-calculator", "bmi-comparison"],
      },
    },
  });
}

export default async function BmiCalculatorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getI18n();

  return (
    <>
      <SEOScripts
        canonical={`${getServerUrl()}/${locale}/tools/bmi-calculator`}
        description={t("tools.bmi-calculator-hub.meta.description")}
        locale={locale}
        structuredData={{
          type: "Calculator",
          calculatorData: {
            calculatorType: "bmi",
            inputFields: ["height", "weight", "age", "gender"],
            outputFields: ["BMI", "BMI category", "health recommendations"],
            formula: "BMI = weight (kg) / height (m)²",
            accuracy: "Standard WHO classification",
            targetAudience: ["health conscious individuals", "fitness enthusiasts", "medical professionals", "general public"],
            relatedCalculators: ["standard-calculator", "adjusted-calculator", "pediatric-calculator", "bmi-comparison"],
          },
        }}
        title={t("tools.bmi-calculator-hub.meta.title")}
      />

      <div className="mx-auto w-full max-w-4xl space-y-6 py-6 sm:py-10">
        {(env.NEXT_PUBLIC_TOP_BMI_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_TOP_BMI_PLACEMENT_ID) && (
          <HorizontalTopBanner
            adSlot={env.NEXT_PUBLIC_TOP_BMI_BANNER_AD_SLOT}
            ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_TOP_BMI_PLACEMENT_ID}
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
                {t("tools.bmi-calculator-hub.standard.page_title")}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
                {t("tools.bmi-calculator-hub.standard.page_description")}
              </p>
            </div>
            <ToolGuideSheet
              description="WHO classifications, formulas, BMI Prime, and Ponderal Index."
              title="BMI Guide & Reference"
              triggerLabel="Guide & tables"
            >
              <BmiEducationalContent />
            </ToolGuideSheet>
          </div>
        </header>

        <BmiCalculatorClient />

        <RelatedTools
          heading={t("tools.related_title")}
          tools={[
            { href: `/${locale}/tools/calorie-calculator`, label: t("tools.calorie-calculator.title") },
            { href: `/${locale}/tools/heart-rate-zones`, label: t("tools.heart-rate-calculator.title") },
            { href: `/${locale}/tools/peptide-calculator`, label: t("tools.peptide-calculator.title") },
          ]}
        />

        {(env.NEXT_PUBLIC_BOTTOM_BMI_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_BOTTOM_BMI_PLACEMENT_ID) && (
          <HorizontalBottomBanner
            adSlot={env.NEXT_PUBLIC_BOTTOM_BMI_BANNER_AD_SLOT}
            ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_BOTTOM_BMI_PLACEMENT_ID}
          />
        )}
      </div>
    </>
  );
}
