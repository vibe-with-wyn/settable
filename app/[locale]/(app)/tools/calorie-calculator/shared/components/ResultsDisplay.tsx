"use client";

import { useState } from "react";
import { useI18n } from "locales/client";
import { CalorieResults } from "app/[locale]/(app)/tools/calorie-calculator/calorie-calculator.utils";

import { InfoModal } from "./InfoModal";
import { InfoButton } from "./InfoButton";

interface ResultsDisplayProps {
  results: CalorieResults;
}

export function ResultsDisplay({ results }: ResultsDisplayProps) {
  const t = useI18n();
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const macros = [
    {
      label: t("tools.calorie-calculator.results.protein"),
      grams: results.proteinGrams,
      kcal: results.proteinGrams * 4,
      share: "30%",
      width: 0.3,
      bar: "bg-[#1B7A5E] dark:bg-[#22A07B]",
    },
    {
      label: t("tools.calorie-calculator.results.carbs"),
      grams: results.carbsGrams,
      kcal: results.carbsGrams * 4,
      share: "40%",
      width: 0.4,
      bar: "bg-[#3B82F6] dark:bg-[#60A5FA]",
    },
    {
      label: t("tools.calorie-calculator.results.fat"),
      grams: results.fatGrams,
      kcal: results.fatGrams * 9,
      share: "30%",
      width: 0.3,
      bar: "bg-[#F59E0B] dark:bg-[#FBBF24]",
    },
  ];

  return (
    <section
      aria-live="polite"
      className="space-y-5 rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none"
    >
      {/* Daily Target Hero Readout */}
      <div className="border-b border-black/[0.06] pb-5 dark:border-white/[0.08]">
        <span className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">
          {t("tools.calorie-calculator.results.target")}
        </span>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="font-display text-4xl font-bold tabular-nums tracking-tight text-[#1B7A5E] dark:text-[#22A07B] sm:text-5xl">
            {results.targetCalories.toLocaleString()}
          </span>
          <span className="text-sm font-medium text-[#5C6670] dark:text-[#8E98A3]">kcal / day</span>
        </div>
      </div>

      {/* BMR & TDEE */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-black/[0.05] bg-[#F2F4F7]/70 p-4 dark:border-white/[0.07] dark:bg-black/55">
          <div className="flex items-center justify-between gap-1">
            <span className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">
              {t("tools.calorie-calculator.results.bmr")}
            </span>
            <InfoButton
              onClick={() => setActiveModal("bmr")}
              tooltip={<p className="text-left text-xs">{t("tools.calorie-calculator.results.bmr_explanation")}</p>}
            />
          </div>
          <div className="mt-1.5 font-display text-2xl font-bold tabular-nums text-[#111518] dark:text-white">
            {results.bmr.toLocaleString()}
          </div>
          <div className="text-xs text-[#5C6670] dark:text-[#8E98A3]">kcal</div>
        </div>

        <div className="rounded-2xl border border-black/[0.05] bg-[#F2F4F7]/70 p-4 dark:border-white/[0.07] dark:bg-black/55">
          <div className="flex items-center justify-between gap-1">
            <span className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">
              {t("tools.calorie-calculator.results.tdee")}
            </span>
            <InfoButton
              onClick={() => setActiveModal("tdee")}
              tooltip={<p className="text-left text-xs">{t("tools.calorie-calculator.results.tdee_explanation")}</p>}
            />
          </div>
          <div className="mt-1.5 font-display text-2xl font-bold tabular-nums text-[#111518] dark:text-white">
            {results.tdee.toLocaleString()}
          </div>
          <div className="text-xs text-[#5C6670] dark:text-[#8E98A3]">kcal</div>
        </div>
      </div>

      {/* Macro Breakdown */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#111518] dark:text-white">
            {t("tools.calorie-calculator.results.macros")}
          </h3>
          <InfoButton
            onClick={() => setActiveModal("macros")}
            tooltip={<p className="text-left text-xs">{t("tools.calorie-calculator.results.macros_explanation")}</p>}
          />
        </div>

        <div className="space-y-2.5">
          {macros.map((m) => (
            <div
              className="rounded-2xl border border-black/[0.05] bg-[#F2F4F7]/65 p-3.5 dark:border-white/[0.07] dark:bg-black/55"
              key={m.label}
            >
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-semibold text-[#111518] dark:text-white">{m.label}</span>
                <span className="tabular-nums text-[#5C6670] dark:text-[#8E98A3]">
                  <strong className="font-bold text-[#111518] dark:text-white">{m.grams}g</strong> · {m.kcal} kcal ({m.share})
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.09]">
                <div
                  className={`h-full w-full origin-left rounded-full ${m.bar}`}
                  style={{ transform: `scaleX(${m.width})` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
        {t("tools.calorie-calculator.results.disclaimer")}
      </p>

      <InfoModal
        content={t("tools.calorie-calculator.results.bmr_explanation")}
        isOpen={activeModal === "bmr"}
        onClose={() => setActiveModal(null)}
        title={t("tools.calorie-calculator.results.bmr")}
      />
      <InfoModal
        content={t("tools.calorie-calculator.results.tdee_explanation")}
        isOpen={activeModal === "tdee"}
        onClose={() => setActiveModal(null)}
        title={t("tools.calorie-calculator.results.tdee")}
      />
      <InfoModal
        content={t("tools.calorie-calculator.results.macros_explanation")}
        isOpen={activeModal === "macros"}
        onClose={() => setActiveModal(null)}
        title={t("tools.calorie-calculator.results.macros")}
      />
    </section>
  );
}
