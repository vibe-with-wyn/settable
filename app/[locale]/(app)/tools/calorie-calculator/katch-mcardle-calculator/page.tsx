import Link from "next/link";
import { Metadata } from "next";
import { ChevronLeftIcon } from "lucide-react";
import { getI18n } from "locales/server";
import { CalorieCalculatorClient } from "app/[locale]/(app)/tools/calorie-calculator/shared/CalorieCalculatorClient";
import { calculatorConfigs } from "app/[locale]/(app)/tools/calorie-calculator/shared/calculator-configs";

import { getServerUrl } from "@/shared/lib/server-url";
import { env } from "@/env";
import { ToolGuideSheet } from "@/components/tools/ToolGuideSheet";
import { generateSEOMetadata, SEOScripts } from "@/components/seo/SEOHead";
import { HorizontalTopBanner } from "@/components/ads";
import "../styles.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getI18n();

  return generateSEOMetadata({
    title: t("tools.katch-mcardle.meta.title"),
    description: t("tools.katch-mcardle.meta.description"),
    keywords: t("tools.katch-mcardle.meta.keywords").split(", "),
    locale,
    canonical: `${getServerUrl()}/${locale}/tools/katch-mcardle-calculator`,
    structuredData: {
      type: "Calculator",
      calculatorData: {
        calculatorType: "calorie",
        inputFields: ["gender", "age", "height", "weight", "body fat percentage", "activity level", "goal"],
        outputFields: ["BMR (Katch-McArdle)", "lean body mass", "TDEE", "target calories", "recommended macros"],
        formula: "Katch-McArdle Equation - Body Composition Based",
        accuracy: "Highest accuracy for lean individuals with known body fat (±5% error rate)",
        targetAudience: ["athletes", "bodybuilders", "fitness professionals", "lean individuals"],
        relatedCalculators: [
          "calorie-calculator",
          "mifflin-st-jeor-calculator",
          "harris-benedict-calculator",
          "cunningham-calculator",
          "calorie-calculator-comparison",
        ],
      },
    },
  });
}

export default async function KatchMcArdleCalculatorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getI18n();

  return (
    <>
      <SEOScripts
        canonical={`${getServerUrl()}/${locale}/tools/katch-mcardle-calculator`}
        description={t("tools.katch-mcardle.meta.description")}
        locale={locale}
        structuredData={{
          type: "Calculator",
          calculatorData: {
            calculatorType: "calorie",
            inputFields: ["gender", "age", "height", "weight", "body fat percentage", "activity level", "goal"],
            outputFields: ["BMR (Katch-McArdle)", "lean body mass", "TDEE", "target calories", "recommended macros"],
            formula: "Katch-McArdle Equation",
            accuracy: "Highest accuracy for lean individuals with known body fat (±5% error rate)",
            targetAudience: ["athletes", "bodybuilders", "fitness professionals", "lean individuals"],
            relatedCalculators: [
              "calorie-calculator",
              "mifflin-st-jeor-calculator",
              "harris-benedict-calculator",
              "cunningham-calculator",
              "calorie-calculator-comparison",
            ],
          },
        }}
        title={t("tools.katch-mcardle.meta.title")}
      />
      <div className="mx-auto w-full max-w-4xl space-y-6 py-6 sm:py-10">
        {env.NEXT_PUBLIC_TOP_KATCH_MCARDLE_CALCULATOR_AD_SLOT && (
          <HorizontalTopBanner adSlot={env.NEXT_PUBLIC_TOP_KATCH_MCARDLE_CALCULATOR_AD_SLOT} />
        )}

        <div className="space-y-3">
          <Link
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C6670] transition-colors hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-white !no-underline"
            href={`/${locale}/tools/calorie-calculator`}
          >
            <ChevronLeftIcon className="h-3.5 w-3.5" />
            <span>{t("tools.back_to_calculators")}</span>
          </Link>

          <header className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <h1 className="font-display text-2xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-3xl">
                {t("tools.katch-mcardle.title")}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
                {t("tools.katch-mcardle.subtitle")}
              </p>
            </div>
            <ToolGuideSheet
              description="Lean body mass equation details and BMR derivation."
              title={t("tools.katch-mcardle.how_it_works")}
              triggerLabel="Formula & math"
            >
              <div className="space-y-4 text-sm leading-relaxed text-[#5C6670] dark:text-[#9CA6B0]">
                <p>{t("tools.katch-mcardle.how_it_works_description")}</p>
                <div className="rounded-xl border border-black/[0.06] bg-[#F2F4F7] p-4 font-mono text-xs text-[#111518] dark:border-white/[0.08] dark:bg-black/65 dark:text-[#F5F7F9]">
                  <p>
                    <strong>Katch-McArdle:</strong> BMR = 370 + (21.6 × lean body mass)
                  </p>
                  <p className="mt-1.5">
                    <strong>Lean Body Mass:</strong> Weight(kg) × (1 - body fat % / 100)
                  </p>
                </div>
              </div>
            </ToolGuideSheet>
          </header>
        </div>

        <CalorieCalculatorClient config={calculatorConfigs["katch-mcardle"]} />
      </div>
    </>
  );
}
