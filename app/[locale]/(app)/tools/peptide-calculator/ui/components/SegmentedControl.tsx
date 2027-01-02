"use client";

import { motion, useReducedMotion } from "framer-motion";

import { SPRING } from "../../lib/motion";
import { MUTED } from "../../lib/classes";

interface SegmentedControlProps<T extends string> {
  id: string;
  legend: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  size?: "sm" | "md";
  block?: boolean;
}

const SIZES = {
  sm: { track: "p-0.5", button: "px-3 py-[5px] text-[11px] font-semibold" },
  md: { track: "p-1", button: "px-3 py-2 text-xs font-semibold" },
};

export function SegmentedControl<T extends string>({ id, legend, value, options, onChange, size = "md", block }: SegmentedControlProps<T>) {
  const reduced = useReducedMotion();
  const style = SIZES[size];

  return (
    <div
      aria-label={legend}
      className={`${block ? "grid grid-cols-2 " : "inline-flex"} gap-1 rounded-xl border border-black/[0.06] bg-[#F2F4F7] dark:border-white/[0.08] dark:bg-black/60 ${style.track}`}
      role="group"
    >
      {options.map((option) => {
        const selected = option.value === value;

        return (
          <button
            aria-pressed={selected}
            className={`relative rounded-lg transition-colors ${style.button} ${
              selected
                ? "text-[#1B7A5E] dark:text-[#22A07B]"
                : `${MUTED} hover:text-[#111518] dark:hover:text-white`
            }`}
            key={option.value}
            onClick={() => onChange(option.value)}
            type="button"
          >
            {selected && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-[#1C2127]"
                layoutId={`segmented-thumb-${id}`}
                transition={reduced ? { duration: 0 } : SPRING}
              />
            )}
            <span className="relative whitespace-nowrap">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
