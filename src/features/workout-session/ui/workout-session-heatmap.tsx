import React, { useRef, useEffect, useState, useMemo } from "react";
import { useI18n, useCurrentLocale } from "locales/client";
import dayjs from "dayjs";

interface Props {
  values: { [date: string]: number };
  until: string;
}

const HEATMAP_LEVEL_CLASSES = [
  "fill-[#E8ECEF] dark:fill-[#1A1E24]",
  "fill-[#B8E6D5] dark:fill-[#133F32]",
  "fill-[#64C4A4] dark:fill-[#186850]",
  "fill-[#1B7A5E] dark:fill-[#22A07B]",
  "fill-[#135A45] dark:fill-[#34D399]",
];

const LEGEND_SWATCH_CLASSES = [
  "bg-[#E8ECEF] dark:bg-[#1A1E24]",
  "bg-[#B8E6D5] dark:bg-[#133F32]",
  "bg-[#64C4A4] dark:bg-[#186850]",
  "bg-[#1B7A5E] dark:bg-[#22A07B]",
  "bg-[#135A45] dark:bg-[#34D399]",
];

const PANEL_GAP = 3;
const WEEK_LABEL_WIDTH = 22;
const MONTH_LABEL_HEIGHT = 20;
const MIN_COLUMNS = 14;
const MAX_COLUMNS = 52;
const MIN_MONTH_LABEL_GAP = 38;

