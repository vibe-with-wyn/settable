"use client";

import { Check } from "lucide-react";
import { useI18n } from "locales/client";
import { ActivityLevel } from "app/[locale]/(app)/tools/calorie-calculator/calorie-calculator.utils";

import { cn } from "@/shared/lib/utils";

interface ActivityLevelSelectorProps {
  value: ActivityLevel;
  onChange: (level: ActivityLevel) => void;
}

const ACTIVITY_LEVELS: ActivityLevel[] = ["sedentary", "light", "moderate", "active", "very_active"];

export function ActivityLevelSelector({ value, onChange }: ActivityLevelSelectorProps) {
  const t = useI18n();

  return (
    <fieldset className="space-y-2">
      <legend className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">
        {t("tools.calorie-calculator.activity_level")}
      </legend>
      <div className="space-y-2">
        {ACTIVITY_LEVELS.map((level) => {
          const isSelected = value === level;

          return (
            <button
              aria-pressed={isSelected}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/40 dark:focus-visible:ring-[#22A07B]/45",
                isSelected
                  ? "border-[#1B7A5E] bg-[#1B7A5E]/[0.08] dark:border-[#22A07B] dark:bg-[#22A07B]/[0.12]"
                  : "border-black/[0.07] bg-[#F2F4F7]/55 hover:border-black/[0.15] dark:border-white/[0.08] dark:bg-black/55 dark:hover:border-white/[0.16]",
              )}
              key={level}
              onClick={() => onChange(level)}
              type="button"
            >
              <div className="min-w-0">
                <div
                  className={cn(
                    "text-sm font-semibold",
                    isSelected ? "text-[#1B7A5E] dark:text-[#22A07B]" : "text-[#111518] dark:text-white",
                  )}
                >
                  {t(`tools.calorie-calculator.activity.${level}`)}
                </div>
                <div className="mt-0.5 text-xs text-[#5C6670] dark:text-[#8E98A3]">
                  {t(`tools.calorie-calculator.activity.${level}_desc`)}
                </div>
              </div>
              {isSelected && (
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1B7A5E] text-white dark:bg-[#22A07B] dark:text-[#05130e]">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
