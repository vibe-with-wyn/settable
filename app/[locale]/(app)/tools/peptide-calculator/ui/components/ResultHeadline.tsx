import { Readout, CalculatorMode } from "../../lib/readout";
import { ResultLabels } from "../../lib/labels";
import { formatDose, formatLocaleNumber } from "../../lib/formatNumber";
import { MONO, MUTED } from "../../lib/classes";
import { AnimatedNumber } from "./AnimatedNumber";

import type { Locale } from "locales/types";

interface ResultHeadlineProps {
  readout: Readout;
  mode: CalculatorMode;
  labels: ResultLabels;
  locale: Locale;
  size: "md" | "lg";
}

export function ResultHeadline({ readout, mode, labels, locale, size }: ResultHeadlineProps) {
  const dose = formatDose(readout.doseMcg, locale);
  const forward = mode === "forward";
  const value = forward ? formatLocaleNumber(readout.units, 2, locale) : dose.value;
  const unit = forward ? labels.units : dose.unit;

  return (
    <div>
      <p className={`text-xs font-medium ${MUTED}`}>{forward ? labels.eyebrowForward : labels.eyebrowReverse}</p>

      <p
        className={`mt-0.5 font-display font-bold leading-[1.1] tracking-tight tabular-nums text-[#111518] dark:text-white ${
          size === "lg" ? "text-4xl" : "text-[26px]"
        }`}
      >
        <AnimatedNumber value={value} />{" "}
        <span className={readout.over ? "text-rose-600 dark:text-rose-400" : "text-[#1B7A5E] dark:text-[#22A07B]"}>{unit}</span>
      </p>

      <p className={`mt-1 text-xs ${MUTED}`}>
        <span className={MONO}>
          {dose.value} {dose.unit}
        </span>{" "}
        = <span className={MONO}>{formatLocaleNumber(readout.volumeMl, 3, locale)} mL</span> ·{" "}
        <span className={MONO}>{formatLocaleNumber(readout.concentrationMgPerMl, 2, locale)} mg/mL</span>
      </p>
    </div>
  );
}
