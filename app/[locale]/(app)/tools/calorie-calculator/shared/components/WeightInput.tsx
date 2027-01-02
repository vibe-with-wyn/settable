"use client";

import { useId } from "react";
import { useI18n } from "locales/client";
import { UnitSystem } from "app/[locale]/(app)/tools/calorie-calculator/calorie-calculator.utils";

interface WeightInputProps {
  value: number;
  unit: UnitSystem;
  onChange: (weight: number) => void;
}

export function WeightInput({ value, unit, onChange }: WeightInputProps) {
  const t = useI18n();
  const inputId = useId();
  const unitLabel = unit === "metric" ? t("tools.calorie-calculator.kg") : t("tools.calorie-calculator.lbs");
  const min = unit === "metric" ? 30 : 66;
  const max = unit === "metric" ? 300 : 660;

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]" htmlFor={inputId}>
        {t("tools.calorie-calculator.weight")}
      </label>
      <div className="relative">
        <input
          className="min-h-[46px] w-full rounded-xl border border-black/[0.10] bg-[#F2F4F7]/75 px-3.5 pr-12 text-base font-semibold tabular-nums text-[#111518] outline-none transition-[border-color,box-shadow,background-color] duration-150 focus-visible:border-[#1B7A5E] focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/25 dark:border-white/[0.10] dark:bg-black/75 dark:text-white dark:focus-visible:border-[#22A07B] dark:focus-visible:bg-[#0B0D0F] dark:focus-visible:ring-[#22A07B]/25"
          id={inputId}
          inputMode="decimal"
          max={max}
          min={min}
          onChange={(e) => onChange(Number(e.target.value))}
          placeholder={t("tools.calorie-calculator.weight_placeholder")}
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
