"use client";

import { useId } from "react";
import { useI18n } from "locales/client";

import { Slider } from "@/components/ui/slider";

interface BodyFatInputProps {
  value: number;
  onChange: (bodyFat: number) => void;
}

export function BodyFatInput({ value, onChange }: BodyFatInputProps) {
  const t = useI18n();
  const inputId = useId();
  const clampedValue = Math.min(50, Math.max(5, Number.isFinite(value) ? value : 15));

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <label className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]" htmlFor={inputId}>
          {t("tools.body_fat_percentage")}
        </label>
        <span className="text-xs tabular-nums text-[#5C6670] dark:text-[#8E98A3]">%</span>
      </div>
      <div className="rounded-2xl border border-black/[0.07] bg-[#F2F4F7]/65 p-3.5 dark:border-white/[0.08] dark:bg-black/60">
        <div className="flex items-center gap-4">
          <input
            className="min-h-[44px] w-20 rounded-xl border border-black/[0.10] bg-white px-3 text-center text-lg font-bold tabular-nums text-[#111518] outline-none transition-[border-color,box-shadow] duration-150 focus-visible:border-[#1B7A5E] focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/25 dark:border-white/[0.10] dark:bg-[#121417] dark:text-white dark:focus-visible:border-[#22A07B] dark:focus-visible:ring-[#22A07B]/25"
            id={inputId}
            inputMode="decimal"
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
            <div className="mt-2 flex justify-between text-[11px] tabular-nums text-[#5C6670] dark:text-[#8E98A3]">
              <span>5%</span>
              <span>50%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
