"use client";

import { useI18n } from "locales/client";

import { Slider } from "@/components/ui/slider";

interface AgeInputProps {
  value: number;
  onChange: (age: number) => void;
}

export function AgeInput({ value, onChange }: AgeInputProps) {
  const t = useI18n();
  const clampedValue = Math.min(100, Math.max(13, Number.isFinite(value) ? value : 25));

  return (
    <div>
      <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-[#5C6670] dark:text-[#8E98A3]">
        {t("tools.calorie-calculator.age")}
      </label>
      <div className="rounded-2xl border border-black/[0.08] bg-white p-4 transition-colors duration-150 hover:border-[#1B7A5E]/35 dark:border-white/[0.09] dark:bg-[#121417] dark:hover:border-[#22A07B]/40">
        <div className="flex items-center gap-4">
          <input
            className="w-24 rounded-xl border border-black/[0.10] bg-[#F2F4F7]/80 px-3 py-2 text-center text-2xl font-bold tabular-nums text-[#111518] outline-none transition-[border-color,box-shadow] duration-150 focus:border-[#1B7A5E] focus:ring-2 focus:ring-[#1B7A5E]/20 dark:border-white/[0.10] dark:bg-black/75 dark:text-white dark:focus:border-[#22A07B] dark:focus:ring-[#22A07B]/25"
            max="100"
            min="13"
            onChange={(e) => onChange(Number(e.target.value))}
            placeholder={t("tools.calorie-calculator.age_placeholder")}
            type="number"
            value={value}
          />
          <div className="flex-1 pt-1">
            <Slider
              aria-label={t("tools.calorie-calculator.age")}
              max={100}
              min={13}
              onValueChange={([next]) => {
                if (typeof next === "number") onChange(next);
              }}
              step={1}
              value={[clampedValue]}
            />
            <div className="mt-2 flex justify-between text-xs tabular-nums text-[#5C6670] dark:text-[#8E98A3]">
              <span>13</span>
              <span>100</span>
            </div>
          </div>
          <div className="text-center">
            <span className="text-sm font-medium text-[#5C6670] dark:text-[#8E98A3]">{t("tools.calorie-calculator.years")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}