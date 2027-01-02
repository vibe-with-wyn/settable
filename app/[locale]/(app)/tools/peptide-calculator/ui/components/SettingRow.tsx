import { ReactNode } from "react";

import { MONO, MUTED } from "../../lib/classes";

interface SettingRowProps {
  number: string;
  title: string;
  hint: string;
  vial?: ReactNode;
  children: ReactNode;
}

export function SettingRow({ number, title, hint, vial, children }: SettingRowProps) {
  return (
    <div className="py-4 first:pt-1 last:pb-1">
      <div className="mb-3 flex items-center gap-2.5">
        {vial && <span className="w-[26px] flex-none">{vial}</span>}

        <span
          className={`flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#111518] text-[10px] font-bold leading-none text-white dark:bg-white/[0.12] dark:text-white ${MONO}`}
        >
          {number}
        </span>

        <span className="min-w-0 text-sm font-semibold leading-snug text-[#111518] dark:text-white">
          {title}
          <small className={`block text-[11px] font-normal leading-tight ${MUTED}`}>{hint}</small>
        </span>
      </div>

      <div className="min-w-0">{children}</div>
    </div>
  );
}