export const WorkoutSessionHeatmap: React.FC<Props> = ({ values, until }) => {
  const t = useI18n();
  const currentLocale = useCurrentLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<{ columns: number; cellSize: number }>({
    columns: 44,
    cellSize: 13,
  });
  const [hovered, setHovered] = useState<null | {
    i: number;
    j: number;
    date: string;
    workoutCount: number;
    anchorX: number;
    anchorY: number;
  }>(null);

  const formatDate = (date: dayjs.Dayjs) => {
    return new Intl.DateTimeFormat(currentLocale, {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(date.toDate());
  };

  const ISO_DATE_FORMAT = "YYYY-MM-DD";

  const weekNames = [
    t("heatmap.week_days_short.sunday"),
    t("heatmap.week_days_short.monday"),
    t("heatmap.week_days_short.tuesday"),
    t("heatmap.week_days_short.wednesday"),
    t("heatmap.week_days_short.thursday"),
    t("heatmap.week_days_short.friday"),
    t("heatmap.week_days_short.saturday"),
  ];
  const monthNames = [
    t("heatmap.month_names_short.january"),
    t("heatmap.month_names_short.february"),
    t("heatmap.month_names_short.march"),
    t("heatmap.month_names_short.april"),
    t("heatmap.month_names_short.may"),
    t("heatmap.month_names_short.june"),
    t("heatmap.month_names_short.july"),
    t("heatmap.month_names_short.august"),
    t("heatmap.month_names_short.september"),
    t("heatmap.month_names_short.october"),
    t("heatmap.month_names_short.november"),
    t("heatmap.month_names_short.december"),
  ];

  // Fit exact column count and cell size cleanly across the full card width (zero dead gap on right)
  useEffect(() => {
    function updateLayout() {
      if (!containerRef.current) return;
      const width = containerRef.current.offsetWidth;
      if (width <= 0) return;

      const gridWidth = Math.max(160, width - WEEK_LABEL_WIDTH);
      const targetStep = width < 480 ? 15 : 16;
      const cols = Math.max(MIN_COLUMNS, Math.min(MAX_COLUMNS, Math.floor((gridWidth + PANEL_GAP) / targetStep)));
      const exactCell = Math.max(10, (gridWidth - PANEL_GAP * (cols - 1)) / cols);
      setLayout({ columns: cols, cellSize: exactCell });
    }
    updateLayout();
    const observer = new window.ResizeObserver(updateLayout);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const { columns, cellSize } = layout;

  const { contributions, periodWorkouts } = useMemo(() => {
    const d = dayjs(until, ISO_DATE_FORMAT);
    const lastWeekend = d.endOf("week");
    const endDate = d.endOf("day");
    const matrix: ({ value: number; month: number; date: dayjs.Dayjs } | null)[][] = [];
    let total = 0;

    for (let i = 0; i < columns; i++) {
      matrix[i] = [];
      for (let j = 0; j < 7; j++) {
        const date = lastWeekend.subtract((columns - i - 1) * 7 + (6 - j), "day");
        if (date <= endDate) {
          const count = values[date.format(ISO_DATE_FORMAT)] || 0;
          total += count;
          matrix[i][j] = {
            value: count,
            month: date.month(),
            date,
          };
        } else {
          matrix[i][j] = null;
        }
      }
    }
    return { contributions: matrix, periodWorkouts: total };
  }, [values, until, columns]);

  const innerDom: React.ReactElement[] = [];
  const step = cellSize + PANEL_GAP;

  for (let i = 0; i < columns; i++) {
    for (let j = 0; j < 7; j++) {
      const contribution = contributions[i][j];
      if (contribution === null) continue;
      const x = WEEK_LABEL_WIDTH + step * i;
      const y = MONTH_LABEL_HEIGHT + step * j;
      const level = Math.min(contribution.value, HEATMAP_LEVEL_CLASSES.length - 1);
      const dateStr = formatDate(contribution.date);
      const isHovered = hovered?.i === i && hovered?.j === j;

      innerDom.push(
        <rect
          className={HEATMAP_LEVEL_CLASSES[level]}
          height={cellSize}
          key={`panel_${i}_${j}`}
          onMouseEnter={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const clampedX = Math.max(96, Math.min(window.innerWidth - 96, rect.left + rect.width / 2));
            setHovered({
              i,
              j,
              date: dateStr,
              workoutCount: contribution.value,
              anchorX: clampedX,
              anchorY: rect.top,
            });
          }}
          onMouseLeave={() => setHovered(null)}
          rx={Math.min(3.5, cellSize * 0.26)}
          style={{
            cursor: "pointer",
            stroke: isHovered ? "#22A07B" : "transparent",
            strokeWidth: isHovered ? 1.5 : 0,
            transition: "stroke 120ms ease",
          }}
          width={cellSize}
          x={x}
          y={y}
        />,
      );
    }
  }

  // Calm Mon / Wed / Fri weekday labels (standard Apple / GitHub rhythm, zero vertical crowding)
  for (const dayIndex of [1, 3, 5]) {
    const y = MONTH_LABEL_HEIGHT + step * dayIndex + cellSize / 2;
    innerDom.push(
      <text
        className="fill-[#6B7682] dark:fill-[#78828E]"
        dominantBaseline="central"
        fontSize={10}
        fontWeight={500}
        key={`week_label_${dayIndex}`}
        textAnchor="start"
        x={0}
        y={y}
      >
        {weekNames[dayIndex]}
      </text>,
    );
  }

  // Month labels with collision guard so adjacent month transitions never crowd
  let prevMonth = -1;
  let lastLabelX = -Infinity;
  for (let i = 0; i < columns; i++) {
    const c = contributions[i][0] ?? contributions[i].find(Boolean) ?? null;
    if (c === null) continue;
    if (c.month !== prevMonth) {
      const x = WEEK_LABEL_WIDTH + step * i;
      if (x - lastLabelX >= MIN_MONTH_LABEL_GAP) {
        innerDom.push(
          <text
            className="fill-[#5C6670] dark:fill-[#8E98A3]"
            dominantBaseline="central"
            fontSize={11}
            fontWeight={500}
            key={`month_label_${i}`}
            textAnchor="start"
            x={x}
            y={8}
          >
            {monthNames[c.month]}
          </text>,
        );
        lastLabelX = x;
      }
      prevMonth = c.month;
    }
  }

  const svgHeight = Math.ceil(MONTH_LABEL_HEIGHT + step * 7 - PANEL_GAP + 2);
  const svgWidth = Math.ceil(WEEK_LABEL_WIDTH + step * columns - PANEL_GAP);

  const tooltipNode = hovered ? (
    <div
      className="pointer-events-none fixed z-[60] select-none rounded-[10px] border border-black/[0.08] bg-white/95 px-3 py-1.5 text-[12px] font-medium leading-[1.3] tracking-[-0.005em] text-[#111518] shadow-[0_8px_24px_-4px_rgba(15,23,42,0.12),0_2px_6px_-1px_rgba(15,23,42,0.06)] backdrop-blur-xl dark:border-white/[0.11] dark:bg-[#16191D]/95 dark:text-[#F5F7F9] dark:shadow-[0_12px_32px_-4px_rgba(0,0,0,0.65),0_2px_8px_rgba(0,0,0,0.4)]"
      role="tooltip"
      style={{
        left: hovered.anchorX,
        top: hovered.anchorY,
        transform: "translate(-50%, calc(-100% - 10px))",
      }}
    >
      <div className="flex items-center gap-2 whitespace-nowrap">
        <span
          aria-hidden="true"
          className={
            hovered.workoutCount > 0
              ? "h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B7A5E] dark:bg-[#22A07B]"
              : "h-1.5 w-1.5 shrink-0 rounded-full bg-black/25 dark:bg-white/30"
          }
        />
        <span className="font-semibold text-[#111518] dark:text-[#F5F7F9]">{hovered.date}</span>
        <span aria-hidden="true" className="h-3 w-px bg-black/[0.08] dark:bg-white/[0.12]" />
        <span
          className={
            hovered.workoutCount > 0
              ? "font-medium text-[#1B7A5E] dark:text-[#22A07B]"
              : "text-[#5C6670] dark:text-[#8E98A3]"
          }
        >
          {hovered.workoutCount} {t("heatmap.workout", { count: hovered.workoutCount })}
        </span>
      </div>
    </div>
  ) : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-baseline gap-2.5">
          <h2 className="font-display text-base font-bold tracking-tight text-[#111518] dark:text-white">Activity</h2>
          <span className="text-xs font-medium tabular-nums text-[#6B7682] dark:text-[#78828E]">
            {periodWorkouts} {t("heatmap.workout", { count: periodWorkouts })}
          </span>
        </div>

        <div aria-hidden="true" className="flex items-center gap-1.5 text-[11px] text-[#6B7682] dark:text-[#78828E]">
          <span>Less</span>
          <div className="flex items-center gap-1">
            {LEGEND_SWATCH_CLASSES.map((swatchClass, idx) => (
              <span className={`h-2.5 w-2.5 rounded-[3px] ${swatchClass}`} key={idx} />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>

      <div className="relative w-full" ref={containerRef}>
        <svg className="block w-full font-sans" height={svgHeight} viewBox={`0 0 ${svgWidth} ${svgHeight}`}>
          {innerDom}
        </svg>
        {tooltipNode}
      </div>
    </div>
  );
};
