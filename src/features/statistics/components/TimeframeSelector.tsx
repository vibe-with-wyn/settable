"use client";

import { useI18n } from "locales/client";

import { cn } from "@/shared/lib/utils";
import { StatisticsTimeframe } from "@/shared/constants/statistics";

interface TimeframeSelectorProps {
  selected: StatisticsTimeframe;
  onSelect: (timeframe: StatisticsTimeframe) => void;
  className?: string;
}

const TIMEFRAME_OPTIONS: Array<{ value: StatisticsTimeframe; shortLabel: string; labelKey: string }> = [
  { value: "4weeks", shortLabel: "4W", labelKey: "statistics.timeframes.4weeks" },
  { value: "8weeks", shortLabel: "8W", labelKey: "statistics.timeframes.8weeks" },
  { value: "12weeks", shortLabel: "12W", labelKey: "statistics.timeframes.12weeks" },
  { value: "1year", shortLabel: "1Y", labelKey: "statistics.timeframes.1year" },
];

/**
 * Custom Apple HIG / SmartGym segmented control for timeframe selection (zero native <select>).
 */
export function TimeframeSelector({ selected, onSelect, className }: TimeframeSelectorProps) {
  const t = useI18n();

  return (
    <div
      aria-label="Statistics timeframe"
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-black/[0.07] bg-[#F2F4F7] p-1 dark:border-white/[0.08] dark:bg-black",
        className,
      )}
      role="tablist"
    >
      {TIMEFRAME_OPTIONS.map((option) => {
        const isActive = selected === option.value;
        return (
          <button
            aria-selected={isActive}
            className={cn(
              "min-h-[34px] rounded-full px-3 text-xs font-semibold tabular-nums transition-colors duration-150",
              isActive
                ? "bg-white text-[#1B7A5E] shadow-sm dark:bg-[#1E2329] dark:text-[#22A07B]"
                : "text-[#5C6670] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-white",
            )}
            key={option.value}
            onClick={() => onSelect(option.value)}
            role="tab"
            title={t(option.labelKey as keyof typeof t)}
            type="button"
          >
            {option.shortLabel}
          </button>
        );
      })}
    </div>
  );
}
