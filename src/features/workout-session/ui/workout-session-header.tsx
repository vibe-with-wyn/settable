"use client";

import { useState, useEffect } from "react";
import { X, Target, Weight } from "lucide-react";
import { useCurrentLocale, useI18n } from "locales/client";

import { QuitWorkoutDialog } from "../../workout-builder/ui/quit-workout-dialog";

import { type WeightUnit } from "@/shared/lib/weight-conversion";
import { cn } from "@/shared/lib/utils";
import { useWorkoutSession } from "@/features/workout-session/model/use-workout-session";

interface WorkoutSessionHeaderProps {
  onQuitWorkout: VoidFunction;
}

export function WorkoutSessionHeader({ onQuitWorkout }: WorkoutSessionHeaderProps) {
  const t = useI18n();
  const [showQuitDialog, setShowQuitDialog] = useState(false);
  const [volumeUnit, setVolumeUnit] = useState<WeightUnit>("kg");
  const locale = useCurrentLocale();
  const { getExercisesCompleted, getTotalExercises, session, getTotalVolumeInUnit } = useWorkoutSession();
  const exercisesCompleted = getExercisesCompleted();
  const totalExercises = getTotalExercises();
  const totalVolume = getTotalVolumeInUnit(volumeUnit);
  const progressPct = totalExercises > 0 ? Math.round((exercisesCompleted / totalExercises) * 100) : 0;

  const formatTimeWithAnimatedColons = (date: Date) => {
    const timeString = date.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
    const parts = timeString.split(":");

    if (parts.length === 2) {
      return (
        <>
          {parts[0]}
          <span className="animate-colon-blink">:</span>
          {parts[1]}
        </>
      );
    }
    return timeString;
  };

  useEffect(() => {
    const savedUnit = localStorage.getItem("volumeUnit") as WeightUnit;
    if (savedUnit === "kg" || savedUnit === "lbs") {
      setVolumeUnit(savedUnit);
    }
  }, []);

  const handleVolumeUnitChange = (unit: WeightUnit) => {
    setVolumeUnit(unit);
    localStorage.setItem("volumeUnit", unit);
  };

  const handleQuitWithoutSave = () => {
    onQuitWorkout();
    setShowQuitDialog(false);
  };

  return (
    <>
      <div className="mx-auto mb-6 mt-4 w-full max-w-3xl">
        <div className="rounded-[24px] border border-black/[0.06] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:p-5">
          {/* Top bar: live start badge + Quit pill */}
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#1B7A5E]/12 px-3 py-1 text-xs font-semibold tabular-nums text-[#1B7A5E] dark:bg-[#22A07B]/18 dark:text-[#22A07B]">
              <span className="h-2 w-2 rounded-full bg-[#1B7A5E] dark:bg-[#22A07B]" />
              {t("workout_builder.session.started_at")} {formatTimeWithAnimatedColons(new Date(session?.startedAt || ""))}
            </div>

            <button
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-red-500/25 bg-red-500/10 px-3.5 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-500/15 dark:text-red-400"
              onClick={() => setShowQuitDialog(true)}
              type="button"
            >
              <X className="h-3.5 w-3.5" />
              {t("workout_builder.session.quit_workout")}
            </button>
          </div>

          {/* SmartGym-style KPI cards */}
          <div className="grid grid-cols-2 gap-3">
            {/* Progress KPI */}
            <div className="rounded-2xl bg-[#F2F4F7] p-3.5 dark:bg-black">
              <div className="mb-2 flex items-center gap-2">
                <Target className="h-3.5 w-3.5 text-[#1B7A5E] dark:text-[#22A07B]" />
                <span className="truncate text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">
                  {t("workout_builder.session.exercise_progress")}
                </span>
              </div>
              <div className="flex items-baseline justify-between tabular-nums">
                <span className="font-display text-3xl font-bold text-[#111518] dark:text-white">
                  {exercisesCompleted}
                  <span className="ml-1 font-sans text-sm font-medium text-[#5C6670] dark:text-[#8E98A3]">/ {totalExercises}</span>
                </span>
                <span className="text-xs font-semibold text-[#1B7A5E] dark:text-[#22A07B]">{progressPct}%</span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.09]">
                <div
                  className="h-full rounded-full bg-[#1B7A5E] transition-[width] duration-300 ease-out dark:bg-[#22A07B]"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Volume KPI with custom segmented kg/lbs toggle */}
            <div className="rounded-2xl bg-[#F2F4F7] p-3.5 dark:bg-black">
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <Weight className="h-3.5 w-3.5 shrink-0 text-[#1B7A5E] dark:text-[#22A07B]" />
                  <span className="truncate text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">
                    {t("workout_builder.session.total_volume")}
                  </span>
                </div>

                {/* Custom Apple HIG segmented pill (zero native select) */}
                <div className="inline-flex rounded-full bg-black/[0.06] p-0.5 dark:bg-white/[0.08]">
                  {(["kg", "lbs"] as WeightUnit[]).map((u) => (
                    <button
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors",
                        volumeUnit === u
                          ? "bg-white text-[#111518] shadow-sm dark:bg-[#1E2329] dark:text-white"
                          : "text-[#5C6670] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-white",
                      )}
                      key={u}
                      onClick={() => handleVolumeUnitChange(u)}
                      type="button"
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>

              <div className="font-display text-3xl font-bold tabular-nums text-[#111518] dark:text-white">
                {totalVolume.toFixed(volumeUnit === "lbs" ? 1 : 0)}{" "}
                <span className="font-sans text-sm font-medium text-[#5C6670] dark:text-[#8E98A3]">{volumeUnit}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <QuitWorkoutDialog
        exercisesCompleted={exercisesCompleted}
        isOpen={showQuitDialog}
        onClose={() => setShowQuitDialog(false)}
        onQuitWithoutSave={handleQuitWithoutSave}
        totalExercises={totalExercises}
      />
    </>
  );
}
