"use client";

import React from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCurrentLocale, useI18n } from "locales/client";

import { env } from "@/env";
import { ToolGuideSheet } from "@/components/tools/ToolGuideSheet";
import { HorizontalBottomBanner, HorizontalTopBanner } from "@/components/ads";

interface CalculatorFormula {
  id: string;
  href: string;
  year: string;
  accuracy: "high" | "good";
  bestFor: string;
  recommended?: boolean;
}

const FORMULAS: CalculatorFormula[] = [
  {
    id: "mifflin-st-jeor",
    href: "/tools/calorie-calculator/mifflin-st-jeor-calculator",
    year: "1990",
    accuracy: "high",
    bestFor: "general",
    recommended: true,
  },
  {
    id: "katch-mcardle",
    href: "/tools/calorie-calculator/katch-mcardle-calculator",
    year: "1996",
    accuracy: "high",
    bestFor: "athletes",
  },
  {
    id: "cunningham",
    href: "/tools/calorie-calculator/cunningham-calculator",
    year: "1980",
    accuracy: "high",
    bestFor: "bodybuilders",
  },
  {
    id: "harris-benedict",
    href: "/tools/calorie-calculator/harris-benedict-calculator",
    year: "1984",
    accuracy: "good",
    bestFor: "traditional",
  },
  {
    id: "oxford",
    href: "/tools/calorie-calculator/oxford-calculator",
    year: "2005",
    accuracy: "good",
    bestFor: "european",
  },
];

export function CalorieCalculatorHub() {
  const t = useI18n();
  const locale = useCurrentLocale();

  return (
    <div className="space-y-7">
      {(env.NEXT_PUBLIC_TOP_CALCULATOR_HUB_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_TOP_CALCULATOR_HUB_PLACEMENT_ID) && (
        <HorizontalTopBanner
          adSlot={env.NEXT_PUBLIC_TOP_CALCULATOR_HUB_BANNER_AD_SLOT}
          ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_TOP_CALCULATOR_HUB_PLACEMENT_ID}
        />
      )}

      <div className="space-y-3">
        <Link
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C6670] transition-colors hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-white !no-underline"
          href={`/${locale}/tools`}
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>{t("tools.title")}</span>
        </Link>

        <header className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-3xl">
              {t("tools.calorie-calculator-hub.title")}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
              {t("tools.calorie-calculator-hub.subtitle")}
            </p>
          </div>
          <ToolGuideSheet
            description="When to use Mifflin-St Jeor, Harris-Benedict, or body-fat formulas."
            title={t("tools.calorie-calculator-hub.which_formula")}
            triggerLabel="How to choose"
          >
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-[#5C6670] dark:text-[#9CA6B0]">
                {t("tools.calorie-calculator-hub.formula_explanation")}
              </p>
              <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[#5C6670] marker:text-[#1B7A5E] dark:text-[#9CA6B0] dark:marker:text-[#22A07B]">
                <li>
                  <strong className="font-semibold text-[#111518] dark:text-white">
                    {t("tools.calorie-calculator-hub.mifflin-st-jeor.title")}:
                  </strong>{" "}
                  {t("tools.calorie-calculator-hub.recommendation_general")}
                </li>
                <li>
                  <strong className="font-semibold text-[#111518] dark:text-white">
                    {t("tools.calorie-calculator-hub.harris-benedict.title")}:
                  </strong>{" "}
                  {t("tools.calorie-calculator-hub.recommendation_traditional")}
                </li>
                <li>
                  <strong className="font-semibold text-[#111518] dark:text-white">
                    {t("tools.calorie-calculator-hub.katch-mcardle.title")}:
                  </strong>{" "}
                  {t("tools.calorie-calculator-hub.recommendation_bodyfat")}
                </li>
              </ul>
            </div>
          </ToolGuideSheet>
        </header>
      </div>

      {/* Formula Index */}
      <div className="overflow-hidden rounded-[24px] border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
        <ul className="divide-y divide-black/[0.06] dark:divide-white/[0.07]">
          {FORMULAS.map((formula) => (
            <li key={formula.id}>
              <Link
                className="group flex flex-col gap-3 px-5 py-4 transition-colors duration-150 hover:bg-[#F2F4F7]/70 dark:hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5 !no-underline"
                href={`/${locale}${formula.href}`}
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-bold tracking-tight text-[#111518] dark:text-white">
                      {t(`tools.calorie-calculator-hub.${formula.id}.title` as keyof typeof t)}
                    </h2>
                    <span className="rounded-full bg-[#F2F4F7] px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-[#5C6670] dark:bg-black/70 dark:text-[#8E98A3]">
                      {formula.year}
                    </span>
                    {formula.recommended && (
                      <span className="rounded-full bg-[#1B7A5E]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#1B7A5E] dark:bg-[#22A07B]/18 dark:text-[#22A07B]">
                        Default choice
                      </span>
                    )}
                  </div>
                  <p className="max-w-xl text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
                    {t(`tools.calorie-calculator-hub.${formula.id}.description` as keyof typeof t)}
                  </p>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                  <div className="text-left sm:text-right">
                    <div className="text-xs font-semibold text-[#111518] dark:text-[#F5F7F9]">
                      {t(`tools.calorie-calculator-hub.best_for_${formula.bestFor}` as keyof typeof t)}
                    </div>
                    <div className="text-[11px] text-[#5C6670] dark:text-[#8E98A3]">
                      {t("tools.calorie-calculator-hub.accuracy")}: {t(`tools.calorie-calculator-hub.accuracy_${formula.accuracy}`)}
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-[#8E98A3] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#1B7A5E] dark:group-hover:text-[#22A07B]" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Compare all 5 formulas bar */}
      <Link
        className="group flex items-center justify-between gap-4 rounded-[22px] border border-[#1B7A5E]/25 bg-[#1B7A5E]/[0.06] px-5 py-4 transition-colors duration-150 hover:border-[#1B7A5E]/45 hover:bg-[#1B7A5E]/[0.10] dark:border-[#22A07B]/30 dark:bg-[#22A07B]/[0.09] dark:hover:border-[#22A07B]/50 sm:px-6 !no-underline"
        href={`/${locale}/tools/calorie-calculator/calorie-calculator-comparison`}
      >
        <div>
          <h2 className="text-sm font-bold text-[#111518] dark:text-white">
            {t("tools.calorie-calculator-hub.comparison.title")}
          </h2>
          <p className="mt-0.5 text-xs text-[#5C6670] dark:text-[#9CA6B0]">
            {t("tools.calorie-calculator-hub.comparison.description")}
          </p>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-[#1B7A5E] transition-transform duration-150 group-hover:translate-x-0.5 dark:text-[#22A07B]" />
      </Link>

      {(env.NEXT_PUBLIC_BOTTOM_CALCULATOR_HUB_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_BOTTOM_CALCULATOR_HUB_PLACEMENT_ID) && (
        <HorizontalBottomBanner
          adSlot={env.NEXT_PUBLIC_BOTTOM_CALCULATOR_HUB_BANNER_AD_SLOT}
          ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_BOTTOM_CALCULATOR_HUB_PLACEMENT_ID}
        />
      )}
    </div>
  );
}
