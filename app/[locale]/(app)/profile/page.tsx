"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, Dumbbell, Flame, Upload } from "lucide-react";
import { useCurrentLocale, useI18n } from "locales/client";

import { WorkoutSessionList } from "@/features/workout-session/ui/workout-session-list";
import { WorkoutSessionHeatmap } from "@/features/workout-session/ui/workout-session-heatmap";
import { useWorkoutSessions } from "@/features/workout-session/model/use-workout-sessions";
import { WorkoutImportModal } from "@/features/workout-import/ui/WorkoutImportModal";
import { useCurrentSession } from "@/entities/user/model/useCurrentSession";
import { ProfilePageSkeleton } from "@/components/ui/page-skeletons";
import { LocalAlert } from "@/components/ui/local-alert";

export default function ProfilePage() {
  const locale = useCurrentLocale();
  const t = useI18n();
  const { data: sessions = [], isLoading } = useWorkoutSessions();
  const session = useCurrentSession();
  const [importOpen, setImportOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || isLoading) {
    return <ProfilePageSkeleton />;
  }

  const values: Record<string, number> = {};
  sessions.forEach((s) => {
    const date = s.startedAt.slice(0, 10);
    values[date] = (values[date] || 0) + 1;
  });

  const activeDays = Object.keys(values).length;
  const now = Date.now();
  const workoutsLast30d = sessions.filter((s) => now - new Date(s.startedAt).getTime() <= 30 * 86400 * 1000).length;

  const todayIso = new Date().toISOString().slice(0, 10);
  const until =
    sessions.length > 0
      ? sessions.reduce((max, s) => (s.startedAt.slice(0, 10) > max ? s.startedAt.slice(0, 10) : max), todayIso)
      : todayIso;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 py-6 sm:py-10">
      {/* Header + Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-3xl">
            {session?.user?.name ? `Welcome back, ${session.user.name}` : "Your Training Log"}
          </h1>
          <p className="mt-1 text-xs text-[#5C6670] dark:text-[#8E98A3]">
            Consistency heatmap, workout history, and 1-click Strong / Hevy / FitNotes import.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-4 text-xs font-semibold text-[#111518] transition-colors hover:border-[#1B7A5E]/40 dark:border-white/[0.09] dark:bg-[#121417] dark:text-white dark:hover:border-[#22A07B]/45"
            onClick={() => setImportOpen(true)}
            type="button"
          >
            <Upload className="h-3.5 w-3.5 text-[#1B7A5E] dark:text-[#22A07B]" />
            Import CSV
          </button>
          <Link
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#1B7A5E] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#15634C] dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B] !no-underline"
            href={`/${locale}`}
          >
            <Dumbbell className="h-3.5 w-3.5" />
            {t("profile.new_workout")}
          </Link>
        </div>
      </div>

      {!session && <LocalAlert />}

      {/* SmartGym-style KPI Strip */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-[22px] border border-black/[0.06] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:p-5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">
            <Dumbbell className="h-3.5 w-3.5 text-[#1B7A5E] dark:text-[#22A07B]" />
            <span>Workouts</span>
          </div>
          <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#111518] dark:text-white sm:text-4xl">
            {sessions.length}
          </p>
        </div>

        <div className="rounded-[22px] border border-black/[0.06] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:p-5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">
            <Flame className="h-3.5 w-3.5 text-[#1B7A5E] dark:text-[#22A07B]" />
            <span>Last 30d</span>
          </div>
          <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#1B7A5E] dark:text-[#22A07B] sm:text-4xl">
            {workoutsLast30d}
          </p>
        </div>

        <div className="rounded-[22px] border border-black/[0.06] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:p-5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">
            <Calendar className="h-3.5 w-3.5 text-[#1B7A5E] dark:text-[#22A07B]" />
            <span>Active Days</span>
          </div>
          <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#111518] dark:text-white sm:text-4xl">
            {activeDays}
          </p>
        </div>
      </div>

      {/* Grouped Activity Heatmap Card */}
      <div className="rounded-[24px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:p-6">
        <WorkoutSessionHeatmap until={until} values={values} />
      </div>

      {/* History List */}
      <div className="rounded-[24px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:p-6">
        <WorkoutSessionList />
      </div>

      <WorkoutImportModal onClose={() => setImportOpen(false)} open={importOpen} />
    </div>
  );
}
