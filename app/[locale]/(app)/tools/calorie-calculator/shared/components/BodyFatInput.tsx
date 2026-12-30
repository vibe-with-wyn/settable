"use client";

import { useI18n } from "locales/client";

import { Slider } from "@/components/ui/slider";

interface BodyFatInputProps {
  value: number;
  onChange: (bodyFat: number) => void;
}

export function BodyFatInput({ value, onChange }: BodyFatInputProps) {
  const t = useI18n();
  const clampedValue = Math.min(50, Math.max(5, Number.isFinite(value) ? value : 15));

  return (
    <div>
      <label className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5C6670] dark:text-[#8E98A3]">
        {t("tools.body_fat_percentage")}
      </label>
      <div className="rounded-2xl border border-black/[0.08] bg-white p-4 transition-colors duration-150 hover:border-[#1B7A5E]/35 dark:border-white/[0.09] dark:bg-[#121417] dark:hover:border-[#22A07B]/40">
        <div className="flex items-center gap-4">
          <input
            className="w-24 rounded-xl border border-black/[0.10] bg-[#F2F4F7]/80 px-3 py-2 text-center text-2xl font-bold tabular-nums text-[#111518] outline-none transition-[border-color,box-shadow] duration-150 focus:border-[#1B7A5E] focus:ring-2 focus:ring-[#1B7A5E]/20 dark:border-white/[0.10] dark:bg-black/75 dark:text-white dark:focus:border-[#22A07B] dark:focus:ring-[#22A07B]/25"
            max="50"
            min="5"
            onChange={(e) => onChange(Number(e.target.value))}
            placeholder="15"
            step="0.5"
            type="number"
            value={value}
          />
          <div className="flex-1 pt-1">
            <Slider
              aria-label={t("tools.body_fat_percentage")}
              max={50}
              min={5}
              onValueChange={([next]) => {
                if (typeof next === "number") onChange(next);
              }}
              step={0.5}
              value={[clampedValue]}
            />
            <div className="mt-2 flex justify-between text-xs tabular-nums text-[#5C6670] dark:text-[#8E98A3]">
              <span>5%</span>
              <span>50%</span>
            </div>
          </div>
          <div className="text-center">
            <span className="text-sm font-medium text-[#5C6670] dark:text-[#8E98A3]">%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
