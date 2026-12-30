import Link from "next/link";
import { getI18n } from "locales/server";
import { ScrollToTopButton } from "app/[locale]/(app)/tools/heart-rate-zones/ui/components/ScrollToTopButton";
import { FAQAccordion } from "app/[locale]/(app)/tools/heart-rate-zones/ui/components/FAQAccordion";

import { env } from "@/env";
import { WarningCircleIcon } from "@/components/icons/iconoir";
import { InArticle } from "@/components/ads";

export async function SEOOptimizedContentServer() {
  const t = await getI18n();
  const ageChartData = [
    { age: "20-29", maxHR: "190-200", target50: "95-100", target85: "162-170" },
    { age: "30-39", maxHR: "180-190", target50: "90-95", target85: "153-162" },
    { age: "40-49", maxHR: "170-180", target50: "85-90", target85: "145-153" },
    { age: "50-59", maxHR: "160-170", target50: "80-85", target85: "136-145" },
    { age: "60-69", maxHR: "150-160", target50: "75-80", target85: "128-136" },
    { age: "70+", maxHR: "140-150", target50: "70-75", target85: "119-128" },
  ];

  const faqItems = [
    {
      question: t("tools.heart-rate-zones.seo_faq_q1_question"),
      answer: t("tools.heart-rate-zones.seo_faq_q1_answer"),
    },
    {
      question: t("tools.heart-rate-zones.seo_faq_q2_question"),
      answer: t("tools.heart-rate-zones.seo_faq_q2_answer"),
    },
    {
      question: t("tools.heart-rate-zones.seo_faq_q3_question"),
      answer: t("tools.heart-rate-zones.seo_faq_q3_answer"),
    },
    {
      question: t("tools.heart-rate-zones.seo_faq_q4_question"),
      answer: t("tools.heart-rate-zones.seo_faq_q4_answer"),
    },
    {
      question: t("tools.heart-rate-zones.seo_faq_q5_question"),
      answer: t("tools.heart-rate-zones.seo_faq_q5_answer"),
    },
    {
      question: t("tools.heart-rate-zones.seo_faq_q6_question"),
      answer: t("tools.heart-rate-zones.seo_faq_q6_answer"),
    },
    {
      question: t("tools.heart-rate-zones.seo_faq_q7_question"),
      answer: t("tools.heart-rate-zones.seo_faq_q7_answer"),
    },
    {
      question: t("tools.heart-rate-zones.seo_faq_q8_question"),
      answer: t("tools.heart-rate-zones.seo_faq_q8_answer"),
    },
  ];

  const zoneDetails = [1, 2, 3, 4, 5] as const;

  return (
    <div className="space-y-6">
      {/* Detailed guide */}
      <section className="rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
        <h2 className="text-xl font-bold text-[#111518] dark:text-white">{t("tools.heart-rate-zones.guide.title")}</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#5C6670] dark:text-[#9CA6B0]">
          <p>{t("tools.heart-rate-zones.guide.text1")}</p>
          <p>{t("tools.heart-rate-zones.guide.text2")}</p>
        </div>
      </section>

      {env.NEXT_PUBLIC_IN_ARTICLE_HEART_ZONES_AD_SLOT_1 && <InArticle adSlot={env.NEXT_PUBLIC_IN_ARTICLE_HEART_ZONES_AD_SLOT_1} />}

      {/* Reference table by age */}
      <section className="rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
        <h2 className="text-xl font-bold text-[#111518] dark:text-white">{t("tools.heart-rate-zones.table.title")}</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-black/[0.06] dark:border-white/[0.08]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F2F4F7] text-xs font-semibold text-[#5C6670] dark:bg-black dark:text-[#8E98A3]">
              <tr>
                <th className="px-4 py-3">{t("tools.heart-rate-zones.table.col1")}</th>
                <th className="px-4 py-3">{t("tools.heart-rate-zones.table.col2")}</th>
                <th className="px-4 py-3">{t("tools.heart-rate-zones.table.col3")}</th>
                <th className="px-4 py-3">{t("tools.heart-rate-zones.table.col4")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.07]">
              {ageChartData.map((row) => (
                <tr className="tabular-nums text-[#111518] dark:text-[#F5F7F9]" key={row.age}>
                  <td className="px-4 py-3 font-semibold">{row.age}</td>
                  <td className="px-4 py-3">{row.maxHR}</td>
                  <td className="px-4 py-3">{row.target50}</td>
                  <td className="px-4 py-3">{row.target85}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-[#5C6670] dark:text-[#8E98A3]">{t("tools.heart-rate-zones.table.avertiser")}</p>
      </section>

      {/* Detailed explanation of each zone */}
      <section className="rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
        <h2 className="text-xl font-bold text-[#111518] dark:text-white">{t("tools.heart-rate-zones.details.title")}</h2>

        <div className="mt-5 space-y-4">
          {zoneDetails.map((z) => (
            <div
              className="rounded-2xl border border-black/[0.05] bg-[#F2F4F7]/60 p-5 dark:border-white/[0.07] dark:bg-black/45"
              key={z}
            >
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-[#1B7A5E]/12 px-2.5 py-0.5 text-xs font-bold tabular-nums text-[#1B7A5E] dark:bg-[#22A07B]/18 dark:text-[#22A07B]">
                  Z{z}
                </span>
                <h3 className="text-base font-bold text-[#111518] dark:text-white">
                  {t(`tools.heart-rate-zones.details.zone${z}_title` as keyof typeof t)}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#5C6670] dark:text-[#9CA6B0]">
                {t(`tools.heart-rate-zones.details.zone${z}_content` as keyof typeof t)}
              </p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold text-[#111518] dark:text-[#F5F7F9]">
                    {t("tools.heart-rate-zones.details.benefits")}
                  </h4>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[#5C6670] marker:text-[#1B7A5E] dark:text-[#8E98A3] dark:marker:text-[#22A07B]">
                    <li>{t(`tools.heart-rate-zones.details.zone${z}_details_1` as keyof typeof t)}</li>
                    <li>{t(`tools.heart-rate-zones.details.zone${z}_details_2` as keyof typeof t)}</li>
                    <li>{t(`tools.heart-rate-zones.details.zone${z}_details_3` as keyof typeof t)}</li>
                    <li>{t(`tools.heart-rate-zones.details.zone${z}_details_4` as keyof typeof t)}</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#111518] dark:text-[#F5F7F9]">
                    {t(`tools.heart-rate-zones.details.zone${z}_duration` as keyof typeof t)}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
                    {t(`tools.heart-rate-zones.details.zone${z}_duration_value` as keyof typeof t)}
                    <br />
                    {t(`tools.heart-rate-zones.details.zone${z}_duration_value_2` as keyof typeof t)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {env.NEXT_PUBLIC_IN_ARTICLE_HEART_ZONES_AD_SLOT_2 && <InArticle adSlot={env.NEXT_PUBLIC_IN_ARTICLE_HEART_ZONES_AD_SLOT_2} />}

      {/* Training tips */}
      <section className="rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
        <h2 className="text-xl font-bold text-[#111518] dark:text-white">{t("tools.heart-rate-zones.training_tips.title")}</h2>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {(["tip1", "tip2", "tip3", "tip4", "tip5", "tip6"] as const).map((tip, idx) => (
            <div
              className="rounded-2xl border border-black/[0.05] bg-[#F2F4F7]/60 p-4 dark:border-white/[0.07] dark:bg-black/45"
              key={tip}
            >
              <span className="text-xs font-semibold tabular-nums text-[#1B7A5E] dark:text-[#22A07B]">0{idx + 1}</span>
              <h3 className="mt-1 text-sm font-bold text-[#111518] dark:text-white">
                {t(`tools.heart-rate-zones.training_tips.${tip}.title` as keyof typeof t)}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5C6670] dark:text-[#9CA6B0]">
                {t(`tools.heart-rate-zones.training_tips.${tip}.description` as keyof typeof t)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ with schema */}
      <section
        className="rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none"
        itemScope
        itemType="https://schema.org/FAQPage"
      >
        <h2 className="mb-5 text-xl font-bold text-[#111518] dark:text-white">{t("tools.heart-rate-zones.seo_faq_title")}</h2>

        <script
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer,
                },
              })),
            }),
          }}
          type="application/ld+json"
        />

        <FAQAccordion items={faqItems} />
      </section>

      {/* Related calculators */}
      <section className="rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
        <h2 className="text-xl font-bold text-[#111518] dark:text-white">{t("tools.heart-rate-zones.intern_links_title")}</h2>
        <p className="mt-1 text-sm text-[#5C6670] dark:text-[#8E98A3]">{t("tools.heart-rate-zones.intern_links_subtitle")}</p>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Link
            className="block rounded-2xl border border-black/[0.06] bg-[#F2F4F7]/70 p-4 transition-colors hover:border-[#1B7A5E]/40 dark:border-white/[0.08] dark:bg-black/50 dark:hover:border-[#22A07B]/45 !no-underline"
            href="/tools/bmi-calculator"
          >
            <h3 className="text-sm font-bold text-[#111518] dark:text-white">{t("tools.heart-rate-zones.intern_links_bmi_title")}</h3>
            <p className="mt-1 text-xs text-[#5C6670] dark:text-[#8E98A3]">{t("tools.heart-rate-zones.intern_links_bmi_description")}</p>
          </Link>
          <Link
            className="block rounded-2xl border border-black/[0.06] bg-[#F2F4F7]/70 p-4 transition-colors hover:border-[#1B7A5E]/40 dark:border-white/[0.08] dark:bg-black/50 dark:hover:border-[#22A07B]/45 !no-underline"
            href="/tools/calorie-calculator"
          >
            <h3 className="text-sm font-bold text-[#111518] dark:text-white">
              {t("tools.heart-rate-zones.intern_links_calorie_title")}
            </h3>
            <p className="mt-1 text-xs text-[#5C6670] dark:text-[#8E98A3]">
              {t("tools.heart-rate-zones.intern_links_calorie_description")}
            </p>
          </Link>
        </div>

        <div className="mt-5">
          <ScrollToTopButton text={t("tools.heart-rate-zones.intern_links_button")} />
        </div>
      </section>

      {/* Medical note */}
      <section className="flex items-start gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-5 dark:border-amber-400/20 dark:bg-amber-400/10">
        <WarningCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
        <div>
          <h3 className="text-sm font-bold text-[#111518] dark:text-white">{t("tools.heart-rate-zones.medical_warning_title")}</h3>
          <p className="mt-1 text-xs leading-relaxed text-[#5C6670] dark:text-[#9CA6B0]">
            {t("tools.heart-rate-zones.medical_warning_content")}
          </p>
        </div>
      </section>
    </div>
  );
}
