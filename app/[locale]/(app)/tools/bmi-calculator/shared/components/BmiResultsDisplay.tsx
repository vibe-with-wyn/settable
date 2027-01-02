"use client";

import { AlertTriangleIcon, CheckCircleIcon, InfoIcon, XCircleIcon } from "lucide-react";
import { useI18n } from "locales/client";
import {
  BmiCategory,
  BmiResult,
  HealthRisk,
  UnitSystem,
  convertWeight,
} from "app/[locale]/(app)/tools/bmi-calculator/bmi-calculator.utils";

import { ToolGuideSheet } from "@/components/tools/ToolGuideSheet";

interface BmiResultsDisplayProps {
  result: BmiResult;
  unit?: UnitSystem;
}

const SCALE_MIN = 14;
const SCALE_MAX = 42;

const WHO_ROWS: { category: BmiCategory; range: string; dotClass: string }[] = [
  { category: "severe_thinness", range: "< 16.0", dotClass: "bg-rose-500" },
  { category: "moderate_thinness", range: "16.0 - 16.9", dotClass: "bg-amber-500" },
  { category: "mild_thinness", range: "17.0 - 18.4", dotClass: "bg-sky-500" },
  { category: "normal", range: "18.5 - 24.9", dotClass: "bg-[#1B7A5E] dark:bg-[#22A07B]" },
  { category: "overweight", range: "25.0 - 29.9", dotClass: "bg-amber-500" },
  { category: "obese_class_1", range: "30.0 - 34.9", dotClass: "bg-orange-500" },
  { category: "obese_class_2", range: "35.0 - 39.9", dotClass: "bg-rose-500" },
  { category: "obese_class_3", range: ">= 40.0", dotClass: "bg-rose-600" },
];

