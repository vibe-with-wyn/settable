"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowRight, Check, History, Info, MoreHorizontal, Play, Plus, Trash2, Trophy as TrophyIcon } from "lucide-react";
import { useCurrentLocale, useI18n } from "locales/client";
import confetti from "canvas-confetti";

import { FavoriteExerciseButton } from "../../workout-builder/ui/favorite-exercise-button";
import { WorkoutSessionSet } from "./workout-session-set";

const ShareWorkoutButton = dynamic(() => import("./share-workout-button").then((m) => m.ShareWorkoutButton), {
  ssr: false,
});

const AddExerciseModal = dynamic(
  () => import("@/features/workout-builder/ui/add-exercise-modal").then((m) => m.AddExerciseModal),
  { ssr: false },
);

import { type WeightUnit } from "@/shared/lib/weight-conversion";
import { cn } from "@/shared/lib/utils";
import { useWorkoutFeedback } from "@/shared/hooks/use-workout-feedback";
import { useWorkoutSession } from "@/features/workout-session/model/use-workout-session";
import { useSyncWorkoutSessions } from "@/features/workout-session/model/use-sync-workout-sessions";
import { ExerciseVideoModal } from "@/features/workout-builder/ui/exercise-video-modal";
import { useWorkoutBuilderStore } from "@/features/workout-builder/model/workout-builder.store";
import { useSyncFavoriteExercises } from "@/features/workout-builder/hooks/use-sync-favorite-exercises";
import { env } from "@/env";
import { brandedToast } from "@/components/ui/toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { HorizontalBottomBanner } from "@/components/ads";

