import { getI18n } from "locales/server";
import { ScrollToTopButton } from "app/[locale]/(app)/tools/heart-rate-zones/ui/components/ScrollToTopButton";

export async function EducationalContentServer() {
  const t = await getI18n();

  const zones = [
    {
      code: "Z1",
      name: t("tools.heart-rate-zones.zones.warm_up.name"),
      intensity: "50-60%",
      badge: "bg-[#0284C7]/12 text-[#0284C7] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]",
      benefits: t("tools.heart-rate-zones.zones.warm_up.benefits"),
      example: t("tools.heart-rate-zones.zones.warm_up.example"),
    },
    {
      code: "Z2",
      name: t("tools.heart-rate-zones.zones.fat_burn.name"),
      intensity: "60-70%",
      badge: "bg-[#1B7A5E]/12 text-[#1B7A5E] dark:bg-[#22A07B]/18 dark:text-[#22A07B]",
      benefits: t("tools.heart-rate-zones.zones.fat_burn.benefits"),
      example: t("tools.heart-rate-zones.zones.fat_burn.example"),
    },
    {
      code: "Z3",
      name: t("tools.heart-rate-zones.zones.aerobic.name"),
      intensity: "70-80%",
      badge: "bg-[#D97706]/12 text-[#D97706] dark:bg-[#FBBF24]/15 dark:text-[#FBBF24]",
      benefits: t("tools.heart-rate-zones.zones.aerobic.benefits"),
      example: t("tools.heart-rate-zones.zones.aerobic.example"),
    },
    {
      code: "Z4",
      name: t("tools.heart-rate-zones.zones.anaerobic.name"),
      intensity: "80-90%",
      badge: "bg-[#EA580C]/12 text-[#EA580C] dark:bg-[#FB923C]/15 dark:text-[#FB923C]",
      benefits: t("tools.heart-rate-zones.zones.anaerobic.benefits"),
      example: t("tools.heart-rate-zones.zones.anaerobic.example"),
    },
    {
      code: "Z5",
      name: t("tools.heart-rate-zones.zones.vo2_max.name"),
      intensity: "90-100%",
      badge: "bg-[#DC2626]/12 text-[#DC2626] dark:bg-[#F87171]/15 dark:text-[#F87171]",
      benefits: t("tools.heart-rate-zones.zones.vo2_max.benefits"),
      example: t("tools.heart-rate-zones.zones.vo2_max.example"),
    },
  ];

  const tips = [
    {
      title: t("tools.heart-rate-zones.training_tips_2.title"),
      description: t("tools.heart-rate-zones.training_tips_2.description1"),
    },
    {
      title: t("tools.heart-rate-zones.training_tips_2.title2"),
      description: t("tools.heart-rate-zones.training_tips_2.description2"),
    },
    {
      title: t("tools.heart-rate-zones.training_tips_2.title3"),
      description: t("tools.heart-rate-zones.training_tips_2.description3"),
    },
    {
      title: t("tools.heart-rate-zones.training_tips_2.title4"),
      description: t("tools.heart-rate-zones.training_tips_2.description4"),
    },
  ];

  const quickFacts = [
    t("tools.heart-rate-zones.quick_facts.fact1"),
    t("tools.heart-rate-zones.quick_facts.fact2"),
    t("tools.heart-rate-zones.quick_facts.fact3"),
    t("tools.heart-rate-zones.quick_facts.fact4"),
  ];

  const weekDays = [
    {
      day: t("commons.monday"),
      zone: "Z1",
      title: t("tools.heart-rate-zones.weekly_plan.monday.title"),
      description: t("tools.heart-rate-zones.weekly_plan.monday.description"),
    },
    {
      day: t("commons.tuesday"),
      zone: "Z2",
      title: t("tools.heart-rate-zones.weekly_plan.tuesday.title"),
      description: t("tools.heart-rate-zones.weekly_plan.tuesday.description"),
    },
    {
      day: t("commons.wednesday"),
      zone: "Rest",
      title: t("tools.heart-rate-zones.weekly_plan.wednesday.title"),
      description: t("tools.heart-rate-zones.weekly_plan.wednesday.description"),
    },
    {
      day: t("commons.thursday"),
      zone: "Z3",
      title: t("tools.heart-rate-zones.weekly_plan.thursday.title"),
      description: t("tools.heart-rate-zones.weekly_plan.thursday.description"),
    },
    {
      day: t("commons.friday"),
      zone: "Z1",
      title: t("tools.heart-rate-zones.weekly_plan.friday.title"),
      description: t("tools.heart-rate-zones.weekly_plan.friday.description"),
    },
    {
      day: t("commons.saturday"),
      zone: "Z4",
      title: t("tools.heart-rate-zones.weekly_plan.saturday.title"),
      description: t("tools.heart-rate-zones.weekly_plan.saturday.description"),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Zone Guide */}
      <section className="rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
        <h2 className="text-xl font-bold text-[#111518] dark:text-white">{t("tools.heart-rate-zones.educational.title")}</h2>
        <p className="mt-1 text-sm text-[#5C6670] dark:text-[#8E98A3]">{t("tools.heart-rate-zones.educational.description")}</p>

        <div className="mt-5 space-y-3">
          {zones.map((zone) => (
            <div
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/[0.05] bg-[#F2F4F7]/60 p-4 dark:border-white/[0.07] dark:bg-black/45"
              key={zone.code}
            >
              <div className="flex items-center gap-3.5">
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl text-xs font-bold tabular-nums ${zone.badge}`}>
                  {zone.code}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#111518] dark:text-white">{zone.name}</h3>
                  <p className="text-xs font-semibold tabular-nums text-[#5C6670] dark:text-[#8E98A3]">{zone.intensity} max HR</p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-sm font-medium text-[#111518] dark:text-[#F5F7F9]">{zone.benefits}</p>
                <p className="mt-0.5 text-xs text-[#5C6670] dark:text-[#8E98A3]">{zone.example}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tips Grid */}
      <section className="rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
        <h2 className="text-xl font-bold text-[#111518] dark:text-white">{t("tools.heart-rate-zones.training_tips_2.title")}</h2>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {tips.map((tip) => (
            <div
              className="rounded-2xl border border-black/[0.05] bg-[#F2F4F7]/60 p-4 dark:border-white/[0.07] dark:bg-black/45"
              key={tip.title}
            >
              <h3 className="text-sm font-bold text-[#111518] dark:text-white">{tip.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5C6670] dark:text-[#9CA6B0]">{tip.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Facts */}
      <section className="rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
        <h2 className="text-xl font-bold text-[#111518] dark:text-white">{t("tools.heart-rate-zones.quick_facts.title")}</h2>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[#5C6670] marker:text-[#1B7A5E] dark:text-[#9CA6B0] dark:marker:text-[#22A07B]">
          {quickFacts.map((fact, index) => (
            <li key={index}>{fact}</li>
          ))}
        </ul>
      </section>

      {/* Weekly Plan */}
      <section className="rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
        <h2 className="text-xl font-bold text-[#111518] dark:text-white">{t("tools.heart-rate-zones.weekly_plan.title")}</h2>
        <p className="mt-1 text-sm text-[#5C6670] dark:text-[#8E98A3]">{t("tools.heart-rate-zones.weekly_plan.description")}</p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {weekDays.map((item) => (
            <div
              className="rounded-2xl border border-black/[0.05] bg-[#F2F4F7]/60 p-4 dark:border-white/[0.07] dark:bg-black/45"
              key={item.day}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#111518] dark:text-white">{item.day}</span>
                <span className="rounded-full bg-[#1B7A5E]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#1B7A5E] dark:bg-[#22A07B]/18 dark:text-[#22A07B]">
                  {item.zone}
                </span>
              </div>
              <p className="mt-2 text-sm font-medium text-[#111518] dark:text-[#F5F7F9]">{item.title}</p>
              <p className="mt-0.5 text-xs text-[#5C6670] dark:text-[#8E98A3]">{item.description}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-[#5C6670] dark:text-[#8E98A3]">{t("tools.heart-rate-zones.weekly_plan.tips")}</p>
      </section>

      <div className="text-center">
        <ScrollToTopButton text={t("tools.heart-rate-zones.weekly_plan.cta")} />
      </div>
    </div>
  );
}
