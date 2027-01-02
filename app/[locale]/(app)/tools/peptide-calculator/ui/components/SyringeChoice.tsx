"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import { SyringeCapacity } from "../../lib/types";
import { SYRINGE_OPTIONS } from "../../lib/presets";
import { PRESS } from "../../lib/motion";
import { formatLocaleNumber } from "../../lib/formatNumber";
import { MUTED } from "../../lib/classes";

import type { Locale } from "locales/types";

interface SyringeChoiceProps {
  legend: string;
  value: SyringeCapacity;
  onChange: (value: SyringeCapacity) => void;
  unitsLabel: string;
  locale: Locale;
}

export function SyringeChoice({ legend, value, onChange, unitsLabel, locale }: SyringeChoiceProps) {
  const reduced = useReducedMotion();

  return (
    <fieldset className="flex min-w-0 snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <legend className="sr-only">{legend}</legend>

      {SYRINGE_OPTIONS.map((option, index) => {
        const selected = option.capacity === value;

        return (
          <motion.button
            aria-pressed={selected}
            className={`w-[152px] flex-none snap-start rounded-xl border p-2.5 text-center transition-colors ${
              selected
                ? "border-[#1B7A5E] bg-[#1B7A5E]/[0.08] dark:border-[#22A07B] dark:bg-[#22A07B]/[0.14]"
                : "border-black/[0.08] bg-[#F2F4F7]/50 hover:border-black/[0.18] dark:border-white/[0.09] dark:bg-black/40 dark:hover:border-white/[0.2]"
            }`}
            key={option.capacity}
            onClick={() => onChange(option.capacity)}
            transition={PRESS}
            type="button"
            whileTap={reduced ? undefined : { scale: 0.97 }}
          >
            <Image alt="" className="h-11 w-full object-contain" height={80} priority={index === 0} src={option.image} width={320} />
            <span className="mt-1.5 block text-[13px] font-bold tabular-nums text-[#111518] dark:text-white">
              {formatLocaleNumber(option.volumeMl, 1, locale)} mL
            </span>
            <span className={`block text-[11px] tabular-nums ${MUTED}`}>
              {option.capacity} {unitsLabel}
            </span>
          </motion.button>
        );
      })}
    </fieldset>
  );
}