export function WorkoutSessionSets({
  showCongrats,
  onCongrats,
  isWorkoutActive,
}: {
  showCongrats: boolean;
  onCongrats: VoidFunction;
  isWorkoutActive: boolean;
}) {
  const t = useI18n();
  const router = useRouter();
  const locale = useCurrentLocale();
  const {
    currentExerciseIndex,
    session,
    addSet,
    updateSet,
    removeSet,
    finishSet,
    goToNextExercise,
    goToExercise,
    completeWorkout,
    getExercisesCompleted,
    getTotalExercises,
    getExerciseVolumeInUnit,
    getLastPerformanceForExercise,
    addExerciseToSession,
    removeExerciseFromSession,
  } = useWorkoutSession();
  const selectedEquipment = useWorkoutBuilderStore((s) => s.selectedEquipment);
  const [videoModal, setVideoModal] = useState<{ open: boolean; exerciseId?: string }>({ open: false });
  const [showAddExerciseModal, setShowAddExerciseModal] = useState(false);
  const [volumeUnit, setVolumeUnit] = useState<WeightUnit>("kg");
  const { syncSessions } = useSyncWorkoutSessions();
  const prevExerciseIndexRef = useRef<number>(currentExerciseIndex);
  const { syncFavoriteExercises } = useSyncFavoriteExercises();
  const feedback = useWorkoutFeedback();

  // Keep per-exercise volume unit synced with header toggle
  useEffect(() => {
    const saved = localStorage.getItem("volumeUnit");
    if (saved === "kg" || saved === "lbs") setVolumeUnit(saved);

    const handleUnitChange = (e: Event) => {
      const next = (e as CustomEvent<WeightUnit>).detail;
      if (next === "kg" || next === "lbs") setVolumeUnit(next);
    };
    window.addEventListener("settable:volumeUnitChange", handleUnitChange);
    return () => window.removeEventListener("settable:volumeUnitChange", handleUnitChange);
  }, []);

  // Smoothly scroll to the active exercise when advancing
  useEffect(() => {
    if (session && currentExerciseIndex >= 0 && prevExerciseIndexRef.current !== currentExerciseIndex) {
      const exerciseElement = document.getElementById(`exercise-${currentExerciseIndex}`);
      if (exerciseElement) {
        exerciseElement.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      prevExerciseIndexRef.current = currentExerciseIndex;
    }
  }, [currentExerciseIndex, session]);

  if (showCongrats) {
    return (
      <div className="mx-auto w-full max-w-lg py-10">
        <div className="flex flex-col items-center rounded-[28px] border border-black/[0.06] bg-white p-8 text-center shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1B7A5E]/[0.12] text-[#1B7A5E] dark:bg-[#22A07B]/[0.18] dark:text-[#22A07B]">
            <TrophyIcon className="h-8 w-8" />
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#111518] dark:text-white">
            {t("workout_builder.session.complete")}
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
            {t("workout_builder.session.workout_in_progress")}
          </p>
          <div className="mt-6 flex w-full flex-col gap-2.5 sm:flex-row sm:justify-center">
            {session && (
              <ShareWorkoutButton
                exercisesCount={session.exercises.length}
                muscles={session.muscles}
                startedAt={session.startedAt}
              />
            )}
            <Button onClick={() => router.push(`/${locale}/profile`)}>{t("commons.go_to_profile")}</Button>
          </div>
        </div>
      </div>
    );
  }

  if (!session || session.exercises.length === 0) {
    return (
      <div className="py-12 text-center text-sm text-[#5C6670] dark:text-[#8E98A3]">
        {t("workout_builder.session.no_exercise_selected")}
      </div>
    );
  }

  const exercisesCompleted = getExercisesCompleted();
  const totalExercises = getTotalExercises();
  const allExercisesDone = totalExercises > 0 && exercisesCompleted >= totalExercises;

  const handleExerciseClick = (targetIndex: number) => {
    if (targetIndex !== currentExerciseIndex) {
      goToExercise(targetIndex);
    }
  };

  const handleAddSet = () => {
    feedback.onAddSet();
    addSet();
  };

  const handleNextExercise = () => {
    feedback.onNextExercise();
    goToNextExercise();
  };

  const handleFinishSet = (exerciseIdx: number, setIdx: number) => {
    feedback.onFinishSet();
    finishSet(exerciseIdx, setIdx);
  };

  const handleFinishSession = () => {
    feedback.onFinishWorkout();
    completeWorkout();
    syncFavoriteExercises();
    syncSessions();
    onCongrats();
    confetti({ particleCount: 90, spread: 68, origin: { y: 0.6 } });
  };

  const modalExercise = videoModal.exerciseId
    ? session.exercises.find((ex) => ex.id === videoModal.exerciseId)
    : undefined;

  return (
    <div className="mx-auto w-full max-w-3xl pb-10">
      {/* Top-to-bottom vertical exercise progression */}
      <ol className="relative ml-3.5 border-l border-black/[0.08] pl-6 dark:border-white/[0.1] sm:ml-4 sm:pl-7">
        {session.exercises.map((ex, idx) => {
          const completedSets = ex.sets.filter((set) => set.completed).length;
          const allSetsCompleted = ex.sets.length > 0 && completedSets === ex.sets.length;
          const isCurrent = idx === currentExerciseIndex;
          const isLastExercise = idx >= session.exercises.length - 1;
          const exerciseName = locale === "fr" ? ex.name : ex.nameEn;
          const exerciseVolume = isCurrent ? getExerciseVolumeInUnit(idx, volumeUnit) : 0;
          const lastPerf = isCurrent ? getLastPerformanceForExercise(ex.id) : null;

          return (
            <li className="relative mb-5 last:mb-0" id={`exercise-${idx}`} key={ex.id}>
              {/* Clean step node on the vertical rail */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[37px] top-3.5 flex h-7 w-7 items-center justify-center rounded-full font-display text-xs font-bold tabular-nums transition-colors sm:-left-[41px]",
                  allSetsCompleted
                    ? "bg-[#1B7A5E] text-white dark:bg-[#22A07B] dark:text-[#05130e]"
                    : isCurrent
                      ? "border-2 border-[#1B7A5E] bg-white text-[#1B7A5E] dark:border-[#22A07B] dark:bg-[#000000] dark:text-[#22A07B]"
                      : "border border-black/[0.1] bg-[#F2F4F7] text-[#5C6670] dark:border-white/[0.12] dark:bg-[#121417] dark:text-[#8E98A3]",
                )}
              >
                {allSetsCompleted ? <Check className="h-3.5 w-3.5" strokeWidth={2.75} /> : idx + 1}
              </span>

              {isCurrent ? (
                /* Expanded Active Exercise Card */
                <div className="rounded-[24px] border border-black/[0.06] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:p-6">
                  {/* Exercise Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3.5">
                      {ex.fullVideoImageUrl && (
                        <button
                          aria-label={`Watch ${exerciseName} demo`}
                          className="group relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-black/[0.08] bg-[#F2F4F7] dark:border-white/[0.1] dark:bg-black"
                          onClick={() => setVideoModal({ open: true, exerciseId: ex.id })}
                          type="button"
                        >
                          <Image
                            alt={exerciseName || "Exercise preview"}
                            className="h-full w-full object-cover"
                            height={56}
                            src={ex.fullVideoImageUrl}
                            width={80}
                          />
                          <span className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#111518]">
                              <Play className="h-3.5 w-3.5 translate-x-[0.5px] fill-current" />
                            </span>
                          </span>
                        </button>
                      )}

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-medium tabular-nums text-[#5C6670] dark:text-[#8E98A3]">
                            Exercise {idx + 1} of {session.exercises.length}
                          </span>
                          <span className="rounded-full bg-[#1B7A5E]/[0.1] px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[#1B7A5E] dark:bg-[#22A07B]/[0.16] dark:text-[#22A07B]">
                            {completedSets}/{ex.sets.length} sets
                            {exerciseVolume > 0 ? ` · ${exerciseVolume.toFixed(volumeUnit === "lbs" ? 1 : 0)} ${volumeUnit}` : ""}
                          </span>
                          {lastPerf && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#F2F4F7] px-2 py-0.5 text-[11px] font-medium tabular-nums text-[#5C6670] dark:bg-white/[0.07] dark:text-[#8E98A3]">
                              <History className="h-3 w-3" />
                              Last: {lastPerf.label}
                            </span>
                          )}
                        </div>
                        <h2 className="mt-0.5 truncate font-display text-xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-2xl">
                          {exerciseName}
                        </h2>
                        {ex.introduction && (
                          <button
                            className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#1B7A5E] transition-colors hover:underline dark:text-[#22A07B]"
                            onClick={() => setVideoModal({ open: true, exerciseId: ex.id })}
                            type="button"
                          >
                            <Info className="h-3.5 w-3.5" />
                            <span>{t("workout_builder.session.see_instructions")}</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <FavoriteExerciseButton compact exerciseId={ex.id} />

                      {session.exercises.length > 1 && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button
                              aria-label="Exercise options"
                              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.08] bg-[#F2F4F7]/70 text-[#5C6670] transition-colors hover:border-black/[0.16] hover:text-[#111518] dark:border-white/[0.09] dark:bg-black/50 dark:text-[#8E98A3] dark:hover:border-white/[0.18] dark:hover:text-white"
                              type="button"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="min-w-[170px]">
                            <DropdownMenuItem
                              className="text-rose-600 focus:text-rose-600 dark:text-rose-400 dark:focus:text-rose-400"
                              onSelect={() => {
                                feedback.onDelete();
                                removeExerciseFromSession(idx);
                                brandedToast({ title: `Removed ${exerciseName}`, variant: "info" });
                              }}
                            >
                              <Trash2 className="mr-2 h-3.5 w-3.5" />
                              Remove exercise
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </div>
                  </div>

                  {/* Sets List */}
                  <div className="mt-5 space-y-2.5">
                    {ex.sets.map((set, setIdx) => (
                      <WorkoutSessionSet
                        key={set.id}
                        onChange={(sIdx: number, data: Partial<typeof set>) => updateSet(idx, sIdx, data)}
                        onFinish={() => handleFinishSet(idx, setIdx)}
                        onRemove={() => {
                          feedback.onDelete();
                          removeSet(idx, setIdx);
                        }}
                        set={set}
                        setIndex={setIdx}
                      />
                    ))}
                  </div>

                  {/* Bottom Card Actions: 1 secondary + 1 primary */}
                  <div className="mt-5 flex flex-col gap-2.5 border-t border-black/[0.06] pt-4 dark:border-white/[0.08] sm:flex-row">
                    <button
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-black/[0.08] bg-[#F2F4F7]/70 px-4 text-sm font-semibold text-[#111518] transition-colors hover:border-black/[0.16] hover:bg-[#F2F4F7] dark:border-white/[0.1] dark:bg-black/55 dark:text-white dark:hover:border-white/[0.2] dark:hover:bg-black/80"
                      onClick={handleAddSet}
                      type="button"
                    >
                      <Plus className="h-4 w-4" />
                      <span>{t("workout_builder.session.add_set")}</span>
                    </button>

                    {isLastExercise ? (
                      <button
                        className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#1B7A5E] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#15634C] active:opacity-90 dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B]"
                        onClick={handleFinishSession}
                        type="button"
                      >
                        <TrophyIcon className="h-4 w-4" />
                        <span>{t("workout_builder.session.finish_session")}</span>
                      </button>
                    ) : (
                      <button
                        className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#1B7A5E] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#15634C] active:opacity-90 dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B]"
                        onClick={handleNextExercise}
                        type="button"
                      >
                        <span>{t("workout_builder.session.next_exercise")}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                /* Collapsed Upcoming / Completed Exercise Row */
                <button
                  className="group flex w-full items-center gap-3.5 rounded-2xl border border-transparent px-3 py-2.5 text-left transition-colors hover:border-black/[0.06] hover:bg-white dark:hover:border-white/[0.08] dark:hover:bg-[#121417]"
                  onClick={() => handleExerciseClick(idx)}
                  type="button"
                >
                  {ex.fullVideoImageUrl && (
                    <div
                      className="relative h-12 w-[72px] shrink-0 overflow-hidden rounded-xl border border-black/[0.06] bg-[#F2F4F7] dark:border-white/[0.08] dark:bg-[#121417]"
                      onClick={(e) => {
                        e.stopPropagation();
                        setVideoModal({ open: true, exerciseId: ex.id });
                      }}
                    >
                      <Image
                        alt={exerciseName || "Exercise preview"}
                        className="h-full w-full object-cover"
                        height={48}
                        src={ex.fullVideoImageUrl}
                        width={72}
                      />
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        "truncate font-display text-base font-semibold transition-colors",
                        allSetsCompleted
                          ? "text-[#5C6670] dark:text-[#8E98A3]"
                          : "text-[#111518] group-hover:text-[#1B7A5E] dark:text-[#E6ECF1] dark:group-hover:text-[#22A07B]",
                      )}
                    >
                      {exerciseName}
                    </p>
                    <p className="mt-0.5 text-xs tabular-nums text-[#5C6670] dark:text-[#8E98A3]">
                      {completedSets}/{ex.sets.length} sets
                    </p>
                  </div>
                </button>
              )}
            </li>
          );
        })}
      </ol>

      {/* Bottom Controls: Mid-session Add Exercise + Finish Workout */}
      {isWorkoutActive && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-black/[0.08] bg-white px-5 text-sm font-semibold text-[#111518] transition-colors hover:border-[#1B7A5E]/40 hover:text-[#1B7A5E] dark:border-white/[0.1] dark:bg-[#121417] dark:text-[#E6ECF1] dark:hover:border-[#22A07B]/50 dark:hover:text-[#22A07B]"
            onClick={() => setShowAddExerciseModal(true)}
            type="button"
          >
            <Plus className="h-4 w-4" />
            <span>{t("workout_builder.addExercise")}</span>
          </button>

          <button
            aria-label={t("workout_builder.session.finish_session")}
            className={cn(
              "inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl px-7 text-sm font-semibold transition-colors",
              allExercisesDone
                ? "bg-[#1B7A5E] text-white hover:bg-[#15634C] dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B]"
                : "border border-black/[0.08] bg-white text-[#111518] hover:border-[#1B7A5E]/40 hover:text-[#1B7A5E] dark:border-white/[0.1] dark:bg-[#121417] dark:text-[#E6ECF1] dark:hover:border-[#22A07B]/50 dark:hover:text-[#22A07B]",
            )}
            onClick={handleFinishSession}
            type="button"
          >
            <TrophyIcon className="h-4 w-4" />
            <span>{t("workout_builder.session.finish_session")}</span>
          </button>
        </div>
      )}

      {/* Mid-session Add Exercise Modal */}
      {showAddExerciseModal && (
        <AddExerciseModal
          isOpen={showAddExerciseModal}
          onClose={() => setShowAddExerciseModal(false)}
          onSelectExercise={(exercise) => {
            const status = addExerciseToSession(exercise);
            const name = locale === "fr" ? exercise.name : exercise.nameEn || exercise.name;
            if (status === "added") {
              brandedToast({ title: `Added ${name}`, variant: "success" });
            } else {
              brandedToast({ title: `${name} is already in this workout`, variant: "info" });
            }
          }}
          selectedEquipment={selectedEquipment}
        />
      )}

      {/* Exercise Demo Video Modal */}
      {modalExercise && modalExercise.fullVideoUrl && (
        <ExerciseVideoModal
          exercise={modalExercise}
          onOpenChange={(open) => setVideoModal({ open, exerciseId: open ? modalExercise.id : undefined })}
          open={videoModal.open}
        />
      )}

      {(env.NEXT_PUBLIC_BOTTOM_WORKOUT_SESSION_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_BOTTOM_WORKOUT_SESSION_PLACEMENT_ID) && (
        <HorizontalBottomBanner
          adSlot={env.NEXT_PUBLIC_BOTTOM_WORKOUT_SESSION_BANNER_AD_SLOT}
          ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_BOTTOM_WORKOUT_SESSION_PLACEMENT_ID}
        />
      )}
    </div>
  );
}
