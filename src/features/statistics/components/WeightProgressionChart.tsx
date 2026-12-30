"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useI18n, useCurrentLocale } from "locales/client";

import { useChartTheme } from "../hooks/use-chart-theme";

import { WeightProgressionPoint } from "@/shared/types/statistics.types";
import { cn } from "@/shared/lib/utils";
import { formatDate } from "@/shared/lib/date";

interface WeightProgressionChartProps {
  data: WeightProgressionPoint[];
  width?: number;
  height?: number;
  unit?: "kg" | "lbs";
  className?: string;
}

// Deterministic preview curve so SSR and client hydration always match cleanly.
const EMPTY_CURVE = [
  { formattedDate: "W1", weight: 40 },
  { formattedDate: "W2", weight: 45 },
  { formattedDate: "W3", weight: 45 },
  { formattedDate: "W4", weight: 50 },
  { formattedDate: "W5", weight: 52.5 },
  { formattedDate: "W6", weight: 55 },
  { formattedDate: "W7", weight: 57.5 },
  { formattedDate: "W8", weight: 60 },
];

export function WeightProgressionChart({ data, height = 280, unit = "kg", className }: WeightProgressionChartProps) {
  const t = useI18n();
  const locale = useCurrentLocale();
  const { colors } = useChartTheme();

  const formatChartDate = (dateString: string) => formatDate(dateString, locale, "MMM D");

  const hasData = data.length > 0;
  const chartData = hasData
    ? data.map((point) => ({
        ...point,
        formattedDate: formatChartDate(point.date),
      }))
    : EMPTY_CURVE;

  const latestWeight = hasData ? data[data.length - 1]?.weight : null;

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
          <p className="mt-0.5 text-sm font-bold tabular-nums" style={{ color: colors.accent }}>
            {payload[0].value} {unit}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div
      aria-label={t("statistics.weight_progression_chart")}
      className={cn(
        "relative rounded-[24px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none",
        className,
      )}
      role="img"
    >
      <div className="mb-4 flex items-baseline justify-between gap-2">
        <h3 className="text-base font-bold text-[#111518] dark:text-white">{t("statistics.weight_progression")}</h3>
        {latestWeight !== null && (
          <span className="text-sm font-bold tabular-nums text-[#1B7A5E] dark:text-[#22A07B]">
            {latestWeight} {unit}
          </span>
        )}
      </div>

      <div style={{ opacity: hasData ? 1 : 0.22 }}>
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
              dataKey="weight"
              dot={{ fill: colors.accent, strokeWidth: 0, r: 3.5 }}
              stroke={colors.accent}
              strokeWidth={2.5}
              type="monotone"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {!hasData && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="rounded-2xl bg-white/85 px-5 py-3 text-center backdrop-blur-sm dark:bg-[#121417]/85">
            <p className="text-sm font-semibold text-[#111518] dark:text-white">{t("statistics.no_data_yet")}</p>
            <p className="mt-0.5 text-xs text-[#5C6670] dark:text-[#8E98A3]">{t("statistics.start_tracking")}</p>
          </div>
        </div>
      )}
    </div>
  );
}
