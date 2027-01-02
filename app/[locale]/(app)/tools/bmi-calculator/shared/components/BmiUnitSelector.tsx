"use client";

import { useI18n } from "locales/client";
import { UnitSystem } from "app/[locale]/(app)/tools/bmi-calculator/bmi-calculator.utils";

interface BmiUnitSelectorProps {
  value: UnitSystem;
  onChange: (unit: UnitSystem) => void;
}

export function BmiUnitSelector({ value, onChange }: BmiUnitSelectorProps) {
  const t = useI18n();

  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-semibold text-[#111518] dark:text-white">{t("bmi-calculator.units")}</legend>
      <div className="grid grid-cols-2 gap-1 rounded-xl border border-black/[0.06] bg-[#F2F4F7] p-1 dark:border-white/[0.08] dark:bg-black/60">
        {(["metric", "imperial"] as const).map((option) => {
          const active = value === option;
          return (
            <button
              aria-pressed={active}
              className={`min-h-[40px] rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                active
                  ? "bg-white text-[#1B7A5E] shadow-sm dark:bg-[#1C2127] dark:text-[#22A07B]"
                  : "text-[#5C6670] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-white"
              }`}
              key={option}
              onClick={() => onChange(option)}
              type="button"
            >
              {t(`bmi-calculator.${option}`)}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
