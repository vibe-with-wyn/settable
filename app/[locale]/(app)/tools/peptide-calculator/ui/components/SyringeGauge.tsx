"use client";

import { motion, useReducedMotion } from "framer-motion";

import { INSTANT, SPRING } from "../../lib/motion";
import { formatLocaleNumber } from "../../lib/formatNumber";
import { MONO, MUTED } from "../../lib/classes";

import type { Locale } from "locales/types";

interface SyringeGaugeProps {
  units: number;
  capacity: number;
  unitsLabel: string;
  locale: Locale;
  over: boolean;
}

function graduations(capacity: number) {
  const minorStep = capacity > 50 ? 2 : 1;
  const majorStep = capacity / 5;
  const minors: number[] = [];
  const majors: number[] = [];

  for (let unit = 0; unit <= capacity; unit += minorStep) minors.push(unit);
  for (let unit = 0; unit <= capacity; unit += majorStep) majors.push(unit);

  return { minors, majors };
}

function labelShift(index: number, count: number) {
  if (index === 0) return "translate-x-0";
  if (index === count - 1) return "-translate-x-full";

  return "-translate-x-1/2";
}

function pinShift(percent: number) {
  if (percent > 88) return "-translate-x-full";
  if (percent < 8) return "translate-x-0";

  return "-translate-x-1/2";
}

export function SyringeGauge({ units, capacity, unitsLabel, locale, over }: SyringeGaugeProps) {
  const reduced = useReducedMotion();
  const { minors, majors } = graduations(capacity);
  const percent = Math.min(100, Math.max(0, (units / capacity) * 100));
  const transition = reduced ? INSTANT : SPRING;

  return (
    <div className="relative pb-7">
      <div className="relative h-12 overflow-hidden rounded-xl border border-black/[0.1] bg-[#F2F4F7]/60 dark:border-white/[0.1] dark:bg-black/60">
        <motion.div
          animate={{ width: `${percent}%` }}
          className={`absolute inset-y-0 left-0 border-r-2 ${
            over
              ? "border-rose-500 bg-rose-500/25 dark:border-rose-400 dark:bg-rose-500/30"
              : "border-[#1B7A5E] bg-[#1B7A5E]/20 dark:border-[#22A07B] dark:bg-[#22A07B]/25"
          }`}
          initial={false}
          transition={transition}
        />

        {minors.map((unit) => (
          <span
            className="absolute bottom-0 h-2 w-px bg-black/20 dark:bg-white/20"
            key={`minor-${unit}`}
            style={{ left: `${(unit / capacity) * 100}%` }}
          />
        ))}

        {majors.map((unit, index) => (
          <span key={`major-${unit}`}>
            <span
              className="absolute bottom-0 h-4 w-px bg-black/45 dark:bg-white/45"
              style={{ left: `${(unit / capacity) * 100}%` }}
            />
            <span
              className={`absolute top-1 text-[10px] ${MONO} ${MUTED} ${labelShift(index, majors.length)}`}
              style={{ left: `${(unit / capacity) * 100}%` }}
            >
              {formatLocaleNumber(unit, 0, locale)}
            </span>
          </span>
        ))}
      </div>

      <motion.span animate={{ left: `${percent}%` }} className="absolute bottom-0 block" initial={false} transition={transition}>
        <span
          className={`block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-white ${
            over ? "bg-rose-600 dark:bg-rose-500" : "bg-[#1B7A5E] dark:bg-[#22A07B]"
          } ${pinShift(percent)}`}
        >
          {formatLocaleNumber(units, 2, locale)} {unitsLabel}
        </span>
      </motion.span>
    </div>
  );
}
