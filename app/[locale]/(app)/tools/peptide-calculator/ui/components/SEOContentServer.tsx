import { PeptidePageContent, PeptideTable } from "../../seo/page-content";
import { FAQAccordion } from "./FAQAccordion";

function ContentTable({ table }: { table: PeptideTable }) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">{table.caption}</p>
      <div
        aria-label={table.caption}
        className="overflow-x-auto rounded-2xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#121417]"
        role="region"
        tabIndex={0}
      >
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-black/[0.06] bg-[#F2F4F7]/70 text-xs font-semibold text-[#5C6670] dark:border-white/[0.08] dark:bg-black/40 dark:text-[#8E98A3]">
              {table.headers.map((header) => (
                <th className="px-4 py-3 font-semibold" key={header} scope="col">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
            {table.rows.map((row) => (
              <tr key={row.join("|")}>
                {row.map((cell, index) => (
                  <td
                    className={`px-4 py-3 tabular-nums ${
                      index === 0 ? "font-medium text-[#111518] dark:text-white" : "text-[#5C6670] dark:text-[#8E98A3]"
                    }`}
                    key={`${cell}-${index}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Section({ section }: { section: PeptidePageContent["sections"][number] }) {
  return (
    <section className="space-y-2.5">
      <h2 className="font-display text-xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-2xl">{section.heading}</h2>
      <p className="text-sm font-medium leading-relaxed text-[#111518] dark:text-[#E6ECF1] sm:text-base">{section.lead}</p>
      {section.body.map((paragraph) => (
        <p className="text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3] sm:text-base" key={paragraph}>
          {paragraph}
        </p>
      ))}
    </section>
  );
}

export function SEOContentServer({ content }: { content: PeptidePageContent }) {
  return (
    <article className="space-y-8">
      {content.sections.map((section) => {
        if (section.id === "faq") {
          return <FAQAccordion items={content.faq} key={section.id} lead={section.lead} title={section.heading} />;
        }

        return (
          <div className="scroll-mt-20 space-y-5" id={section.id} key={section.id}>
            <Section section={section} />
            {section.id === "chart" && <ContentTable table={content.reconstitutionTable} />}
            {section.id === "conversion" && <ContentTable table={content.conversionTable} />}
          </div>
        );
      })}

      <p className="rounded-2xl border border-black/[0.06] bg-[#F2F4F7]/70 p-5 text-xs leading-relaxed text-[#5C6670] dark:border-white/[0.08] dark:bg-[#121417] dark:text-[#8E98A3]">
        {content.disclaimer}
      </p>
    </article>
  );
}
