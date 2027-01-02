"use client";

import { useMemo, useState } from "react";
import { useI18n } from "locales/client";
import { BodyFatInput } from "app/[locale]/(app)/tools/calorie-calculator/shared/components/BodyFatInput";
import {
  ActivityLevelSelector,
  AgeInput,
  GenderSelector,
  GoalSelector,
  HeightInput,
  UnitSelector,
  WeightInput,
} from "app/[locale]/(app)/tools/calorie-calculator/shared/components";
import {
  calculateCalories,
  CalorieCalculatorInputs,
  CalorieResults,
} from "app/[locale]/(app)/tools/calorie-calculator/shared/calorie-formulas.utils";

import { env } from "@/env";
import { HorizontalBottomBanner } from "@/components/ads";

type FormulaKey = "mifflin" | "harris" | "katch" | "cunningham" | "oxford";

interface FormulaEntry {
  name: string;
  formula: FormulaKey;
  note: string;
}

interface ComputedFormula extends FormulaEntry {
  results: CalorieResults | null;
  error?: string;
}

export function CalorieCalculatorComparison() {
  const t = useI18n();

  const [inputs, setInputs] = useState<CalorieCalculatorInputs>({
    gender: "male",
    unit: "metric",
    age: 25,
    height: 170,
    weight: 70,
    activityLevel: "moderate",
    goal: "maintain",
    bodyFatPercentage: 15,
  });

  const updateInput = <K extends keyof CalorieCalculatorInputs>(key: K, value: CalorieCalculatorInputs[K]) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const formulaResults = useMemo<ComputedFormula[]>(() => {
    const definitions: FormulaEntry[] = [
      {
        name: t("tools.calorie-calculator-hub.mifflin-st-jeor.title"),
        formula: "mifflin",
        note: "Baseline",
      },
      {
        name: t("tools.calorie-calculator-hub.harris-benedict.title"),
        formula: "harris",
        note: "Revised 1984",
      },
      {
        name: t("tools.calorie-calculator-hub.katch-mcardle.title"),
        formula: "katch",
        note: "Uses body fat %",
      },
      {
        name: t("tools.calorie-calculator-hub.cunningham.title"),
        formula: "cunningham",
        note: "Lean mass / athletes",
      },
      {
        name: t("tools.calorie-calculator-hub.oxford.title"),
        formula: "oxford",
        note: "Age-stratified",
      },
    ];

    return definitions.map((def) => {
      try {
        return {
          ...def,
          results: calculateCalories(inputs, def.formula),
        };
      } catch (error) {
        return {
          ...def,
          results: null,
          error: error instanceof Error ? error.message : "Calculation error",
        };
      }
    });
  }, [inputs, t]);

  const baseline = formulaResults.find((r) => r.formula === "mifflin")?.results ?? null;

  const validTargets = formulaResults
    .map((r) => r.results?.targetCalories)
    .filter((v): v is number => typeof v === "number" && Number.isFinite(v));

  const minTarget = validTargets.length > 0 ? Math.min(...validTargets) : null;
  const maxTarget = validTargets.length > 0 ? Math.max(...validTargets) : null;
  const spread = minTarget !== null && maxTarget !== null ? maxTarget - minTarget : null;

  return (
    <div className="space-y-6">
      {/* Live Input Form */}
      <form
        className="rounded-2xl border border-black/[0.06] bg-white p-5 sm:p-7 dark:border-white/[0.08] dark:bg-[#121417]"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold tracking-tight text-[#111518] dark:text-white">
            {t("tools.calorie-calculator-comparison.input_details")}
          </h2>
          <span className="text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">Updates all 5 formulas live</span>
        </div>

        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <GenderSelector onChange={(gender) => updateInput("gender", gender)} value={inputs.gender} />
            <UnitSelector onChange={(unit) => updateInput("unit", unit)} value={inputs.unit} />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <AgeInput onChange={(age) => updateInput("age", age)} value={inputs.age} />
            <HeightInput onChange={(height) => updateInput("height", height)} unit={inputs.unit} value={inputs.height} />
            <WeightInput onChange={(weight) => updateInput("weight", weight)} unit={inputs.unit} value={inputs.weight} />
          </div>

          <BodyFatInput onChange={(bodyFat) => updateInput("bodyFatPercentage", bodyFat)} value={inputs.bodyFatPercentage || 15} />

          <ActivityLevelSelector onChange={(level) => updateInput("activityLevel", level)} value={inputs.activityLevel} />

          <GoalSelector onChange={(goal) => updateInput("goal", goal)} value={inputs.goal} />
        </div>
      </form>

      {/* Live Comparison Table */}
      <section className="rounded-2xl border border-black/[0.06] bg-white p-5 sm:p-7 dark:border-white/[0.08] dark:bg-[#121417]">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-lg font-bold tracking-tight text-[#111518] dark:text-white">
            {t("tools.calorie-calculator-comparison.results_comparison")}
          </h2>
          {minTarget !== null && maxTarget !== null && spread !== null && (
            <p className="text-xs font-medium tabular-nums text-[#5C6670] dark:text-[#8E98A3]">
              Range: <span className="font-semibold text-[#111518] dark:text-white">{minTarget.toLocaleString()}</span> to{" "}
              <span className="font-semibold text-[#111518] dark:text-white">{maxTarget.toLocaleString()} kcal</span> ({spread} kcal spread)
            </p>
          )}
        </div>

        <div
          aria-label={t("tools.calorie-calculator-comparison.results_comparison")}
          className="overflow-x-auto rounded-xl border border-black/[0.06] dark:border-white/[0.08]"
          role="region"
          tabIndex={0}
        >
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-black/[0.06] bg-[#F2F4F7]/70 text-xs font-semibold text-[#5C6670] dark:border-white/[0.08] dark:bg-black/40 dark:text-[#8E98A3]">
                <th className="px-4 py-3 font-semibold" scope="col">
                  Formula
                </th>
                <th className="px-4 py-3 text-right font-semibold" scope="col">
                  {t("tools.calorie-calculator.results.target")}
                </th>
                <th className="px-4 py-3 text-right font-semibold" scope="col">
                  BMR
                </th>
                <th className="px-4 py-3 text-right font-semibold" scope="col">
                  TDEE
                </th>
                <th className="px-4 py-3 text-right font-semibold" scope="col">
                  {t("tools.calorie-calculator-comparison.vs_mifflin")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
              {formulaResults.map((item) => {
                const isBaseline = item.formula === "mifflin";
                const diff =
                  item.results && baseline ? item.results.targetCalories - baseline.targetCalories : null;
                const pct =
                  diff !== null && baseline && baseline.targetCalories > 0
                    ? (diff / baseline.targetCalories) * 100
                    : null;

                return (
                  <tr
                    className={
                      isBaseline
                        ? "bg-[#1B7A5E]/[0.06] dark:bg-[#22A07B]/[0.09]"
                        : "bg-transparent transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
                    }
                    key={item.formula}
                  >
                    <th className="px-4 py-3.5 font-medium text-[#111518] dark:text-white" scope="row">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold">{item.name}</span>
                        {isBaseline ? (
                          <span className="rounded-full bg-[#1B7A5E]/15 px-2 py-0.5 text-[11px] font-semibold text-[#1B7A5E] dark:bg-[#22A07B]/20 dark:text-[#22A07B]">
                            {item.note}
                          </span>
                        ) : (
                          <span className="text-xs font-normal text-[#5C6670] dark:text-[#8E98A3]">{item.note}</span>
                        )}
                      </div>
                    </th>

                    {item.error || !item.results ? (
                      <td className="px-4 py-3.5 text-right text-xs text-rose-600 dark:text-rose-400" colSpan={4}>
                        {item.error ?? "Invalid input"}
                      </td>
                    ) : (
                      <>
                        <td className="px-4 py-3.5 text-right font-display text-base font-bold tabular-nums text-[#111518] dark:text-white">
                          {item.results.targetCalories.toLocaleString()}{" "}
                          <span className="font-sans text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">kcal</span>
                        </td>
                        <td className="px-4 py-3.5 text-right tabular-nums text-[#424B54] dark:text-[#C8D0D8]">
                          {item.results.bmr.toLocaleString()}
                        </td>
                        <td className="px-4 py-3.5 text-right tabular-nums text-[#424B54] dark:text-[#C8D0D8]">
                          {item.results.tdee.toLocaleString()}
                        </td>
                        <td className="px-4 py-3.5 text-right text-xs font-semibold tabular-nums">
                          {isBaseline ? (
                            <span className="text-[#5C6670] dark:text-[#8E98A3]">0 kcal</span>
                          ) : diff !== null && pct !== null ? (
                            <span
                              className={
                                diff > 0
                                  ? "text-amber-700 dark:text-amber-400"
                                  : diff < 0
                                    ? "text-[#1B7A5E] dark:text-[#22A07B]"
                                    : "text-[#5C6670] dark:text-[#8E98A3]"
                              }
                            >
                              {diff > 0 ? "+" : ""}
                              {diff} kcal ({pct > 0 ? "+" : ""}
                              {pct.toFixed(1)}%)
                            </span>
                          ) : null}
                        </td>
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {baseline && (
          <div className="mt-5 rounded-xl border border-black/[0.06] bg-[#F2F4F7]/70 p-4 dark:border-white/[0.06] dark:bg-black/40">
            <h3 className="text-sm font-semibold text-[#111518] dark:text-white">
              {t("tools.calorie-calculator-comparison.summary")}
            </h3>
            <div className="mt-1.5 space-y-1.5 text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
              <p>{t("tools.calorie-calculator-comparison.summary_explanation")}</p>
              <p className="font-medium text-[#111518] dark:text-white">
                {t("tools.calorie-calculator-comparison.recommendation")}
              </p>
            </div>
          </div>
        )}
      </section>

      {(env.NEXT_PUBLIC_BOTTOM_CALORIE_CALCULATOR_COMPARISON_AD_SLOT || env.NEXT_PUBLIC_EZOIC_BOTTOM_CALORIE_COMPARISON_PLACEMENT_ID) && (
        <HorizontalBottomBanner
          adSlot={env.NEXT_PUBLIC_BOTTOM_CALORIE_CALCULATOR_COMPARISON_AD_SLOT}
          ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_BOTTOM_CALORIE_COMPARISON_PLACEMENT_ID}
        />
      )}
    </div>
  );
}
