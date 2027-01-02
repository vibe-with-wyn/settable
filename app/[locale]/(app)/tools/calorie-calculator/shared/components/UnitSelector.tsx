"use client";

import { useI18n } from "locales/client";
import { UnitSystem } from "app/[locale]/(app)/tools/calorie-calculator/calorie-calculator.utils";

import { cn } from "@/shared/lib/utils";

interface UnitSelectorProps {
  value: UnitSystem;
  onChange: (unit: UnitSystem) => void;
}

export function UnitSelector({ value, onChange }: UnitSelectorProps) {
  const t = useI18n();

  const options: Array<{ id: UnitSystem; label: string }> = [
    { id: "metric", label: t("tools.calorie-calculator.metric") },
    { id: "imperial", label: t("tools.calorie-calculator.imperial") },
  ];

  return (
    <fieldset className="space-y-2">
      <legend className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">
        {t("tools.calorie-calculator.units")}
      </legend>
      <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-black/[0.07] bg-[#F2F4F7] p-1 dark:border-white/[0.08] dark:bg-black/70">
        {options.map((opt) => {
          const active = value === opt.id;
          return (
            <button
              aria-pressed={active}
              className={cn(
                "min-h-[44px] rounded-xl px-4 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/40 dark:focus-visible:ring-[#22A07B]/45",
                active
                  ? "bg-white text-[#1B7A5E] shadow-sm dark:bg-[#1B1F25] dark:text-[#22A07B]"
                  : "text-[#5C6670] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-white",
              )}
              key={opt.id}
              onClick={() => onChange(opt.id)}
              type="button"
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
