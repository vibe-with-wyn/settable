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
    title: t("tools.oxford.meta.title"),
    description: t("tools.oxford.meta.description"),
    keywords: t("tools.oxford.meta.keywords").split(", "),
    locale,
    canonical: `${getServerUrl()}/${locale}/tools/oxford-calculator`,
    structuredData: {
      type: "Calculator",
      calculatorData: {
        calculatorType: "calorie",
        inputFields: ["gender", "age", "height", "weight", "physical activity", "goal"],
        outputFields: ["BMR (Oxford)", "TDEE", "target calories", "recommended macros"],
        formula: "Oxford Equation (2005) - Physical Activity Based",
        accuracy: "Modern accuracy incorporating physical activity (±8-12% error rate)",
        targetAudience: ["modern populations", "diverse ethnicities", "health professionals"],
        relatedCalculators: [
          "calorie-calculator",
          "mifflin-st-jeor-calculator",
          "harris-benedict-calculator",
          "katch-mcardle-calculator",
          "calorie-calculator-comparison",
        ],
      },
    },
  });
}

export default async function OxfordCalculatorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getI18n();

  return (
    <>
      <SEOScripts
        canonical={`${getServerUrl()}/${locale}/tools/oxford-calculator`}
        description={t("tools.oxford.meta.description")}
        locale={locale}
        structuredData={{
          type: "Calculator",
          calculatorData: {
            calculatorType: "calorie",
            inputFields: ["gender", "age", "height", "weight", "physical activity", "goal"],
            outputFields: ["BMR (Oxford)", "TDEE", "target calories", "recommended macros"],
            formula: "Oxford Equation (2005)",
            accuracy: "Modern accuracy incorporating physical activity (±8-12% error rate)",
            targetAudience: ["modern populations", "diverse ethnicities", "health professionals"],
            relatedCalculators: [
              "calorie-calculator",
              "mifflin-st-jeor-calculator",
              "harris-benedict-calculator",
              "katch-mcardle-calculator",
              "calorie-calculator-comparison",
            ],
          },
        }}
        title={t("tools.oxford.meta.title")}
      />
      <div className="mx-auto w-full max-w-4xl space-y-6 py-6 sm:py-10">
        {env.NEXT_PUBLIC_TOP_OXFORD_CALCULATOR_AD_SLOT && <HorizontalTopBanner adSlot={env.NEXT_PUBLIC_TOP_OXFORD_CALCULATOR_AD_SLOT} />}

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
                {t("tools.oxford.title")}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
                {t("tools.oxford.subtitle")}
              </p>
            </div>
            <ToolGuideSheet
              description="Oxford 2005 age-bracketed equation details."
              title={t("tools.oxford.how_it_works")}
              triggerLabel="Formula & math"
            >
              <div className="space-y-4 text-sm leading-relaxed text-[#5C6670] dark:text-[#9CA6B0]">
                <p>{t("tools.oxford.how_it_works_description")}</p>
                <div className="rounded-xl border border-black/[0.06] bg-[#F2F4F7] p-4 font-mono text-xs text-[#111518] dark:border-white/[0.08] dark:bg-black/65 dark:text-[#F5F7F9]">
                  <p>
                    <strong>Men:</strong> BMR = 662 - (9.53 × age) + PA × (15.91 × weight + 539.6 × height)
                  </p>
                  <p className="mt-1.5">
                    <strong>Women:</strong> BMR = 354 - (6.91 × age) + PA × (9.36 × weight + 726 × height)
                  </p>
                </div>
              </div>
            </ToolGuideSheet>
          </header>
        </div>

        <CalorieCalculatorClient config={calculatorConfigs.oxford} />
      </div>
    </>
  );
}
