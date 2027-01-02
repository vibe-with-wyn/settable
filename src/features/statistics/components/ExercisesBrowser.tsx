"use client";

import React, { useState, useCallback, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Lock, Search } from "lucide-react";
import debounce from "lodash.debounce";
import { useCurrentLocale, useI18n } from "locales/client";
import { useQuery } from "@tanstack/react-query";
import { ExerciseAttributeNameEnum, ExerciseAttributeValueEnum } from "@prisma/client";

import { getAttributeValueLabel } from "@/shared/lib/attribute-value-translation";
import { paths } from "@/shared/constants/paths";
import { StatisticsTimeframe } from "@/shared/constants/statistics";
import { ExerciseVideoModal } from "@/features/workout-builder/ui/exercise-video-modal";
import { WorkoutBuilderExerciseWithAttributes } from "@/features/workout-builder/types";
import { EQUIPMENT_CONFIG } from "@/features/workout-builder/model/equipment-config";
import { WeightProgressionChart } from "@/features/statistics/components/WeightProgressionChart";
import { VolumeChart } from "@/features/statistics/components/VolumeChart";
import { TimeframeSelector } from "@/features/statistics/components/TimeframeSelector";
import { OneRepMaxChart } from "@/features/statistics/components/OneRepMaxChart";
import { ExerciseCharts } from "@/features/statistics/components/ExerciseStatisticsTab";
import { useSession } from "@/features/auth/lib/auth-client";
import { ExerciseWithAttributes } from "@/entities/exercise/types/exercise.types";
import { getExerciseAttributesValueOf } from "@/entities/exercise/shared/muscles";
import { SimpleSelect, SelectOption } from "@/components/ui/simple-select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ExerciseListSkeleton } from "@/components/ui/page-skeletons";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

// API service for fetching exercises
const fetchExercises = async (params: { page?: number; limit?: number; search?: string; muscle?: string; equipment?: string }) => {
  const searchParams = new URLSearchParams();
  if (params.page) searchParams.append("page", params.page.toString());
  if (params.limit) searchParams.append("limit", params.limit.toString());
  if (params.search) searchParams.append("search", params.search);
  if (params.muscle && params.muscle !== "ALL") searchParams.append("muscle", params.muscle);
  if (params.equipment && params.equipment !== "ALL") searchParams.append("equipment", params.equipment);

  const response = await fetch(`/api/exercises/all?${searchParams}`);
  if (!response.ok) {
    throw new Error("Failed to fetch exercises");
  }
  return response.json();
};

// Available muscle groups - will be translated dynamically
const MUSCLE_GROUPS = [
  { value: "CHEST", labelKey: "workout_builder.muscles.chest" },
  { value: "BACK", labelKey: "workout_builder.muscles.back" },
  { value: "SHOULDERS", labelKey: "workout_builder.muscles.shoulders" },
  { value: "BICEPS", labelKey: "workout_builder.muscles.biceps" },
  { value: "TRICEPS", labelKey: "workout_builder.muscles.triceps" },
  { value: "QUADRICEPS", labelKey: "workout_builder.muscles.quadriceps" },
  { value: "HAMSTRINGS", labelKey: "workout_builder.muscles.hamstrings" },
  { value: "ABDOMINALS", labelKey: "workout_builder.muscles.abdominals" },
  { value: "OBLIQUES", labelKey: "workout_builder.muscles.obliques" },
  { value: "GLUTES", labelKey: "workout_builder.muscles.glutes" },
  { value: "CALVES", labelKey: "workout_builder.muscles.calves" },
  { value: "FOREARMS", labelKey: "workout_builder.muscles.forearms" },
  { value: "TRAPS", labelKey: "workout_builder.muscles.traps" },
  { value: "ADDUCTORS", labelKey: "workout_builder.muscles.adductors" },
  { value: "ABDUCTORS", labelKey: "workout_builder.muscles.abductors" },
];

