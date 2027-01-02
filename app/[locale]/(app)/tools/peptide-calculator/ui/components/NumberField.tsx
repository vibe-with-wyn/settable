"use client";

import { useEffect, useState } from "react";

import { MONO, MUTED } from "../../lib/classes";

interface NumberFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  unit: string;
  step: number;
  conversion?: string;
  autoFocus?: boolean;
}

export function NumberField({ label, value, onChange, unit, step, conversion, autoFocus }: NumberFieldProps) {
  const [draft, setDraft] = useState(() => String(value));

  useEffect(() => {
    setDraft((current) => (Number(current) === value ? current : String(value)));
  }, [value]);

  return (
    <div className="col-span-full mt-1 flex min-w-0 items-center gap-2">
      <input
        aria-label={label}
        autoFocus={autoFocus}
        className="h-11 min-w-0 flex-1 rounded-xl border border-black/[0.1] bg-[#F2F4F7]/50 px-3.5 text-base font-medium tabular-nums text-[#111518] outline-none transition-colors focus:border-[#1B7A5E] focus:bg-white focus:ring-2 focus:ring-[#1B7A5E]/20 dark:border-white/[0.1] dark:bg-black/50 dark:text-white dark:focus:border-[#22A07B] dark:focus:bg-[#0B0D0F] dark:focus:ring-[#22A07B]/20"
        inputMode="decimal"
        min={0}
        onChange={(event) => {
          setDraft(event.target.value);

          const parsed = Number(event.target.value);
          if (Number.isFinite(parsed)) onChange(Math.max(0, parsed));
        }}
        step={step}
        type="number"
        value={draft}
      />
      <span className={`flex-none text-xs font-semibold ${MUTED}`}>{unit}</span>
      {conversion && <span className={`flex-none text-[11px] font-medium ${MONO} ${MUTED}`}>{conversion}</span>}
    </div>
  );
}
