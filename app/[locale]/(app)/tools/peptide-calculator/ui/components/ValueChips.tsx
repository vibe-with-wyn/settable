"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { PRESS } from "../../lib/motion";
import { formatLocaleNumber } from "../../lib/formatNumber";
import { MUTED } from "../../lib/classes";
import { NumberField } from "./NumberField";

import type { Locale } from "locales/types";

const EPSILON = 1e-9;

interface ValueChipsProps {
  legend: string;
  options: number[];
  value: number;
  onChange: (value: number) => void;
  unit: string;
  step: number;
  otherLabel: string;
  locale: Locale;
  conversion?: string;
  custom?: boolean;
  onCustomChange?: (custom: boolean) => void;
}

export function ValueChips({
  legend,
  options,
  value,
  onChange,
  unit,
  step,
  otherLabel,
  locale,
  conversion,
  custom,
  onCustomChange,
}: ValueChipsProps) {
  const reduced = useReducedMotion();
  const matchesPreset = options.some((option) => Math.abs(option - value) < EPSILON);
  const [ownCustom, setOwnCustom] = useState(!matchesPreset);
  const isCustom = custom ?? ownCustom;

  const setCustom = (next: boolean) => {
    setOwnCustom(next);
    onCustomChange?.(next);
  };

  return (
    <fieldset className="grid grid-cols-3 gap-2">
      <legend className="sr-only">{legend}</legend>

      {options.map((option) => {
        const selected = !isCustom && Math.abs(option - value) < EPSILON;

        return (
          <motion.button
            aria-pressed={selected}
            className={`min-h-11 rounded-xl px-2 py-2.5 text-center text-xs font-semibold tabular-nums transition-colors ${
              selected
                ? "border border-[#1B7A5E] bg-[#1B7A5E]/10 text-[#1B7A5E] dark:border-[#22A07B] dark:bg-[#22A07B]/15 dark:text-[#22A07B]"
                : "border border-black/[0.08] bg-[#F2F4F7]/50 text-[#111518] hover:border-black/[0.18] dark:border-white/[0.09] dark:bg-black/40 dark:text-[#E6ECF1] dark:hover:border-white/[0.2]"
            }`}
            key={option}
            onClick={() => {
              setCustom(false);
              onChange(option);
            }}
            transition={PRESS}
            type="button"
            whileTap={reduced ? undefined : { scale: 0.97 }}
          >
            {formatLocaleNumber(option, 2, locale)} {unit}
          </motion.button>
        );
      })}

      <motion.button
        aria-pressed={isCustom}
        className={`min-h-11 rounded-xl px-2 py-2.5 text-center text-xs font-semibold transition-colors ${
          isCustom
            ? "border border-[#1B7A5E] bg-[#1B7A5E]/10 text-[#1B7A5E] dark:border-[#22A07B] dark:bg-[#22A07B]/15 dark:text-[#22A07B]"
            : `border border-dashed border-black/[0.16] font-medium hover:border-black/[0.28] dark:border-white/[0.16] dark:hover:border-white/[0.28] ${MUTED}`
        }`}
        onClick={() => setCustom(true)}
        transition={PRESS}
        type="button"
        whileTap={reduced ? undefined : { scale: 0.97 }}
      >
        {otherLabel}
      </motion.button>

      {isCustom && (
        <NumberField autoFocus conversion={conversion} label={legend} onChange={onChange} step={step} unit={unit} value={value} />
      )}
    </fieldset>
  );
}
