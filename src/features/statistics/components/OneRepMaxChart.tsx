"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Info } from "lucide-react";
import { useI18n, useCurrentLocale } from "locales/client";

import { useChartTheme } from "../hooks/use-chart-theme";

import { OneRepMaxPoint } from "@/shared/types/statistics.types";
import { cn } from "@/shared/lib/utils";
import { formatDate } from "@/shared/lib/date";

interface OneRepMaxChartProps {
  data: OneRepMaxPoint[];
  formula: string;
  formulaDescription: string;
  width?: number;
  height?: number;
  unit?: "kg" | "lbs";
  className?: string;
}

const EMPTY_1RM_CURVE = [
  { formattedDate: "W1", estimatedOneRepMax: 52 },
  { formattedDate: "W2", estimatedOneRepMax: 56 },
  { formattedDate: "W3", estimatedOneRepMax: 58 },
  { formattedDate: "W4", estimatedOneRepMax: 61 },
  { formattedDate: "W5", estimatedOneRepMax: 64 },
  { formattedDate: "W6", estimatedOneRepMax: 66 },
  { formattedDate: "W7", estimatedOneRepMax: 69 },
  { formattedDate: "W8", estimatedOneRepMax: 72 },
];

export function OneRepMaxChart({
  data,
  formula,
  formulaDescription: _formulaDescription,
  height = 280,
  unit = "kg",
  className,
}: OneRepMaxChartProps) {
  const t = useI18n();
  const locale = useCurrentLocale();
  const { colors } = useChartTheme();

  const formatChartDate = (dateString: string) => formatDate(dateString, locale, "MMM D");

  const hasData = data.length > 0;
  const chartData = data.map((point) => ({
    ...point,
    formattedDate: formatChartDate(point.date),
  }));

  const latest1RM = hasData ? data[data.length - 1]?.estimatedOneRepMax : null;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length && hasData) {
      return (
        <div
          className="rounded-xl border px-3 py-2 text-xs shadow-lg"
          style={{
            backgroundColor: colors.tooltipBackground,
            borderColor: colors.tooltipBorder,
            color: colors.text,
          }}
        >
          <p className="font-medium opacity-70">{label}</p>
          <p className="mt-0.5 text-sm font-bold tabular-nums text-[#1B7A5E] dark:text-[#22A07B]">
            1RM: {Number(payload[0].value).toFixed(1)} {unit}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div
      aria-label={t("statistics.one_rep_max_chart")}
      className={cn(
        "relative rounded-[24px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none",
        className,
      )}
      role="img"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-[#111518] dark:text-white">{t("statistics.estimated_1rm")}</h3>
          <span
            className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#5C6670] dark:text-[#8E98A3]"
            title={`${formula} Formula: 1RM = Weight × (1 + (Reps ÷ 30))`}
          >
            <Info className="h-3.5 w-3.5" />
          </span>
        </div>
        {latest1RM !== null && (
          <span className="text-sm font-bold tabular-nums text-[#1B7A5E] dark:text-[#22A07B]">
            {latest1RM.toFixed(1)} {unit}
          </span>
        )}
      </div>

      {hasData ? (
        <ResponsiveContainer height={height} width="100%">
          <LineChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 4 }}>
            <CartesianGrid stroke={colors.grid} strokeDasharray="3 3" vertical={false} />
            <XAxis
              axisLine={false}
              dataKey="formattedDate"
              tick={{ fontSize: 11, fill: colors.textMuted }}
              tickLine={false}
            />
            <YAxis axisLine={false} tick={{ fontSize: 11, fill: colors.textMuted }} tickLine={false} width={38} />
            <Tooltip content={<CustomTooltip />} />
            <Line
              activeDot={{ r: 6, fill: colors.accent }}
              dataKey="estimatedOneRepMax"
              dot={{ fill: colors.accent, strokeWidth: 0, r: 3.5 }}
              stroke={colors.accent}
              strokeWidth={2.5}
              type="monotone"
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div
          className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-black/[0.08] bg-[#F2F4F7]/50 px-6 text-center dark:border-white/[0.08] dark:bg-black/40"
          style={{ height }}
        >
          <p className="text-sm font-semibold text-[#111518] dark:text-white">{t("statistics.no_1rm_data")}</p>
          <p className="mt-1 text-xs text-[#5C6670] dark:text-[#8E98A3]">{t("statistics.complete_sets_with_weight")}</p>
        </div>
      )}
    </div>
  );
}
