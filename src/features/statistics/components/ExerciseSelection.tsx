"use client";

import React, { useState, useCallback } from "react";
import Image from "next/image";
import { Search, BarChart3 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { ExerciseAttributeNameEnum } from "@prisma/client";

import { ExerciseVideoModal } from "@/features/workout-builder/ui/exercise-video-modal";
import { ExerciseWithAttributes } from "@/entities/exercise/types/exercise.types";
import { getExerciseAttributesValueOf, getPrimaryMuscle } from "@/entities/exercise/shared/muscles";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const exerciseService = {
  async getAllExercises(params: { page?: number; limit?: number; search?: string; muscle?: string }) {
    // This would be replaced with actual API call
    const response = await fetch(`/api/exercises/all?${new URLSearchParams(params as any)}`);
    return response.json();
  },
};

interface ExerciseSelectionProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectExercise: (exercise: ExerciseWithAttributes) => void;
}

const MUSCLES = ["CHEST", "BACK", "SHOULDERS", "BICEPS", "TRICEPS", "LEGS", "ABDOMINALS"];

export const ExerciseSelection: React.FC<ExerciseSelectionProps> = ({ open, onOpenChange, onSelectExercise }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMuscle, setSelectedMuscle] = useState<string | undefined>();
  const [selectedExercise, setSelectedExercise] = useState<ExerciseWithAttributes | null>(null);
  const [showVideoModal, setShowVideoModal] = useState(false);

  const { data, isLoading, error } = useQuery({
    queryKey: ["exercises", "all", searchQuery, selectedMuscle],
    queryFn: () =>
      exerciseService.getAllExercises({
        limit: 50,
        search: searchQuery || undefined,
        muscle: selectedMuscle,
      }),
    enabled: open,
  });

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleMuscleSelect = useCallback(
    (muscle: string) => {
      setSelectedMuscle(muscle === selectedMuscle ? undefined : muscle);
    },
    [selectedMuscle],
  );

  const handleExercisePress = useCallback((exercise: ExerciseWithAttributes) => {
    setSelectedExercise(exercise);
    setShowVideoModal(true);
  }, []);

  const handleSelectForStats = useCallback(
    (exercise: ExerciseWithAttributes) => {
      onSelectExercise(exercise);
      onOpenChange(false);
    },
    [onSelectExercise, onOpenChange],
  );

  const renderExerciseItem = useCallback(
    (exercise: ExerciseWithAttributes) => {
      const primaryMuscle = getPrimaryMuscle(exercise.attributes);

      return (
        <div
          className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700"
          key={exercise.id}
        >
          <div className="flex-1 flex items-center gap-4 cursor-pointer" onClick={() => handleExercisePress(exercise)}>
            {exercise.fullVideoImageUrl && (
              <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-700">
                <Image alt={exercise.name} className="object-cover" fill src={exercise.fullVideoImageUrl} />
              </div>
            )}
            <div className="flex-1">
              <h3 className="font-medium text-slate-900 dark:text-slate-100 mb-1">{exercise.name}</h3>
              {primaryMuscle && (
                <Badge className="text-xs" variant="success">
                  {getExerciseAttributesValueOf(exercise, ExerciseAttributeNameEnum.PRIMARY_MUSCLE)}
                </Badge>
              )}
            </div>
          </div>

          <Button className="shrink-0" onClick={() => handleSelectForStats(exercise)} size="small" variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Voir les stats
          </Button>
        </div>
      );
    },
    [handleExercisePress, handleSelectForStats],
  );

  const renderMuscleFilters = useCallback(
    () => (
      <div className="flex flex-wrap gap-2">
        {MUSCLES.map((muscle) => (
          <button
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              selectedMuscle === muscle
                ? "bg-[#1B7A5E] text-white dark:bg-[#22A07B] dark:text-[#05130e]"
                : "bg-[#F2F4F7] text-[#5C6670] hover:bg-black/[0.07] hover:text-[#111518] dark:bg-black dark:text-[#8E98A3] dark:hover:bg-white/[0.09] dark:hover:text-white"
            }`}
            key={muscle}
            onClick={() => handleMuscleSelect(muscle)}
            type="button"
          >
            {muscle}
          </button>
        ))}
      </div>
    ),
    [selectedMuscle, handleMuscleSelect],
  );

  const renderContent = useCallback(() => {
    if (isLoading) {
      return (
        <div className="space-y-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div className="flex items-center gap-4" key={i}>
              <Skeleton className="w-16 h-16 rounded-lg" />
              <div className="flex-1">
                <Skeleton className="h-4 w-48 mb-2" />
                <Skeleton className="h-3 w-24" />
              </div>
              <Skeleton className="h-8 w-24" />
            </div>
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-8">
          <p className="text-red-500">Erreur lors du chargement des exercices</p>
        </div>
      );
    }

    if (!data?.data || data.data.length === 0) {
      return (
        <div className="text-center py-8">
          <p className="text-slate-500">Aucun exercice trouvé</p>
        </div>
      );
    }

    return <div className="space-y-4">{data.data.map(renderExerciseItem)}</div>;
  }, [isLoading, error, data, renderExerciseItem]);

  return (
    <>
      <Dialog onOpenChange={onOpenChange} open={open}>
        <DialogContent className="flex max-h-[84dvh] max-w-2xl flex-col gap-0 overflow-hidden p-0 sm:p-0">
          <DialogHeader className="shrink-0 border-b border-black/[0.06] px-6 py-5 pr-14 dark:border-white/[0.08] sm:px-7">
            <DialogTitle className="text-xl font-bold">Sélectionner un exercice</DialogTitle>
          </DialogHeader>

          <div className="shrink-0 space-y-4 border-b border-black/[0.06] px-6 py-4 dark:border-white/[0.08] sm:px-7">
            <Input
              iconLeft={<Search className="h-4 w-4" />}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Rechercher un exercice..."
              type="search"
              value={searchQuery}
            />

            {renderMuscleFilters()}
          </div>

          <ScrollArea className="min-h-0 flex-1" viewportClassName="max-h-[calc(84dvh-216px)] px-6 py-5 sm:px-7">
            {renderContent()}
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {selectedExercise && <ExerciseVideoModal exercise={selectedExercise} onOpenChange={setShowVideoModal} open={showVideoModal} />}
    </>
  );
};
