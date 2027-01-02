"use client";

import { useId } from "react";
import { useI18n } from "locales/client";
import { UnitSystem } from "app/[locale]/(app)/tools/bmi-calculator/bmi-calculator.utils";

interface BmiHeightInputProps {
  value: number;
  unit: UnitSystem;
  onChange: (height: number) => void;
}

export function BmiHeightInput({ value, unit, onChange }: BmiHeightInputProps) {
  const t = useI18n();
  const baseId = useId();

  if (unit === "imperial") {
    const totalInches = Math.max(0, value);
    const feet = Math.floor(totalInches / 12);
    const inches = Math.round(totalInches % 12);

    const handleFeetChange = (newFeet: number) => {
      onChange(Math.max(0, newFeet) * 12 + inches);
    };

    const handleInchesChange = (newInches: number) => {
      onChange(feet * 12 + Math.max(0, Math.min(11, newInches)));
    };

    return (
      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold text-[#111518] dark:text-white">{t("bmi-calculator.height")}</legend>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="relative">
              <input
                aria-label={`${t("bmi-calculator.height")} (${t("bmi-calculator.feet")})`}
                className="h-11 w-full rounded-xl border border-black/[0.1] bg-[#F2F4F7]/50 px-3.5 pr-12 text-base font-medium tabular-nums text-[#111518] transition-colors focus:border-[#1B7A5E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B7A5E]/20 dark:border-white/[0.1] dark:bg-black/50 dark:text-white dark:focus:border-[#22A07B] dark:focus:bg-[#0B0D0F] dark:focus:ring-[#22A07B]/20"
                id={`${baseId}-feet`}
                inputMode="numeric"
                max={8}
                min={3}
                onChange={(e) => handleFeetChange(Number(e.target.value))}
                type="number"
                value={feet}
              />
              <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">
                {t("bmi-calculator.feet")}
              </span>
            </div>
          </div>
          <div>
            <div className="relative">
              <input
                aria-label={`${t("bmi-calculator.height")} (${t("bmi-calculator.inches")})`}
                className="h-11 w-full rounded-xl border border-black/[0.1] bg-[#F2F4F7]/50 px-3.5 pr-12 text-base font-medium tabular-nums text-[#111518] transition-colors focus:border-[#1B7A5E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B7A5E]/20 dark:border-white/[0.1] dark:bg-black/50 dark:text-white dark:focus:border-[#22A07B] dark:focus:bg-[#0B0D0F] dark:focus:ring-[#22A07B]/20"
                id={`${baseId}-inches`}
                inputMode="numeric"
                max={11}
                min={0}
                onChange={(e) => handleInchesChange(Number(e.target.value))}
                type="number"
                value={inches}
              />
              <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">
                {t("bmi-calculator.inches")}
              </span>
            </div>
          </div>
        </div>
      </fieldset>
    );
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-[#111518] dark:text-white" htmlFor={`${baseId}-cm`}>
        {t("bmi-calculator.height")}
      </label>
      <div className="relative">
        <input
          className="h-11 w-full rounded-xl border border-black/[0.1] bg-[#F2F4F7]/50 px-3.5 pr-12 text-base font-medium tabular-nums text-[#111518] transition-colors focus:border-[#1B7A5E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B7A5E]/20 dark:border-white/[0.1] dark:bg-black/50 dark:text-white dark:focus:border-[#22A07B] dark:focus:bg-[#0B0D0F] dark:focus:ring-[#22A07B]/20"
          id={`${baseId}-cm`}
          inputMode="numeric"
          max={250}
          min={100}
          onChange={(e) => onChange(Number(e.target.value))}
          placeholder={t("bmi-calculator.height_placeholder")}
          type="number"
          value={value}
        />
        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">
          {t("bmi-calculator.cm")}
        </span>
      </div>
    </div>
  );
}
