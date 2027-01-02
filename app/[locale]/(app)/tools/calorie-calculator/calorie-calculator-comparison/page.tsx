import Link from "next/link";
import { Metadata } from "next";
import { ChevronLeftIcon } from "lucide-react";
import { getI18n } from "locales/server";

import { CalorieCalculatorComparison } from "./CalorieCalculatorComparison";

import { getServerUrl } from "@/shared/lib/server-url";
import { env } from "@/env";
import { generateSEOMetadata, SEOScripts } from "@/components/seo/SEOHead";
import { HorizontalTopBanner } from "@/components/ads";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getI18n();

  return generateSEOMetadata({
    title: t("tools.calorie-calculator-comparison.meta.title"),
    description: t("tools.calorie-calculator-comparison.meta.description"),
    keywords: t("tools.calorie-calculator-comparison.meta.keywords").split(", "),
    locale,
    canonical: `${getServerUrl()}/${locale}/tools/calorie-calculator-comparison`,
    structuredData: {
      type: "Calculator",
      calculatorData: {
        calculatorType: "calorie",
        inputFields: ["gender", "age", "height", "weight", "body fat percentage", "activity level", "goal"],
        outputFields: ["BMR comparison", "TDEE comparison", "accuracy analysis", "formula recommendations"],
        formula: "Multi-Formula Comparison Tool",
        accuracy: "Comprehensive accuracy analysis across 5 formulas",
        targetAudience: ["fitness professionals", "researchers", "health enthusiasts"],
        relatedCalculators: [
          "calorie-calculator",
          "mifflin-st-jeor-calculator",
          "harris-benedict-calculator",
          "katch-mcardle-calculator",
          "cunningham-calculator",
          "oxford-calculator",
        ],
      },
    },
  });
}

export default async function CalorieCalculatorComparisonPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getI18n();

  return (
    <>
      <SEOScripts
        canonical={`${getServerUrl()}/${locale}/tools/calorie-calculator-comparison`}
        description={t("tools.calorie-calculator-comparison.meta.description")}
        locale={locale}
        structuredData={{
          type: "Calculator",
          calculatorData: {
            calculatorType: "calorie",
            inputFields: ["gender", "age", "height", "weight", "body fat percentage", "activity level", "goal"],
            outputFields: ["BMR comparison", "TDEE comparison", "accuracy analysis", "formula recommendations"],
            formula: "Multi-Formula Comparison Tool",
            accuracy: "Comprehensive accuracy analysis across 5 formulas",
            targetAudience: ["fitness professionals", "researchers", "health enthusiasts"],
            relatedCalculators: [
              "calorie-calculator",
              "mifflin-st-jeor-calculator",
              "harris-benedict-calculator",
              "katch-mcardle-calculator",
              "cunningham-calculator",
              "oxford-calculator",
            ],
          },
        }}
        title={t("tools.calorie-calculator-comparison.meta.title")}
      />
      <div className="mx-auto w-full max-w-4xl space-y-6 py-6 sm:py-10">
        {env.NEXT_PUBLIC_TOP_CALORIE_CALCULATOR_COMPARISON_AD_SLOT && (
          <HorizontalTopBanner adSlot={env.NEXT_PUBLIC_TOP_CALORIE_CALCULATOR_COMPARISON_AD_SLOT} />
        )}

        <div className="space-y-3">
          <Link
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C6670] transition-colors hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-white !no-underline"
            href={`/${locale}/tools/calorie-calculator`}
          >
            <ChevronLeftIcon className="h-3.5 w-3.5" />
            <span>{t("tools.back_to_calculators")}</span>
          </Link>

          <header className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-3xl">
              {t("tools.calorie-calculator-comparison.title")}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
              {t("tools.calorie-calculator-comparison.subtitle")}
            </p>
          </header>
        </div>

        <CalorieCalculatorComparison />
      </div>
    </>
  );
}