// Exercise Selection Modal Component
const ExerciseSelectionModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSelectExercise: (exercise: ExerciseWithAttributes) => void;
}> = ({ isOpen, onClose, onSelectExercise }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEquipment, setSelectedEquipment] = useState<string>("ALL");
  const [selectedMuscle, setSelectedMuscle] = useState<string>("ALL");
  const t = useI18n();

  // Prepare equipment options
  const equipmentOptions: SelectOption[] = [
    { value: "ALL", label: t("statistics.all_equipment") },
    ...EQUIPMENT_CONFIG.map((equipment) => ({
      value: equipment.value,
      label: getAttributeValueLabel(equipment.value as ExerciseAttributeValueEnum, t),
    })),
  ];

  // Prepare muscle options
  const muscleOptions: SelectOption[] = [
    { value: "ALL", label: t("statistics.all_muscles") },
    ...MUSCLE_GROUPS.map((muscle) => ({
      value: muscle.value,
      label: getAttributeValueLabel(muscle.value as ExerciseAttributeValueEnum, t),
    })),
  ];

  // Debounced search
  const debouncedSearch = useMemo(
    () =>
      debounce((query: string) => {
        setSearchQuery(query);
      }, 300),
    [],
  );

  const {
    data: exercisesData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["exercises", searchQuery, selectedEquipment, selectedMuscle],
    queryFn: () =>
      fetchExercises({
        page: 1,
        limit: 50,
        search: searchQuery || undefined,
        muscle: selectedMuscle,
        equipment: selectedEquipment,
      }),
    enabled: isOpen,
  });

  const exercises = exercisesData?.data || [];

  const handleSearch = useCallback(
    (query: string) => {
      debouncedSearch(query);
    },
    [debouncedSearch],
  );

  const handleExerciseSelect = (exercise: ExerciseWithAttributes) => {
    onSelectExercise(exercise);
    onClose();
  };

  return (
    <Dialog
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      open={isOpen}
    >
      <DialogContent className="flex max-h-[86dvh] max-w-2xl flex-col gap-0 overflow-hidden p-0 sm:p-0">
        <DialogHeader className="shrink-0 border-b border-black/[0.06] px-6 py-5 pr-14 dark:border-white/[0.08] sm:px-7">
          <DialogTitle>{t("statistics.select_exercise")}</DialogTitle>
        </DialogHeader>

        {/* Filters */}
        <div className="grid shrink-0 grid-cols-1 gap-3 border-b border-black/[0.06] px-6 py-4 dark:border-white/[0.08] sm:grid-cols-2 sm:px-7">
          <SimpleSelect
            aria-label="Filter by equipment"
            className="w-full"
            onValueChange={setSelectedEquipment}
            options={equipmentOptions}
            value={selectedEquipment}
          />

          <SimpleSelect
            aria-label="Filter by muscle group"
            className="w-full"
            onValueChange={setSelectedMuscle}
            options={muscleOptions}
            value={selectedMuscle}
          />

          <div className="sm:col-span-2">
            <Input
              aria-label={t("statistics.search_exercises")}
              iconLeft={<Search className="h-4 w-4" />}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder={t("statistics.search_exercises")}
              type="search"
            />
          </div>
        </div>

        {/* Exercise List */}
        <ScrollArea className="min-h-0 flex-1" viewportClassName="max-h-[calc(86dvh-236px)] px-6 py-5 sm:px-7">
          {isLoading && <ExerciseListSkeleton rows={5} />}

          {error && (
            <div className="py-8 text-center">
              <p className="text-sm font-medium text-red-600 dark:text-red-400">{t("statistics.error_loading_exercises")}</p>
            </div>
          )}

          {!isLoading && exercises.length === 0 && (
            <div className="py-10 text-center">
              <p className="text-sm text-[#5C6670] dark:text-[#8E98A3]">{t("statistics.no_exercises_found")}</p>
            </div>
          )}

          {exercises.length > 0 && (
            <div className="divide-y divide-black/[0.06] overflow-hidden rounded-2xl border border-black/[0.06] dark:divide-white/[0.07] dark:border-white/[0.08]">
              {exercises.map((exercise: ExerciseWithAttributes) => {
                const primaryMuscles = getExerciseAttributesValueOf(exercise, ExerciseAttributeNameEnum.PRIMARY_MUSCLE);
                const primaryMuscleLabel = primaryMuscles.map((muscle) => getAttributeValueLabel(muscle, t)).join(", ");

                return (
                  <button
                    className="flex w-full items-center gap-3.5 bg-white px-3.5 py-3 text-left transition-colors hover:bg-[#F2F4F7] dark:bg-[#121417] dark:hover:bg-white/[0.05]"
                    key={exercise.id}
                    onClick={() => handleExerciseSelect(exercise)}
                    type="button"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-black/[0.06] bg-[#F2F4F7] dark:border-white/[0.08] dark:bg-black">
                      {exercise.fullVideoImageUrl && (
                        <Image
                          alt={exercise.name || ""}
                          className="h-full w-full scale-125 object-cover"
                          height={48}
                          src={exercise.fullVideoImageUrl}
                          width={48}
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="truncate text-sm font-semibold text-[#111518] dark:text-white">{exercise.name}</h4>
                      <p className="truncate text-xs text-[#5C6670] dark:text-[#8E98A3]">{primaryMuscleLabel}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export const ExercisesBrowser = () => {
  const [selectedExercise, setSelectedExercise] = useState<ExerciseWithAttributes | null>(null);
  const [showExerciseModal, setShowExerciseModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalDismissed, setAuthModalDismissed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState<StatisticsTimeframe>("8weeks");
  const { data: session, isPending: isSessionPending } = useSession();
  const locale = useCurrentLocale();
  const t = useI18n();

  const isAuthenticated = Boolean(session?.user);
  const statisticsRedirect = encodeURIComponent(`/${locale}/statistics`);
  const signInHref = `/${locale}/${paths.signIn}?redirect=${statisticsRedirect}`;
  const signUpHref = `/${locale}/${paths.signUp}?redirect=${statisticsRedirect}`;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Show sign-in blocker modal automatically when an unauthenticated visitor lands on Statistics
  useEffect(() => {
    if (!mounted) return;
    if (!isSessionPending && !isAuthenticated && !authModalDismissed) {
      setShowAuthModal(true);
    }
    if (isAuthenticated) {
      setShowAuthModal(false);
    }
  }, [mounted, isSessionPending, isAuthenticated, authModalDismissed]);

  const handleExerciseSelect = (exercise: ExerciseWithAttributes) => {
    setSelectedExercise(exercise);
  };

  const openExerciseSelection = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    setShowExerciseModal(true);
  };

  const openVideoModal = () => {
    setShowVideoModal(true);
  };

  const handleAuthModalOpenChange = (open: boolean) => {
    setShowAuthModal(open);
    if (!open) {
      setAuthModalDismissed(true);
    }
  };

  const handleAuthRequired = useCallback(() => {
    setAuthModalDismissed(false);
    setShowAuthModal(true);
  }, []);

  const getExerciseEquipment = (exercise: ExerciseWithAttributes) => {
    const equipments = getExerciseAttributesValueOf(exercise, ExerciseAttributeNameEnum.EQUIPMENT);
    return equipments.map((equipment) => getAttributeValueLabel(equipment, t));
  };

  const getExercisePrimaryMuscles = (exercise: ExerciseWithAttributes) => {
    const primaryMuscles = getExerciseAttributesValueOf(exercise, ExerciseAttributeNameEnum.PRIMARY_MUSCLE);
    return primaryMuscles.map((muscle) => getAttributeValueLabel(muscle, t));
  };

  // Convert exercise to workout builder format
  const convertToWorkoutBuilderFormat = (exercise: ExerciseWithAttributes): WorkoutBuilderExerciseWithAttributes => {
    // Convert attributes to the expected format
    const convertedAttributes = exercise.attributes.map((attr) => ({
      id: attr.id || "",
      exerciseId: exercise.id,
      attributeNameId: "",
      attributeValueId: "",
      createdAt: new Date(),
      updatedAt: new Date(),
      attributeName: {
        id: "",
        name: typeof attr.attributeName === "string" ? attr.attributeName : attr.attributeName.name,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      attributeValue: {
        id: "",
        value: typeof attr.attributeValue === "string" ? attr.attributeValue : attr.attributeValue.value,
        createdAt: new Date(),
        updatedAt: new Date(),
        attributeNameId: "",
      },
    }));

    return {
      id: exercise.id,
      name: exercise.name,
      nameEn: exercise.nameEn || null,
      description: exercise.description,
      descriptionEn: exercise.descriptionEn || null,
      fullVideoUrl: exercise.fullVideoUrl || null,
      fullVideoImageUrl: exercise.fullVideoImageUrl || null,
      introduction: null,
      introductionEn: null,
      order: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      attributes: convertedAttributes,
    };
  };

  return (
    <>
      <div>
        <div className="mx-auto w-full space-y-5">
          {/* Action + Timeframe Control Bar (SmartGym / Apple HIG) */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[22px] border border-black/[0.06] bg-white p-3.5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:p-4">
            <button
              className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#1B7A5E] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#15634C] active:scale-[0.98] dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B]"
              onClick={openExerciseSelection}
              type="button"
            >
              {selectedExercise ? selectedExercise.name : t("statistics.select_exercise")}
            </button>

            <TimeframeSelector onSelect={setSelectedTimeframe} selected={selectedTimeframe} />
          </div>

          {/* Calm inline sign-in prompt if guest dismissed the blocker modal */}
          {mounted && !isSessionPending && !isAuthenticated && (
            <div className="flex flex-col items-start justify-between gap-3 rounded-[22px] border border-black/[0.06] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black/[0.05] text-[#5C6670] dark:bg-white/[0.07] dark:text-[#8E98A3]">
                  <Lock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#111518] dark:text-white">Sign in to view your exercise statistics</p>
                  <p className="text-xs text-[#5C6670] dark:text-[#8E98A3]">
                    Your weight progression, estimated 1RM, and weekly volume sync with your account.
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Button asChild size="small" variant="secondary">
                  <Link className="!no-underline" href={signUpHref}>
                    {t("commons.signup")}
                  </Link>
                </Button>
                <Button asChild size="small">
                  <Link className="!no-underline" href={signInHref}>
                    {t("commons.login")}
                  </Link>
                </Button>
              </div>
            </div>
          )}

          {/* Selected Exercise Info */}
          {selectedExercise && isAuthenticated && (
            <div className="rounded-[24px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-[#111518] dark:text-white">{selectedExercise.name}</h2>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#5C6670] dark:text-[#8E98A3]">
                    {getExercisePrimaryMuscles(selectedExercise).length > 0 && (
                      <span className="rounded-full bg-[#1B7A5E]/[0.12] px-2.5 py-1 font-semibold text-[#1B7A5E] dark:bg-[#22A07B]/[0.18] dark:text-[#22A07B]">
                        {getExercisePrimaryMuscles(selectedExercise).join(", ")}
                      </span>
                    )}
                    {getExerciseEquipment(selectedExercise).length > 0 && (
                      <span className="rounded-full bg-[#F2F4F7] px-2.5 py-1 font-medium text-[#111518] dark:bg-black dark:text-[#F3F5F7]">
                        {getExerciseEquipment(selectedExercise).join(", ")}
                      </span>
                    )}
                  </div>
                </div>

                {selectedExercise.fullVideoImageUrl && (
                  <button
                    className="overflow-hidden rounded-2xl border border-black/[0.08] dark:border-white/[0.08]"
                    onClick={openVideoModal}
                    type="button"
                  >
                    <Image
                      alt={selectedExercise.name}
                      className="h-16 w-24 object-cover"
                      height={64}
                      src={selectedExercise.fullVideoImageUrl}
                      width={96}
                    />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Stats Charts */}
          <div className="space-y-4">
            {selectedExercise && isAuthenticated ? (
              <ExerciseCharts
                enabled={isAuthenticated}
                exerciseId={selectedExercise.id}
                onAuthRequired={handleAuthRequired}
                timeframe={selectedTimeframe}
              />
            ) : (
              <div className="flex flex-col gap-y-4">
                <WeightProgressionChart data={[]} height={260} unit="kg" />
                <OneRepMaxChart data={[]} formula="Lombardi" formulaDescription="Classic 1RM estimation formula" height={260} unit="kg" />
                <VolumeChart data={[]} height={260} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Apple HIG Sign-In Blocker Modal */}
      <Dialog onOpenChange={handleAuthModalOpenChange} open={showAuthModal}>
        <DialogContent className="max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Sign in to view statistics</DialogTitle>
            <DialogDescription>
              Create a free account or sign in to track your weight progression, estimated 1RM, and weekly volume across workouts.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-2 pt-1">
            <Button asChild autoFocus className="w-full" size="large">
              <Link className="!no-underline" href={signInHref}>
                {t("commons.login")}
              </Link>
            </Button>
            <Button asChild className="w-full" size="large" variant="secondary">
              <Link className="!no-underline" href={signUpHref}>
                {t("register_title")}
              </Link>
            </Button>
            <Link
              className="mt-1 py-1.5 text-center text-xs font-medium text-[#5C6670] transition-colors hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-white !no-underline"
              href={`/${locale}`}
            >
              Back to workouts
            </Link>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modals - Outside the main container */}
      <ExerciseSelectionModal
        isOpen={showExerciseModal}
        onClose={() => setShowExerciseModal(false)}
        onSelectExercise={handleExerciseSelect}
      />

      {selectedExercise && (
        <ExerciseVideoModal
          exercise={convertToWorkoutBuilderFormat(selectedExercise)}
          onOpenChange={setShowVideoModal}
          open={showVideoModal}
        />
      )}
    </>
  );
};
