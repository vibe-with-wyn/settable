import { MUTED } from "../../lib/classes";
import { Vial } from "./Vial";

export function RecapPills({ items }: { items: string[] }) {
  return (
    <div className="mt-2.5 flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span
          className={`rounded-full border border-black/[0.08] bg-[#F2F4F7]/70 px-2.5 py-1 text-[11px] font-semibold dark:border-white/[0.08] dark:bg-black/50 ${MUTED}`}
          key={item}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export function RecapHint({ sentence, waterMl }: { sentence: string; waterMl: number }) {
  return (
    <div
      className={`flex items-center gap-3 rounded-xl border border-black/[0.06] bg-[#F2F4F7]/70 p-3 text-xs leading-relaxed dark:border-white/[0.06] dark:bg-black/40 ${MUTED}`}
    >
      <Vial className="w-12 flex-none" variant="mixed" waterMl={waterMl} />
      <p>{sentence}</p>
    </div>
  );
}
