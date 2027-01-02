"use client";

import { useId } from "react";
import { useI18n } from "locales/client";
import { UnitSystem } from "app/[locale]/(app)/tools/calorie-calculator/calorie-calculator.utils";

interface HeightInputProps {
  value: number;
  unit: UnitSystem;
  onChange: (height: number) => void;
}

const INPUT_CLASS =
  "min-h-[46px] w-full rounded-xl border border-black/[0.10] bg-[#F2F4F7]/75 px-3.5 text-base font-semibold tabular-nums text-[#111518] outline-none transition-[border-color,box-shadow,background-color] duration-150 focus-visible:border-[#1B7A5E] focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/25 dark:border-white/[0.10] dark:bg-black/75 dark:text-white dark:focus-visible:border-[#22A07B] dark:focus-visible:bg-[#0B0D0F] dark:focus-visible:ring-[#22A07B]/25";

export function HeightInput({ value, unit, onChange }: HeightInputProps) {
  const t = useI18n();
  const baseId = useId();

  if (unit === "imperial") {
    const totalInches = value;
    const feet = Math.floor(totalInches / 12);
    const inches = totalInches % 12;

    return (
      <fieldset className="space-y-2">
        <legend className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">
          {t("tools.calorie-calculator.height")}
        </legend>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="relative">
            <input
              aria-label={t("tools.calorie-calculator.feet")}
              className={`${INPUT_CLASS} pr-10`}
              id={`${baseId}-ft`}
              inputMode="numeric"
              max="7"
              min="4"
              onChange={(e) => onChange(Number(e.target.value) * 12 + inches)}
              type="number"
              value={feet}
            />
            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">
              {t("tools.calorie-calculator.feet")}
            </span>
          </div>
          <div className="relative">
            <input
              aria-label={t("tools.calorie-calculator.inches")}
              className={`${INPUT_CLASS} pr-10`}
              id={`${baseId}-in`}
              inputMode="numeric"
              max="11"
              min="0"
              onChange={(e) => onChange(feet * 12 + Number(e.target.value))}
              type="number"
              value={inches}
            />
            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">
              {t("tools.calorie-calculator.inches")}
            </span>
          </div>
        </div>
      </fieldset>
    );
  }

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]" htmlFor={baseId}>
        {t("tools.calorie-calculator.height")}
      </label>
      <div className="relative">
        <input
          className={`${INPUT_CLASS} pr-12`}
          id={baseId}
          inputMode="numeric"
          max="250"
          min="100"
          onChange={(e) => onChange(Number(e.target.value))}
          placeholder={t("tools.calorie-calculator.height_placeholder")}
          type="number"
          value={value}
        />
        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">
          {t("tools.calorie-calculator.cm")}
        </span>
      </div>
    </div>
  );
}
