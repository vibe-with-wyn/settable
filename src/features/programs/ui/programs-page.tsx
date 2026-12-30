import Link from "next/link";
import { ArrowRight, Dumbbell, Sparkles } from "lucide-react";
import { Locale } from "locales/types";
import { getI18n } from "locales/server";

import { getPublicPrograms } from "../actions/get-public-programs.action";
import { ProgramCard } from "./program-card";

import { SettableLogo } from "@/components/brand/SettableLogo";

interface ProgramsPageProps {
  locale: Locale;
}

export async function ProgramsPage({ locale }: ProgramsPageProps) {
  const programs = await getPublicPrograms();
  const t = await getI18n();

  if (programs.length === 0) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center py-10 sm:py-16">
        <div className="rounded-[28px] border border-black/[0.06] bg-white px-6 py-12 text-center shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:px-10">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1B7A5E]/12 dark:bg-[#22A07B]/18">
            <SettableLogo className="h-9 w-9" size={36} />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-3xl">
            {t("programs.workout_programs")}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3] sm:text-base">
            Multi-week strength and hypertrophy programs are being curated for Settable. Build a tailored workout in seconds or
            import your Strong, Hevy, or FitNotes history right now.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#1B7A5E] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#15634C] dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B] !no-underline"
              href={`/${locale}`}
            >
              <Dumbbell className="h-4 w-4" />
              <span>Build a Workout</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-black/[0.09] bg-[#F2F4F7] px-5 text-sm font-semibold text-[#111518] transition-colors hover:border-[#1B7A5E]/40 dark:border-white/[0.1] dark:bg-black dark:text-white dark:hover:border-[#22A07B]/40 !no-underline"
              href={`/${locale}/nutrition`}
            >
              <Sparkles className="h-4 w-4 text-[#1B7A5E] dark:text-[#22A07B]" />
              <span>Open Nutrition</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 py-6 sm:py-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-4xl">
          {t("programs.workout_programs")}
        </h1>
        <p className="max-w-2xl text-sm text-[#5C6670] dark:text-[#8E98A3] sm:text-base">
          {t("programs.workout_programs_description")}
        </p>
      </header>

      <section>
        <h2 className="sr-only">{t("programs.available_programs")}</h2>
        <div aria-label={t("programs.workout_programs")} className="grid grid-cols-1 gap-5 sm:grid-cols-2" role="list">
          {programs.map((program) => (
            <article key={program.id} role="listitem">
              <ProgramCard locale={locale} program={program} size="medium" />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
