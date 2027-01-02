"use client";

import { useId } from "react";
import { useI18n } from "locales/client";
import { UnitSystem } from "app/[locale]/(app)/tools/bmi-calculator/bmi-calculator.utils";

interface BmiWeightInputProps {
  value: number;
  unit: UnitSystem;
  onChange: (weight: number) => void;
}

export function BmiWeightInput({ value, unit, onChange }: BmiWeightInputProps) {
  const t = useI18n();
  const inputId = useId();
  const unitLabel = unit === "metric" ? t("bmi-calculator.kg") : t("bmi-calculator.lbs");
  const min = unit === "metric" ? 30 : 66;
  const max = unit === "metric" ? 300 : 660;

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-[#111518] dark:text-white" htmlFor={inputId}>
        {t("bmi-calculator.weight")}
      </label>
      <div className="relative">
        <input
          className="h-11 w-full rounded-xl border border-black/[0.1] bg-[#F2F4F7]/50 px-3.5 pr-12 text-base font-medium tabular-nums text-[#111518] transition-colors focus:border-[#1B7A5E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B7A5E]/20 dark:border-white/[0.1] dark:bg-black/50 dark:text-white dark:focus:border-[#22A07B] dark:focus:bg-[#0B0D0F] dark:focus:ring-[#22A07B]/20"
          id={inputId}
          inputMode="decimal"
          max={max}
          min={min}
          onChange={(e) => onChange(Number(e.target.value))}
          placeholder={t("bmi-calculator.weight_placeholder")}
          step="0.1"
          type="number"
          value={value}
        />
        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">
          {unitLabel}
        </span>
      </div>
    </div>
  );
}
