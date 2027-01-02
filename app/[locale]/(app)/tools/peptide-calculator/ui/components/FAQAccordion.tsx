import { ChevronDown } from "lucide-react";

import { PeptideFAQ } from "../../seo/page-content";

export function FAQAccordion({ items, lead, title }: { items: PeptideFAQ[]; lead?: string; title: string }) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-display text-xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-2xl">{title}</h2>
        {lead ? <p className="mt-1.5 text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">{lead}</p> : null}
      </div>
      <div className="divide-y divide-black/[0.06] overflow-hidden rounded-2xl border border-black/[0.06] bg-white dark:divide-white/[0.08] dark:border-white/[0.08] dark:bg-[#121417]">
        {items.map((item) => (
          <details className="group p-5" key={item.question}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#111518] dark:text-white sm:text-base [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <ChevronDown className="h-4 w-4 shrink-0 text-[#5C6670] transition-transform duration-200 group-open:rotate-180 dark:text-[#8E98A3]" />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