export function BmiResultsDisplay({ result, unit = "metric" }: BmiResultsDisplayProps) {
  const t = useI18n();

  const getBadgeStyle = (category: BmiCategory) => {
    switch (category) {
      case "normal":
        return "bg-[#1B7A5E]/[0.12] text-[#1B7A5E] dark:bg-[#22A07B]/[0.18] dark:text-[#22A07B]";
      case "mild_thinness":
        return "bg-sky-500/[0.12] text-sky-700 dark:bg-sky-400/[0.15] dark:text-sky-300";
      case "moderate_thinness":
      case "overweight":
        return "bg-amber-500/[0.12] text-amber-700 dark:bg-amber-400/[0.15] dark:text-amber-300";
      case "obese_class_1":
        return "bg-orange-500/[0.12] text-orange-700 dark:bg-orange-400/[0.15] dark:text-orange-300";
      default:
        return "bg-rose-500/[0.12] text-rose-700 dark:bg-rose-400/[0.15] dark:text-rose-300";
    }
  };

  const getRiskStyle = (risk: HealthRisk) => {
    switch (risk) {
      case "low":
      case "normal":
        return "text-[#1B7A5E] dark:text-[#22A07B]";
      case "increased":
        return "text-amber-700 dark:text-amber-400";
      case "high":
        return "text-orange-700 dark:text-orange-400";
      default:
        return "text-rose-700 dark:text-rose-400";
    }
  };

  const getRiskIcon = (risk: HealthRisk) => {
    switch (risk) {
      case "low":
      case "normal":
        return <CheckCircleIcon className="h-4 w-4 shrink-0" />;
      case "increased":
      case "high":
        return <AlertTriangleIcon className="h-4 w-4 shrink-0" />;
      default:
        return <XCircleIcon className="h-4 w-4 shrink-0" />;
    }
  };

  const formatWeightVal = (kg: number) => {
    if (unit === "imperial") {
      return `${(Math.round(convertWeight(kg, "metric", "imperial") * 10) / 10).toFixed(1)} ${t("bmi-calculator.lbs")}`;
    }
    return `${(Math.round(kg * 10) / 10).toFixed(1)} ${t("bmi-calculator.kg")}`;
  };

  const markerPct = Math.min(100, Math.max(0, ((result.bmi - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100));

  return (
    <div className="space-y-6">
      {/* Primary BMI Readout */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">{t("bmi-calculator.your_bmi")}</p>
          <div className="mt-1 flex items-center gap-3">
            <span className="font-display text-5xl font-bold tracking-tight tabular-nums text-[#111518] dark:text-white">
              {result.bmi.toFixed(1)}
            </span>
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getBadgeStyle(result.category)}`}>
              {t(`bmi-calculator.category_${result.category}` as keyof typeof t)}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-black/[0.06] bg-[#F2F4F7]/70 px-3.5 py-2.5 dark:border-white/[0.06] dark:bg-black/50">
          <p className="text-[11px] font-medium text-[#5C6670] dark:text-[#8E98A3]">{t("bmi-calculator.health_risk")}</p>
          <div className={`mt-0.5 flex items-center gap-1.5 text-sm font-semibold ${getRiskStyle(result.healthRisk)}`}>
            {getRiskIcon(result.healthRisk)}
            <span>{t(`bmi-calculator.risk_${result.healthRisk}` as keyof typeof t)}</span>
          </div>
        </div>
      </div>

      {/* WHO Horizontal Scale Bar */}
      <div className="space-y-2">
        <div className="relative pt-2">
          <div className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/[0.08]">
            <div className="h-full bg-sky-500/75" style={{ width: "16.07%" }} />
            <div className="h-full bg-[#1B7A5E] dark:bg-[#22A07B]" style={{ width: "23.21%" }} />
            <div className="h-full bg-amber-500/85" style={{ width: "17.86%" }} />
            <div className="h-full bg-rose-500/80" style={{ width: "42.86%" }} />
          </div>
          <div
            aria-hidden="true"
            className="absolute top-0.5 h-5 w-1 -translate-x-1/2 rounded-full bg-[#111518] ring-2 ring-white dark:bg-white dark:ring-[#121417]"
            style={{ left: `${markerPct}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] font-medium tabular-nums text-[#5C6670] dark:text-[#8E98A3]">
          <span>14</span>
          <span>18.5</span>
          <span>25</span>
          <span>30</span>
          <span>42+</span>
        </div>
      </div>

      {/* Key Summary Tiles */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-black/[0.05] bg-[#F2F4F7]/70 p-3.5 dark:border-white/[0.06] dark:bg-black/50">
          <p className="text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">{t("bmi-calculator.ideal_weight")}</p>
          <p className="mt-1 font-display text-base font-bold tabular-nums text-[#111518] dark:text-white">
            {formatWeightVal(result.detailedInfo.idealWeight.min)} - {formatWeightVal(result.detailedInfo.idealWeight.max)}
          </p>
          <p className="mt-0.5 text-[11px] text-[#5C6670] dark:text-[#8E98A3]">{t("bmi-calculator.normal_range")}</p>
        </div>

        <div className="rounded-xl border border-black/[0.05] bg-[#F2F4F7]/70 p-3.5 dark:border-white/[0.06] dark:bg-black/50">
          <p className="text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">
            {result.detailedInfo.weightToLose
              ? t("bmi-calculator.weight_to_lose")
              : result.detailedInfo.weightToGain
                ? t("bmi-calculator.weight_to_gain")
                : t("bmi-calculator.bmi_category")}
          </p>
          <p className="mt-1 font-display text-base font-bold tabular-nums text-[#111518] dark:text-white">
            {result.detailedInfo.weightToLose
              ? formatWeightVal(result.detailedInfo.weightToLose)
              : result.detailedInfo.weightToGain
                ? formatWeightVal(result.detailedInfo.weightToGain)
                : `${result.detailedInfo.bmiRange.min} - ${result.detailedInfo.bmiRange.max}`}
          </p>
          <p className="mt-0.5 text-[11px] text-[#5C6670] dark:text-[#8E98A3]">
            {result.detailedInfo.weightToLose || result.detailedInfo.weightToGain
              ? "To reach 18.5 to 24.9 BMI"
              : "Inside healthy WHO range"}
          </p>
        </div>
      </div>

      {/* Progressive Disclosure: Full Breakdown & Recommendations Sheet */}
      <ToolGuideSheet
        description={`BMI ${result.bmi.toFixed(1)} (${t(`bmi-calculator.category_${result.category}` as keyof typeof t)})`}
        title="BMI breakdown & recommendations"
        triggerLabel="View breakdown & recommendations"
        triggerVariant="inline"
      >
        <div className="space-y-6">
          {/* Secondary Indices */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-black/[0.05] bg-[#F2F4F7]/70 p-3.5 dark:border-white/[0.06] dark:bg-black/50">
              <p className="text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">{t("bmi-calculator.bmi_prime")}</p>
              <p className="mt-1 font-display text-lg font-bold tabular-nums text-[#111518] dark:text-white">
                {result.bmiPrime.toFixed(2)}
              </p>
              <p className="mt-0.5 text-[11px] text-[#5C6670] dark:text-[#8E98A3]">Healthy target: 0.74 to 1.00</p>
            </div>

            <div className="rounded-xl border border-black/[0.05] bg-[#F2F4F7]/70 p-3.5 dark:border-white/[0.06] dark:bg-black/50">
              <p className="text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">{t("bmi-calculator.ponderal_index")}</p>
              <p className="mt-1 font-display text-lg font-bold tabular-nums text-[#111518] dark:text-white">
                {result.ponderalIndex.toFixed(1)}{" "}
                <span className="font-sans text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">kg/m³</span>
              </p>
              <p className="mt-0.5 text-[11px] text-[#5C6670] dark:text-[#8E98A3]">Typical range: 11 to 14</p>
            </div>
          </div>

          {/* WHO Classification Reference */}
          <div className="rounded-xl border border-black/[0.06] bg-[#F2F4F7]/50 p-4 dark:border-white/[0.06] dark:bg-black/40">
            <h2 className="text-xs font-semibold text-[#111518] dark:text-white">{t("bmi-calculator.bmi_range")} (WHO)</h2>
            <div className="mt-2.5 divide-y divide-black/[0.05] dark:divide-white/[0.06]">
              {WHO_ROWS.map((row) => {
                const active = row.category === result.category;
                return (
                  <div
                    className={`flex items-center justify-between py-2 text-xs ${
                      active ? "font-semibold text-[#111518] dark:text-white" : "text-[#5C6670] dark:text-[#8E98A3]"
                    }`}
                    key={row.category}
                  >
                    <span className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${row.dotClass}`} />
                      {t(`bmi-calculator.category_${row.category}` as keyof typeof t)}
                    </span>
                    <span className="tabular-nums">{row.range}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recommendations */}
          <div className="space-y-2.5">
            <h2 className="text-sm font-semibold text-[#111518] dark:text-white">{t("bmi-calculator.recommendations_label")}</h2>
            <ul className="space-y-2">
              {result.recommendations.map((recommendation, index) => (
                <li className="flex items-start gap-2.5 text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]" key={index}>
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#1B7A5E] dark:text-[#22A07B]" />
                  <span>{recommendation}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Limitations & Disclaimer */}
          <div className="space-y-3 border-t border-black/[0.06] pt-4 text-xs leading-relaxed text-[#5C6670] dark:border-white/[0.08] dark:text-[#8E98A3]">
            <div className="flex items-start gap-2.5">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#5C6670] dark:text-[#8E98A3]" />
              <p>
                <strong className="font-semibold text-[#111518] dark:text-white">{t("bmi-calculator.limitations_title")}:</strong>{" "}
                {t("bmi-calculator.limitations_text")}
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <p>{t("bmi-calculator.disclaimer")}</p>
            </div>
          </div>
        </div>
      </ToolGuideSheet>
    </div>
  );
}
