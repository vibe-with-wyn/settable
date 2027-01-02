"use client";

import { useBoolean } from "usehooks-ts";
import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp, Plus, Star } from "lucide-react";
import { useCurrentLocale, useI18n } from "locales/client";
import { useQuery } from "@tanstack/react-query";
import { ExerciseAttributeValueEnum } from "@prisma/client";

import { EQUIPMENT_CONFIG } from "../model/equipment-config";
import { useWorkoutBuilderStore } from "../model/workout-builder.store";
import { getExercisesByMuscleAction } from "../actions/get-exercises-by-muscle.action";

import type { ExerciseWithAttributes as FullExerciseWithAttributes } from "@/entities/exercise/types/exercise.types";

import { FavoriteButton } from "@/features/workout-builder/ui/favorite-button";
import { useFavoritesModal } from "@/features/workout-builder/hooks/use-favorites-modal";
import { ExerciseListSkeleton } from "@/components/ui/page-skeletons";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { SettableLogo } from "@/components/brand/SettableLogo";

interface AddExerciseModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedEquipment: ExerciseAttributeValueEnum[];
  /** Optional override when adding an exercise directly to an active workout session. */
  onSelectExercise?: (exercise: FullExerciseWithAttributes) => void;
}

interface ExerciseWithAttributes {
  id: string;
  name: string;
  nameEn: string;
  fullVideoImageUrl: string | null;
  attributes: Array<{
    attributeName: { name: string };
    attributeValue: { value: string };
  }>;
}

interface MuscleGroup {
  muscle: ExerciseAttributeValueEnum;
  exercises: ExerciseWithAttributes[];
}

