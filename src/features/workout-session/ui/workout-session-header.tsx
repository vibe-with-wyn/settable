"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useCurrentLocale, useI18n } from "locales/client";

import { QuitWorkoutDialog } from "../../workout-builder/ui/quit-workout-dialog";
import { WorkoutSessionTimer } from "./workout-session-timer";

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
  const [isHeaderOutOfView, setIsHeaderOutOfView] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const locale = useCurrentLocale();
  const { getExercisesCompleted, getTotalExercises, session, getTotalVolumeInUnit } = useWorkoutSession();
  const exercisesCompleted = getExercisesCompleted();
  const totalExercises = getTotalExercises();
  const totalVolume = getTotalVolumeInUnit(volumeUnit);
  const progressRatio = totalExercises > 0 ? Math.min(1, exercisesCompleted / totalExercises) : 0;
  const progressPct = Math.round(progressRatio * 100);

  const startedAtText = session?.startedAt
    ? new Date(session.startedAt).toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" })
    : "";

  useEffect(() => {
    const savedUnit = localStorage.getItem("volumeUnit") as WeightUnit;
    if (savedUnit === "kg" || savedUnit === "lbs") {
      setVolumeUnit(savedUnit);
    }
  }, []);

  // Show a slim sticky telemetry bar at the top only once the main header scrolls out of view
  useEffect(() => {
    const el = headerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeaderOutOfView(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "-64px 0px 0px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleVolumeUnitChange = (unit: WeightUnit) => {
    setVolumeUnit(unit);
    localStorage.setItem("volumeUnit", unit);
    window.dispatchEvent(new CustomEvent("settable:volumeUnitChange", { detail: unit }));
  };

  const handleQuitWithoutSave = () => {
    onQuitWorkout();
    setShowQuitDialog(false);
  };

  return (
    <>
      {/* Slim sticky top bar shown only when scrolled past the main header */}
      {isHeaderOutOfView && (
        <div className="fixed inset-x-0 top-[68px] z-sticky px-3 sm:px-4">
          <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 rounded-2xl border border-black/[0.08] bg-white/95 px-3.5 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.08)] backdrop-blur-md dark:border-white/[0.11] dark:bg-[#121417]/95 dark:shadow-[0_10px_28px_rgba(0,0,0,0.6)]">
            <div className="flex items-center gap-3 text-xs font-semibold tabular-nums text-[#111518] dark:text-white">
              <span>
                {exercisesCompleted}/{totalExercises}
                <span className="ml-1 hidden font-normal text-[#5C6670] dark:text-[#8E98A3] sm:inline">done</span>
              </span>
              <span className="h-3.5 w-px bg-black/[0.1] dark:bg-white/[0.12]" />
              <span>
                {totalVolume.toFixed(volumeUnit === "lbs" ? 1 : 0)}{" "}
                <span className="font-normal text-[#5C6670] dark:text-[#8E98A3]">{volumeUnit}</span>
              </span>
            </div>

            <WorkoutSessionTimer compact />
          </div>
        </div>
      )}

      <div className="mx-auto mb-6 mt-3 w-full max-w-3xl" ref={headerRef}>
        <div className="rounded-[24px] border border-black/[0.06] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:p-5">
          {/* Top control strip: status + inline rest timer + quiet quit */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tabular-nums text-[#5C6670] dark:text-[#8E98A3]">
              <span className="h-2 w-2 rounded-full bg-[#1B7A5E] dark:bg-[#22A07B]" />
              <span>
                {t("workout_builder.session.started_at")} {startedAtText}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <WorkoutSessionTimer />

              <button
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-black/[0.08] bg-transparent px-3 py-1.5 text-xs font-semibold text-[#5C6670] transition-colors hover:border-rose-500/35 hover:bg-rose-500/10 hover:text-rose-600 dark:border-white/[0.1] dark:text-[#8E98A3] dark:hover:border-rose-400/35 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
                onClick={() => setShowQuitDialog(true)}
                type="button"
              >
                <X className="h-3.5 w-3.5" />
                <span>{t("workout_builder.session.quit_workout")}</span>
              </button>
            </div>
          </div>

          {/* Compact 2-up telemetry strip */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* Exercise Progress */}
            <div className="rounded-2xl border border-black/[0.05] bg-[#F2F4F7]/70 px-4 py-3 dark:border-white/[0.06] dark:bg-black/55">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">
                  {t("workout_builder.session.exercise_progress")}
                </span>
                <span className="text-xs font-semibold tabular-nums text-[#1B7A5E] dark:text-[#22A07B]">{progressPct}%</span>
              </div>
              <div className="mt-1 flex items-baseline gap-1.5 tabular-nums">
                <span className="font-display text-2xl font-bold text-[#111518] dark:text-white">{exercisesCompleted}</span>
                <span className="text-sm font-medium text-[#5C6670] dark:text-[#8E98A3]">/ {totalExercises}</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.09]">
                <div
                  className="h-full w-full origin-left rounded-full bg-[#1B7A5E] transition-transform duration-300 ease-out dark:bg-[#22A07B]"
                  style={{ transform: `scaleX(${progressRatio})` }}
                />
              </div>
            </div>

            {/* Total Volume */}
            <div className="rounded-2xl border border-black/[0.05] bg-[#F2F4F7]/70 px-4 py-3 dark:border-white/[0.06] dark:bg-black/55">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">
                  {t("workout_builder.session.total_volume")}
                </span>

                <div className="inline-flex rounded-full bg-black/[0.06] p-0.5 dark:bg-white/[0.08]">
                  {(["kg", "lbs"] as WeightUnit[]).map((u) => (
                    <button
                      aria-pressed={volumeUnit === u}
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

              <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#111518] dark:text-white">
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
