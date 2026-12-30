import { Metadata } from "next";
import { getI18n } from "locales/server";

import { ExercisesBrowser } from "@/features/statistics/components/ExercisesBrowser";

export const metadata: Metadata = {
  title: "Statistics",
  description: "Track your weight progression, estimated 1RM, and weekly training volume in Settable.",
};

export default async function StatisticsPage() {
  const t = await getI18n();

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 py-6 sm:py-10">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-3xl">
          {t("statistics.title")}
        </h1>
        <p className="text-sm text-[#5C6670] dark:text-[#8E98A3]">{t("statistics.page_subtitle")}</p>
      </header>

      <ExercisesBrowser />
    </div>
  );
}
