import { Readout } from "../../lib/readout";
import { ResultLabels } from "../../lib/labels";
import { formatLocaleNumber } from "../../lib/formatNumber";
import { MONO, MUTED } from "../../lib/classes";

import type { Locale } from "locales/types";

interface StatTilesProps {
  readout: Readout;
  labels: ResultLabels;
  locale: Locale;
}

function Tile({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className="rounded-xl border border-black/[0.05] bg-[#F2F4F7]/70 px-3 py-2.5 dark:border-white/[0.06] dark:bg-black/50">
      <div className={`text-[10px] font-medium ${MUTED}`}>{label}</div>
      <div className={`mt-0.5 text-[15px] font-bold text-[#111518] dark:text-white ${MONO}`}>
        {value}
        {unit && <span className={`text-[11px] font-medium ${MUTED}`}> {unit}</span>}
      </div>
    </div>
  );
}

export function StatTiles({ readout, labels, locale }: StatTilesProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      <Tile label={labels.concentration} unit="mg/mL" value={formatLocaleNumber(readout.concentrationMgPerMl, 2, locale)} />
      <Tile label={labels.volumePerDose} unit="mL" value={formatLocaleNumber(readout.volumeMl, 3, locale)} />
      <Tile label={labels.dosesPerVial} value={formatLocaleNumber(readout.dosesPerVial, 0, locale)} />
    </div>
  );
}
