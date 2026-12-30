"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useI18n } from "locales/client";

import { useChartTheme } from "../hooks/use-chart-theme";

import { VolumePoint } from "@/shared/types/statistics.types";
import { cn } from "@/shared/lib/utils";

interface VolumeChartProps {
  data: VolumePoint[];
  width?: number;
  height?: number;
  className?: string;
}

const EMPTY_VOLUME_BARS = [
  { formattedWeek: "W1", totalVolume: 2200, setCount: 16, formattedVolume: "2.2K" },
  { formattedWeek: "W2", totalVolume: 2800, setCount: 20, formattedVolume: "2.8K" },
  { formattedWeek: "W3", totalVolume: 2500, setCount: 18, formattedVolume: "2.5K" },
  { formattedWeek: "W4", totalVolume: 3400, setCount: 24, formattedVolume: "3.4K" },
  { formattedWeek: "W5", totalVolume: 3100, setCount: 22, formattedVolume: "3.1K" },
  { formattedWeek: "W6", totalVolume: 3900, setCount: 27, formattedVolume: "3.9K" },
  { formattedWeek: "W7", totalVolume: 4200, setCount: 29, formattedVolume: "4.2K" },
  { formattedWeek: "W8", totalVolume: 4600, setCount: 31, formattedVolume: "4.6K" },
];

export function VolumeChart({ data, height = 280, className }: VolumeChartProps) {
  const t = useI18n();
  const { colors } = useChartTheme();

  const formatWeek = (week: string) => {
    const parts = week.split("-W");
    return parts.length > 1 ? `W${parts[1]}` : week;
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1000000) return `${(volume / 1000000).toFixed(1)}M`;
    if (volume >= 1000) return `${(volume / 1000).toFixed(1)}K`;
    return volume.toString();
  };

  const hasData = data.length > 0;
  const chartData = hasData
    ? data.map((point) => ({
        ...point,
        formattedWeek: formatWeek(point.week),
        formattedVolume: formatVolume(point.totalVolume),
      }))
    : EMPTY_VOLUME_BARS;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length && hasData) {
      const point = payload[0].payload;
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
            {point.formattedVolume}
          </p>
          <p className="opacity-70">{point.setCount} sets</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div
      aria-label={t("statistics.volume_chart")}
      className={cn(
        "relative rounded-[24px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none",
        className,
      )}
      role="img"
    >
      <div className="mb-4 flex items-baseline justify-between gap-2">
        <h3 className="text-base font-bold text-[#111518] dark:text-white">{t("statistics.weekly_volume")}</h3>
        <span className="text-xs text-[#5C6670] dark:text-[#8E98A3]">{t("statistics.volume_calculation")}</span>
      </div>

      <div style={{ opacity: hasData ? 1 : 0.22 }}>
        <ResponsiveContainer height={height} width="100%">
          <BarChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 4 }}>
            <CartesianGrid stroke={colors.grid} strokeDasharray="3 3" vertical={false} />
            <XAxis
              axisLine={false}
              dataKey="formattedWeek"
              tick={{ fontSize: 11, fill: colors.textMuted }}
              tickLine={false}
            />
            <YAxis
              axisLine={false}
              tick={{ fontSize: 11, fill: colors.textMuted }}
              tickFormatter={formatVolume}
              tickLine={false}
              width={40}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="totalVolume" fill={colors.accent} radius={[8, 8, 2, 2]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {!hasData && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="rounded-2xl bg-white/85 px-5 py-3 text-center backdrop-blur-sm dark:bg-[#121417]/85">
            <p className="text-sm font-semibold text-[#111518] dark:text-white">{t("statistics.no_volume_data")}</p>
            <p className="mt-0.5 text-xs text-[#5C6670] dark:text-[#8E98A3]">{t("statistics.complete_workouts")}</p>
          </div>
        </div>
      )}
    </div>
  );
}
