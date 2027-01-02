"use client";

import { useState, useEffect, useMemo } from "react";
import { useQueryState } from "nuqs";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { RotateCcw, Trophy as TrophyIcon } from "lucide-react";
import { useCurrentLocale, useI18n } from "locales/client";
import { ExerciseAttributeValueEnum } from "@prisma/client";

import { StepperStepProps } from "../types";
import { LAST_EQUIPMENT_STORAGE_KEY } from "../model/workout-builder.store";
import { useWorkoutStepper } from "../hooks/use-workout-stepper";
import { useWorkoutSession } from "../../workout-session/model/use-workout-session";
import { StepperHeader } from "./stepper-header";
import { EquipmentSelection } from "./equipment-selection";

import type { ExerciseWithAttributes, WorkoutBuilderStep } from "../types";

import { workoutSessionLocal } from "@/shared/lib/workout-session/workout-session.local";
import { type WorkoutSession } from "@/shared/lib/workout-session/types/workout-session";
import useBoolean from "@/shared/hooks/useBoolean";
import { WorkoutBuilderFooter } from "@/features/workout-builder/ui/workout-stepper-footer";
import { env } from "@/env";
import { brandedToast } from "@/components/ui/toast";
import { Skeleton } from "@/components/ui/skeleton";
import { ExerciseListSkeleton } from "@/components/ui/page-skeletons";
import { Button } from "@/components/ui/button";
import { HorizontalTopBanner, HorizontalBottomBanner } from "@/components/ads";

const MuscleSelection = dynamic(() => import("./muscle-selection").then((m) => m.MuscleSelection), {
  loading: () => (
    <div aria-busy="true" className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 py-6">
      <Skeleton className="h-5 w-64" rounded="rounded-lg" />
      <Skeleton className="h-[360px] w-full max-w-xl" rounded="rounded-[24px]" />
    </div>
  ),
});

const ExercisesSelection = dynamic(() => import("./exercises-selection").then((m) => m.ExercisesSelection), {
  loading: () => (
    <div className="flex flex-1 flex-col py-4">
      <ExerciseListSkeleton rows={5} />
    </div>
  ),
});

const AddExerciseModal = dynamic(() => import("./add-exercise-modal").then((m) => m.AddExerciseModal), {
  ssr: false,
});

const WorkoutSessionSets = dynamic(
  () => import("@/features/workout-session/ui/workout-session-sets").then((m) => m.WorkoutSessionSets),
  {
    ssr: false,
    loading: () => (
      <div className="py-6">
        <ExerciseListSkeleton rows={4} />
      </div>
    ),
  },
);

const WorkoutSessionHeader = dynamic(
  () => import("@/features/workout-session/ui/workout-session-header").then((m) => m.WorkoutSessionHeader),
  { ssr: false },
);

const ShareWorkoutButton = dynamic(
  () => import("@/features/workout-session/ui/share-workout-button").then((m) => m.ShareWorkoutButton),
  { ssr: false },
);

function formatSummaryDuration(seconds?: number): string {
  const safe = Math.max(0, seconds ?? 0);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const remMins = mins % 60;
    return `${hrs}h ${remMins}m`;
  }
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}