export const AddExerciseModal = ({ isOpen, onClose, selectedEquipment, onSelectExercise }: AddExerciseModalProps) => {
  const t = useI18n();
  const locale = useCurrentLocale();
  const [expandedMuscle, setExpandedMuscle] = useState<string | null>(null);
  const { value: isFavoritesExpanded, setTrue: openFavorites, setFalse: closeFavorites } = useBoolean(false);

  const effectiveEquipment =
    selectedEquipment.length > 0 ? selectedEquipment : EQUIPMENT_CONFIG.map((item) => item.value);

  const { exercisesByMuscle, setExercisesByMuscle, setExercisesOrder, exercisesOrder } = useWorkoutBuilderStore();
  const { data: muscleGroups, isLoading } = useQuery({
    queryKey: ["exercises-by-muscle", effectiveEquipment],
    queryFn: async () => {
      const result = await getExercisesByMuscleAction({ equipment: effectiveEquipment });
      if (result?.serverError) {
        throw new Error(result.serverError);
      }
      return result?.data as MuscleGroup[];
    },
    enabled: isOpen && effectiveEquipment.length > 0,
  });

  const { favoriteExercises, isFavorite, handleToggleFavorite } = useFavoritesModal({
    isOpen,
    muscleGroups: muscleGroups || [],
  });

  const handleAddExercise = (exercise: ExerciseWithAttributes, muscle: ExerciseAttributeValueEnum) => {
    if (onSelectExercise) {
      onSelectExercise(exercise as unknown as FullExerciseWithAttributes);
      onClose();
      return;
    }
    const muscleGroupIndex = exercisesByMuscle.findIndex((group) => group.muscle === muscle);

    if (muscleGroupIndex === -1) {
      setExercisesByMuscle([...exercisesByMuscle, { muscle, exercises: [exercise] }]);
    } else {
      const existingExercises = exercisesByMuscle[muscleGroupIndex].exercises;
      const exerciseExists = existingExercises.some((ex: ExerciseWithAttributes) => ex.id === exercise.id);

      if (!exerciseExists) {
        const newExercisesByMuscle = [...exercisesByMuscle];
        newExercisesByMuscle[muscleGroupIndex] = {
          ...newExercisesByMuscle[muscleGroupIndex],
          exercises: [...newExercisesByMuscle[muscleGroupIndex].exercises, exercise],
        };
        setExercisesByMuscle(newExercisesByMuscle);
      }
    }

    const newExercisesOrder = exercisesOrder.includes(exercise.id) ? exercisesOrder : [...exercisesOrder, exercise.id];
    setExercisesOrder(newExercisesOrder);

    onClose();
  };

  const getMuscleLabel = (muscle: string) => {
    const muscleKey = muscle.toLowerCase();
    return t(("workout_builder.muscles." + muscleKey) as keyof typeof t);
  };

  return (
    <Dialog
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      open={isOpen}
    >
      <DialogContent className="flex max-h-[88dvh] max-w-2xl flex-col gap-0 overflow-hidden p-0 sm:p-0">
        {/* Clean Apple HIG / SmartGym OLED Header */}
        <DialogHeader className="shrink-0 border-b border-black/[0.06] px-6 py-5 pr-14 dark:border-white/[0.08] sm:px-7">
          <DialogTitle className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1B7A5E]/12 dark:bg-[#22A07B]/18">
              <SettableLogo className="h-5 w-5" size={20} />
            </span>
            <span>{t("workout_builder.addExercise")}</span>
          </DialogTitle>
        </DialogHeader>

        {/* Scrollable Content */}
        <ScrollArea
          className="min-h-0 flex-1 bg-[#F2F4F7]/60 dark:bg-black/45"
          viewportClassName="max-h-[calc(88dvh-152px)] p-5 sm:p-6"
        >
          {isLoading ? (
            <ExerciseListSkeleton rows={5} />
          ) : (
            <div className="space-y-3">
              {/* Favorites Section */}
              {favoriteExercises.length > 0 && (
                <div className="overflow-hidden rounded-2xl border border-amber-500/25 bg-white dark:border-amber-400/20 dark:bg-[#121417]">
                  <button
                    aria-controls="favorites-section"
                    aria-expanded={isFavoritesExpanded}
                    className="flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.04]"
                    onClick={() => (isFavoritesExpanded ? closeFavorites() : openFavorites())}
                    type="button"
                  >
                    <div className="flex items-center gap-2.5">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      <span className="font-display text-base font-bold text-[#111518] dark:text-white">{t("commons.favorites")}</span>
                      <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-amber-700 dark:text-amber-300">
                        {favoriteExercises.length}
                      </span>
                    </div>
                    {isFavoritesExpanded ? (
                      <ChevronUp className="h-4 w-4 text-[#5C6670] dark:text-[#8E98A3]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[#5C6670] dark:text-[#8E98A3]" />
                    )}
                  </button>

                  {isFavoritesExpanded && (
                    <div className="divide-y divide-black/[0.06] border-t border-black/[0.06] dark:divide-white/[0.07] dark:border-white/[0.07]" id="favorites-section">
                      {favoriteExercises.map((exercise) => (
                        <div
                          className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.04]"
                          key={exercise.id}
                        >
                          {exercise.fullVideoImageUrl && (
                            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-black/[0.06] bg-[#F2F4F7] dark:border-white/[0.08] dark:bg-black">
                              <Image
                                alt={exercise.nameEn || ""}
                                className="h-full w-full scale-[1.35] object-cover"
                                height={48}
                                loading="lazy"
                                src={exercise.fullVideoImageUrl}
                                width={48}
                              />
                            </div>
                          )}

                          <FavoriteButton
                            exerciseId={exercise.id}
                            isFavorite={isFavorite(exercise.id)}
                            onToggle={handleToggleFavorite}
                          />

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-[#111518] dark:text-white">
                              {locale === "fr" ? exercise.name : exercise.nameEn || exercise.name}
                            </p>
                          </div>

                          <Button
                            onClick={() => {
                              const { muscle, ...exerciseWithoutMuscle } = exercise;
                              handleAddExercise(exerciseWithoutMuscle as ExerciseWithAttributes, muscle);
                            }}
                            size="small"
                            type="button"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            <span>{t("commons.add")}</span>
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Muscle Groups */}
              {muscleGroups?.map((group) => (
                <div
                  className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#121417]"
                  key={group.muscle}
                >
                  <button
                    aria-controls={`muscle-${group.muscle}`}
                    aria-expanded={expandedMuscle === group.muscle}
                    className="flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.04]"
                    onClick={() => setExpandedMuscle(expandedMuscle === group.muscle ? null : group.muscle)}
                    type="button"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#1B7A5E] dark:bg-[#22A07B]" />
                      <span className="font-display text-base font-bold text-[#111518] dark:text-white">{getMuscleLabel(group.muscle)}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-full bg-[#1B7A5E]/12 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#1B7A5E] dark:bg-[#22A07B]/18 dark:text-[#22A07B]">
                        {group.exercises.length}
                      </span>
                      {expandedMuscle === group.muscle ? (
                        <ChevronUp className="h-4 w-4 text-[#5C6670] dark:text-[#8E98A3]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-[#5C6670] dark:text-[#8E98A3]" />
                      )}
                    </div>
                  </button>

                  {expandedMuscle === group.muscle && (
                    <div
                      className="divide-y divide-black/[0.06] border-t border-black/[0.06] dark:divide-white/[0.07] dark:border-white/[0.07]"
                      id={`muscle-${group.muscle}`}
                    >
                      {group.exercises.map((exercise) => (
                        <div
                          className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.04]"
                          key={exercise.id}
                        >
                          {exercise.fullVideoImageUrl && (
                            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-black/[0.06] bg-[#F2F4F7] dark:border-white/[0.08] dark:bg-black">
                              <Image
                                alt={exercise.nameEn || exercise.name}
                                className="h-full w-full scale-[1.35] object-cover"
                                height={48}
                                loading="lazy"
                                src={exercise.fullVideoImageUrl}
                                width={48}
                              />
                            </div>
                          )}

                          <FavoriteButton
                            exerciseId={exercise.id}
                            isFavorite={isFavorite(exercise.id)}
                            onToggle={handleToggleFavorite}
                          />

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-[#111518] dark:text-white">
                              {locale === "fr" ? exercise.name : exercise.nameEn || exercise.name}
                            </p>
                          </div>

                          <Button onClick={() => handleAddExercise(exercise, group.muscle)} size="small" type="button">
                            <Plus className="h-3.5 w-3.5" />
                            <span>{t("commons.add")}</span>
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        <DialogFooter className="shrink-0 border-t border-black/[0.06] px-6 py-4 dark:border-white/[0.08] sm:px-7">
          <Button className="w-full sm:w-auto" onClick={onClose} type="button" variant="secondary">
            {t("commons.close")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
