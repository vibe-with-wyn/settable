"use client";

import { ChevronDown } from "lucide-react";
import { useI18n } from "locales/client";

export function FAQSection() {
  const t = useI18n();

  const faqs = [
    {
      question: t("tools.calorie-calculator.faq.q1"),
      answer: t("tools.calorie-calculator.faq.a1"),
    },
    {
      question: t("tools.calorie-calculator.faq.q2"),
      answer: t("tools.calorie-calculator.faq.a2"),
    },
    {
      question: t("tools.calorie-calculator.faq.q3"),
      answer: t("tools.calorie-calculator.faq.a3"),
    },
    {
      question: t("tools.calorie-calculator.faq.q4"),
      answer: t("tools.calorie-calculator.faq.a4"),
    },
  ];

  return (
    <section
      aria-labelledby="calorie-faq-heading"
      className="mt-8 rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none"
    >
      <h2 className="mb-4 text-lg font-bold text-[#111518] dark:text-white" id="calorie-faq-heading">
        {t("tools.calorie-calculator.faq.title")}
      </h2>

      <div className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
        {faqs.map((faq, index) => (
          <details className="group py-3.5 first:pt-1 last:pb-1" key={index}>
            <summary className="flex cursor-pointer list-none items-center gap-2.5 text-sm font-semibold text-[#111518] transition-colors hover:text-[#1B7A5E] dark:text-white dark:hover:text-[#22A07B] [&::-webkit-details-marker]:hidden">
              <ChevronDown className="h-4 w-4 shrink-0 text-[#8E98A3] transition-transform duration-150 group-open:rotate-180" />
              <span>{faq.question}</span>
            </summary>
            <p className="mt-2.5 pl-6 text-sm leading-relaxed text-[#5C6670] dark:text-[#9CA6B0]">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