export function WorkoutStepper() {
  const { loadSessionFromLocal } = useWorkoutSession();
  const locale = useCurrentLocale();
  const t = useI18n();
  const router = useRouter();
  const [fromSession, setFromSession] = useQueryState("fromSession");
  const {
    currentStep,
    selectedEquipment,
    selectedMuscles,
    exercisesByMuscle,
    isLoadingExercises,
    exercisesError,
    nextStep,
    prevStep,
    setEquipment,
    toggleEquipment,
    clearEquipment,
    setMuscles,
    toggleMuscle,
    canProceedToStep2,
    canProceedToStep3,
    fetchExercises,
    exercisesOrder,
    shuffleExercise,
    pickExercise,
    shufflingExerciseId,
    goToStep,
    deleteExercise,
  } = useWorkoutStepper();

  const [lastCompletedSession, setLastCompletedSession] = useState<WorkoutSession | null>(null);

  useEffect(() => {
    loadSessionFromLocal();

    // Restore last used equipment on fresh builder visits
    try {
      if (selectedEquipment.length === 0 && !fromSession) {
        const saved = localStorage.getItem(LAST_EQUIPMENT_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as ExerciseAttributeValueEnum[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setEquipment(parsed);
          }
        }
      }

      const completed = workoutSessionLocal
        .getAll()
        .filter((s) => s.status === "completed" && s.exercises.length > 0)
        .sort((a, b) => new Date(b.endedAt || b.startedAt).getTime() - new Date(a.endedAt || a.startedAt).getTime());
      if (completed.length > 0) {
        setLastCompletedSession(completed[0]);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const [flatExercises, setFlatExercises] = useState<{ id: string; muscle: string; exercise: ExerciseWithAttributes }[]>([]);

  useEffect(() => {
    if (exercisesByMuscle.length > 0) {
      const flat = exercisesByMuscle.flatMap((group) =>
        group.exercises.map((exercise: ExerciseWithAttributes) => ({
          id: exercise.id,
          muscle: group.muscle,
          exercise,
        })),
      );
      setFlatExercises(flat);
    }
  }, [exercisesByMuscle]);

  useEffect(() => {
    if (currentStep === 3 && !fromSession) {
      fetchExercises();
    }
  }, [currentStep, selectedEquipment, selectedMuscles, fromSession]);

  const { isWorkoutActive, session, startWorkout, quitWorkout, getTotalVolume } = useWorkoutSession();

  const canContinue = currentStep === 1 ? canProceedToStep2 : currentStep === 2 ? canProceedToStep3 : exercisesByMuscle.length > 0;

  const handleShuffleExercise = async (exerciseId: string, muscle: string) => {
    try {
      const muscleEnum = muscle as ExerciseAttributeValueEnum;
      await shuffleExercise(exerciseId, muscleEnum);
    } catch (error) {
      console.error("Error shuffling exercise:", error);
      brandedToast({ title: "Could not swap exercise. Try again.", variant: "error" });
    }
  };

  const handlePickExercise = async (exerciseId: string) => {
    try {
      await pickExercise(exerciseId);
    } catch (error) {
      console.error("Error picking exercise:", error);
      brandedToast({ title: "Could not pick exercise. Try again.", variant: "error" });
    }
  };

  const handleDeleteExercise = (exerciseId: string) => {
    deleteExercise(exerciseId);
  };

  const addExerciseModal = useBoolean();

  const handleAddExercise = () => {
    addExerciseModal.setTrue();
  };

  const orderedExercises = useMemo(() => {
    if (flatExercises.length === 0) return [];

    if (exercisesOrder.length === 0) {
      return flatExercises.map((item) => item.exercise);
    }

    const exerciseMap = new Map(flatExercises.map((item) => [item.id, item.exercise]));
    const orderedResults = exercisesOrder.map((id) => exerciseMap.get(id)).filter(Boolean) as ExerciseWithAttributes[];
    const remainingExercises = flatExercises.filter((item) => !exercisesOrder.includes(item.id)).map((item) => item.exercise);

    return [...orderedResults, ...remainingExercises];
  }, [flatExercises, exercisesOrder]);

  const handleStartWorkout = () => {
    if (orderedExercises.length > 0) {
      startWorkout(orderedExercises, selectedEquipment, selectedMuscles);
    }
  };

  const handleRepeatLastWorkout = () => {
    if (!lastCompletedSession) return;
    const cleanExercises = lastCompletedSession.exercises.map((ex, idx) => ({
      ...ex,
      order: idx,
      sets: ex.sets.map((s, sIdx) => ({
        ...s,
        id: `${ex.id}-set-${Date.now()}-${sIdx + 1}`,
        completed: false,
      })),
    }));
    startWorkout(cleanExercises, selectedEquipment, lastCompletedSession.muscles || []);
  };

  const [showCongrats, setShowCongrats] = useState(false);

  const goToProfile = () => {
    router.push(`/${locale}/profile`);
  };

  const handleCongrats = () => {
    setShowCongrats(true);
  };

  const handleToggleEquipment = (equipment: ExerciseAttributeValueEnum) => {
    toggleEquipment(equipment);
    if (fromSession) setFromSession(null);
  };

  const handleClearEquipment = () => {
    clearEquipment();
    if (fromSession) setFromSession(null);
  };

  const handleToggleMuscle = (muscle: ExerciseAttributeValueEnum) => {
    toggleMuscle(muscle);
    if (fromSession) setFromSession(null);
  };

  const handleSetMuscles = (muscles: ExerciseAttributeValueEnum[]) => {
    setMuscles(muscles);
    if (fromSession) setFromSession(null);
  };

  const canNavigateToStep = (stepNumber: number) => {
    if (stepNumber === 1) return true;
    if (stepNumber === 2) return canProceedToStep2;
    if (stepNumber === 3) return canProceedToStep2 && canProceedToStep3;
    return false;
  };

  const handleStepClick = (stepNumber: number) => {
    if (canNavigateToStep(stepNumber)) {
      goToStep(stepNumber as WorkoutBuilderStep);
    }
  };

  if (showCongrats && !isWorkoutActive) {
    const completedSets =
      session?.exercises.reduce((acc, ex) => acc + ex.sets.filter((s) => s.completed).length, 0) ?? 0;
    const totalVolumeKg = getTotalVolume();

    return (
      <div className="mx-auto w-full max-w-lg py-10">
        <div className="flex flex-col items-center rounded-[28px] border border-black/[0.06] bg-white p-7 text-center shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:p-8">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1B7A5E]/[0.12] text-[#1B7A5E] dark:bg-[#22A07B]/[0.18] dark:text-[#22A07B]">
            <TrophyIcon className="h-7 w-7" />
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#111518] dark:text-white">
            {t("workout_builder.session.congrats")}
          </h2>
          <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
            {t("workout_builder.session.congrats_subtitle")}
          </p>

          {/* Summary Stats Grid */}
          {session && (
            <div className="mt-6 grid w-full grid-cols-3 gap-2.5">
              <div className="rounded-2xl border border-black/[0.05] bg-[#F2F4F7]/70 px-3 py-3 dark:border-white/[0.06] dark:bg-black/55">
                <p className="text-[11px] font-medium text-[#5C6670] dark:text-[#8E98A3]">Duration</p>
                <p className="mt-1 font-display text-lg font-bold tabular-nums text-[#111518] dark:text-white">
                  {formatSummaryDuration(session.duration)}
                </p>
              </div>
              <div className="rounded-2xl border border-black/[0.05] bg-[#F2F4F7]/70 px-3 py-3 dark:border-white/[0.06] dark:bg-black/55">
                <p className="text-[11px] font-medium text-[#5C6670] dark:text-[#8E98A3]">Sets</p>
                <p className="mt-1 font-display text-lg font-bold tabular-nums text-[#111518] dark:text-white">
                  {completedSets}
                </p>
              </div>
              <div className="rounded-2xl border border-black/[0.05] bg-[#F2F4F7]/70 px-3 py-3 dark:border-white/[0.06] dark:bg-black/55">
                <p className="text-[11px] font-medium text-[#5C6670] dark:text-[#8E98A3]">Volume</p>
                <p className="mt-1 font-display text-lg font-bold tabular-nums text-[#111518] dark:text-white">
                  {totalVolumeKg.toLocaleString()} <span className="font-sans text-xs font-medium">kg</span>
                </p>
              </div>
            </div>
          )}

          <div className="mt-6 flex w-full flex-col gap-2.5 sm:flex-row sm:justify-center">
            {session && (
              <ShareWorkoutButton
                exercisesCount={session.exercises.length}
                muscles={session.muscles}
                startedAt={session.startedAt}
              />
            )}
            <Button onClick={goToProfile}>{t("commons.go_to_profile")}</Button>
          </div>

          <button
            className="mt-4 text-xs font-semibold text-[#5C6670] transition-colors hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-white"
            onClick={() => setShowCongrats(false)}
            type="button"
          >
            Build another workout
          </button>
        </div>
      </div>
    );
  }

  if (isWorkoutActive && session) {
    return (
      <div className="mx-auto w-full max-w-6xl">
        {(env.NEXT_PUBLIC_TOP_WORKOUT_SESSION_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_TOP_WORKOUT_SESSION_PLACEMENT_ID) && (
          <HorizontalTopBanner
            adSlot={env.NEXT_PUBLIC_TOP_WORKOUT_SESSION_BANNER_AD_SLOT}
            ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_TOP_WORKOUT_SESSION_PLACEMENT_ID}
          />
        )}
        {!showCongrats && <WorkoutSessionHeader onQuitWorkout={quitWorkout} />}
        <WorkoutSessionSets isWorkoutActive={isWorkoutActive} onCongrats={handleCongrats} showCongrats={showCongrats} />
      </div>
    );
  }

  const STEPPER_STEPS: StepperStepProps[] = [
    {
      stepNumber: 1,
      title: t("workout_builder.steps.equipment.title"),
      description: t("workout_builder.steps.equipment.description"),
      isActive: false,
      isCompleted: false,
    },
    {
      stepNumber: 2,
      title: t("workout_builder.steps.muscles.title"),
      description: t("workout_builder.steps.muscles.description"),
      isActive: false,
      isCompleted: false,
    },
    {
      stepNumber: 3,
      title: t("workout_builder.steps.exercises.title"),
      description: t("workout_builder.steps.exercises.description"),
      isActive: false,
      isCompleted: false,
    },
  ];

  const steps = STEPPER_STEPS.map((step) => ({
    ...step,
    isActive: step.stepNumber === currentStep,
    isCompleted: step.stepNumber < currentStep,
  }));

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            {lastCompletedSession && (
              <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 rounded-2xl border border-black/[0.06] bg-white px-4 py-3 dark:border-white/[0.08] dark:bg-[#121417]">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#111518] dark:text-white">Repeat your last workout</p>
                  <p className="truncate text-[11px] text-[#5C6670] dark:text-[#8E98A3]">
                    {lastCompletedSession.exercises.length} exercises
                  </p>
                </div>
                <button
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1B7A5E]/[0.12] px-3.5 py-1.5 text-xs font-semibold text-[#1B7A5E] transition-colors hover:bg-[#1B7A5E]/[0.18] dark:bg-[#22A07B]/[0.18] dark:text-[#22A07B] dark:hover:bg-[#22A07B]/[0.25]"
                  onClick={handleRepeatLastWorkout}
                  type="button"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Repeat</span>
                </button>
              </div>
            )}
            <EquipmentSelection
              onClearEquipment={handleClearEquipment}
              onToggleEquipment={handleToggleEquipment}
              selectedEquipment={selectedEquipment}
            />
          </div>
        );
      case 2:
        return (
          <MuscleSelection
            onSetMuscles={handleSetMuscles}
            onToggleMuscle={handleToggleMuscle}
            selectedEquipment={selectedEquipment}
            selectedMuscles={selectedMuscles}
          />
        );
      case 3:
        return (
          <ExercisesSelection
            error={exercisesError}
            exercisesByMuscle={exercisesByMuscle}
            isLoading={isLoadingExercises}
            onAdd={handleAddExercise}
            onDelete={handleDeleteExercise}
            onPick={handlePickExercise}
            onShuffle={handleShuffleExercise}
            shufflingExerciseId={shufflingExerciseId}
          />
        );
      default:
        return null;
    }
  };

  const renderBottomBanner = () => {
    if (currentStep === 1 && (env.NEXT_PUBLIC_EQUIPMENT_SELECTION_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_EQUIPMENT_SELECTION_PLACEMENT_ID)) {
      return (
        <HorizontalBottomBanner
          adSlot={env.NEXT_PUBLIC_EQUIPMENT_SELECTION_BANNER_AD_SLOT}
          ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_EQUIPMENT_SELECTION_PLACEMENT_ID}
        />
      );
    }
    if (currentStep === 2 && (env.NEXT_PUBLIC_MUSCLE_SELECTION_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_MUSCLE_SELECTION_PLACEMENT_ID)) {
      return (
        <HorizontalBottomBanner
          adSlot={env.NEXT_PUBLIC_MUSCLE_SELECTION_BANNER_AD_SLOT}
          ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_MUSCLE_SELECTION_PLACEMENT_ID}
        />
      );
    }
    if (currentStep === 3 && (env.NEXT_PUBLIC_EXERCISE_SELECTION_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_EXERCISES_SELECTION_PLACEMENT_ID)) {
      return (
        <HorizontalBottomBanner
          adSlot={env.NEXT_PUBLIC_EXERCISE_SELECTION_BANNER_AD_SLOT}
          ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_EXERCISES_SELECTION_PLACEMENT_ID}
        />
      );
    }
  };

  const renderTopBanner = () => {
    if (currentStep === 1 && (env.NEXT_PUBLIC_TOP_STEPPER_STEP_1_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_TOP_STEPPER_STEP_1_PLACEMENT_ID)) {
      return (
        <HorizontalTopBanner
          adSlot={env.NEXT_PUBLIC_TOP_STEPPER_STEP_1_BANNER_AD_SLOT}
          ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_TOP_STEPPER_STEP_1_PLACEMENT_ID}
        />
      );
    }
    if (currentStep === 2 && (env.NEXT_PUBLIC_TOP_STEPPER_STEP_2_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_TOP_STEPPER_STEP_2_PLACEMENT_ID)) {
      return (
        <HorizontalTopBanner
          adSlot={env.NEXT_PUBLIC_TOP_STEPPER_STEP_2_BANNER_AD_SLOT}
          ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_TOP_STEPPER_STEP_2_PLACEMENT_ID}
        />
      );
    }
    if (currentStep === 3 && (env.NEXT_PUBLIC_TOP_STEPPER_STEP_3_BANNER_AD_SLOT || env.NEXT_PUBLIC_EZOIC_TOP_STEPPER_STEP_3_PLACEMENT_ID)) {
      return (
        <HorizontalTopBanner
          adSlot={env.NEXT_PUBLIC_TOP_STEPPER_STEP_3_BANNER_AD_SLOT}
          ezoicPlacementId={env.NEXT_PUBLIC_EZOIC_TOP_STEPPER_STEP_3_PLACEMENT_ID}
        />
      );
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col pb-4">
      {renderTopBanner()}

      <StepperHeader
        canNavigateToStep={canNavigateToStep}
        currentStep={currentStep}
        onStepClick={handleStepClick}
        steps={steps}
      />

      <div className="flex flex-col justify-start py-1">{renderStepContent()}</div>

      <WorkoutBuilderFooter
        bottomBanner={renderBottomBanner()}
        canContinue={canContinue}
        currentStep={currentStep}
        onNext={nextStep}
        onPrevious={prevStep}
        onStartWorkout={handleStartWorkout}
        totalSteps={STEPPER_STEPS.length}
      />

      {addExerciseModal.value && (
        <AddExerciseModal isOpen={addExerciseModal.value} onClose={addExerciseModal.setFalse} selectedEquipment={selectedEquipment} />
      )}
    </div>
  );
}
