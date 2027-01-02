"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { Readout, CalculatorMode } from "../../lib/readout";
import { FADE, SPRING } from "../../lib/motion";
import { ResultLabels } from "../../lib/labels";
import { MUTED } from "../../lib/classes";
import { SyringeGauge } from "./SyringeGauge";
import { StatTiles } from "./StatTiles";
import { ResultHeadline } from "./ResultHeadline";
import { ResultAlerts } from "./ResultAlerts";

import type { Locale } from "locales/types";

interface ResultSheetProps {
  readout: Readout | null;
  mode: CalculatorMode;
  capacity: number;
  labels: ResultLabels;
  locale: Locale;
  open: boolean;
  onToggle: () => void;
  visible: boolean;
  toggleLabel: string;
}

export function ResultSheet({ readout, mode, capacity, labels, locale, open, onToggle, visible, toggleLabel }: ResultSheetProps) {
  const reduced = useReducedMotion();
  const expanded = open && readout !== null;

  return (
    <motion.div
      animate={{ y: visible ? 0 : "120%" }}
      className="fixed inset-x-0 bottom-[72px] z-sticky mx-auto max-w-2xl rounded-t-2xl border border-black/[0.08] bg-white/95 px-4 pb-3.5 pt-2 shadow-[0_-8px_28px_rgba(0,0,0,0.14)] backdrop-blur-md dark:border-white/[0.11] dark:bg-[#121417]/95 dark:shadow-[0_-8px_28px_rgba(0,0,0,0.55)] sm:rounded-2xl lg:hidden"
      initial={false}
      transition={reduced ? FADE : SPRING}
    >
      <button aria-expanded={expanded} className="w-full text-left" onClick={onToggle} type="button">
        <span aria-hidden="true" className="mx-auto mb-2 mt-0.5 block h-1 w-9 rounded-full bg-black/15 dark:bg-white/20" />

        <span className="flex items-start justify-between gap-3">
          {readout === null ? (
            <span className={`text-sm ${MUTED}`}>{labels.invalid}</span>
          ) : (
            <ResultHeadline labels={labels} locale={locale} mode={mode} readout={readout} size="md" />
          )}

          <span className={`flex-none ${MUTED}`}>
            <span className="sr-only">{toggleLabel}</span>
            {expanded ? <ChevronDown aria-hidden="true" size={20} /> : <ChevronUp aria-hidden="true" size={20} />}
          </span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && readout !== null && (
          <motion.div
            animate={{ height: "auto", opacity: 1 }}
            className="overflow-hidden"
            exit={{ height: 0, opacity: 0 }}
            initial={{ height: 0, opacity: 0 }}
            transition={reduced ? FADE : SPRING}
          >
            <div className="pt-3">
              <SyringeGauge capacity={capacity} locale={locale} over={readout.over} units={readout.units} unitsLabel={labels.units} />
              <StatTiles labels={labels} locale={locale} readout={readout} />
              <ResultAlerts labels={labels} readout={readout} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
