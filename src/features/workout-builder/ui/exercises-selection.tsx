import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { Loader2, Plus } from "lucide-react";
import { useI18n } from "locales/client";
import { arrayMove, SortableContext } from "@dnd-kit/sortable";
import { restrictToVerticalAxis, restrictToParentElement } from "@dnd-kit/modifiers";
import {
  DndContext,
  DragOverlay,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverEvent,
  MouseSensor,
} from "@dnd-kit/core";

import { useWorkoutStepper } from "../hooks/use-workout-stepper";
import { ExerciseListItem, ExerciseListItemOverlay } from "./exercise-list-item";

import type { ExerciseWithAttributes } from "../types";

import { useDragFeedback } from "@/shared/hooks/use-drag-feedback";

interface ExercisesSelectionProps {
  isLoading: boolean;
  exercisesByMuscle: { muscle: string; exercises: ExerciseWithAttributes[] }[];
  error: any;
  onShuffle: (exerciseId: string, muscle: string) => void;
  onPick: (exerciseId: string) => void;
  onDelete: (exerciseId: string, muscle: string) => void;
  onAdd: () => void;
  shufflingExerciseId?: string | null;
}

export const ExercisesSelection = ({
  isLoading,
  exercisesByMuscle,
  error,
  onShuffle,
  onPick: _todo,
  onDelete,
  onAdd,
  shufflingExerciseId,
}: ExercisesSelectionProps) => {
  const t = useI18n();
  const [flatExercises, setFlatExercises] = useState<{ id: string; muscle: string; exercise: ExerciseWithAttributes }[]>([]);
  const { setExercisesOrder, exercisesOrder } = useWorkoutStepper();
  const feedback = useDragFeedback();
  const [activeId, setActiveId] = useState<string | null>(null);
  const isMobile = useRef(typeof window !== "undefined" && window.innerWidth < 640);
  const modifiers = isMobile.current ? [restrictToVerticalAxis] : [restrictToVerticalAxis, restrictToParentElement];

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 0,
      },
    }),
    useSensor(MouseSensor, {
      activationConstraint: {
        delay: 0,
        distance: 0,
      },
    }),
  );

  const sortableItems = useMemo(() => flatExercises.map((item) => item.id), [flatExercises]);

  const flatExercisesComputed = useMemo(() => {
    if (exercisesByMuscle.length === 0) return [];

    const flat = exercisesByMuscle.flatMap((group) =>
      group.exercises.map((exercise) => ({
        id: exercise.id,
        muscle: group.muscle,
        exercise,
      })),
    );

    if (exercisesOrder.length === 0) return flat;

    const exerciseMap = new Map(flat.map((item) => [item.id, item]));
    const orderedFlat = exercisesOrder.map((id) => exerciseMap.get(id)).filter(Boolean) as typeof flat;
    const newExercises = flat.filter((item) => !exercisesOrder.includes(item.id));

    return [...orderedFlat, ...newExercises];
  }, [exercisesByMuscle, exercisesOrder]);

  useEffect(() => {
    setFlatExercises(flatExercisesComputed);
  }, [flatExercisesComputed]);

  const handleDragStart = useCallback(
    (_event: DragStartEvent) => {
      setActiveId(_event.active.id as string);
      feedback.onPickUp();
    },
    [feedback],
  );

  const handleDragOver = useCallback(
    (event: DragOverEvent) => {
      feedback.onCrossItem(event.over?.id as string | null);
    },
    [feedback],
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      setActiveId(null);
      feedback.onPlace();
      if (active.id !== over?.id) {
        setFlatExercises((items) => {
          const oldIndex = items.findIndex((item) => item.id === active.id);
          const newIndex = items.findIndex((item) => item.id === over?.id);
          const newOrder = arrayMove(items, oldIndex, newIndex);
          setExercisesOrder(newOrder.map((item) => item.id));
          return newOrder;
        });
      }
    },
    [setExercisesOrder, feedback],
  );

  const handleDragCancel = useCallback(() => {
    setActiveId(null);
  }, []);

  const activeItem = useMemo(() => flatExercises.find((item) => item.id === activeId), [flatExercises, activeId]);

  if (isLoading) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center py-12">
        <div className="text-center">
          <Loader2 className="mx-auto h-7 w-7 animate-spin text-[#1B7A5E] dark:text-[#22A07B]" />
          <p className="mt-3 text-sm text-[#5C6670] dark:text-[#8E98A3]">{t("workout_builder.loading.exercises")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      {flatExercises.length > 0 ? (
        <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-[22px] border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.07] dark:bg-[#15181C] dark:shadow-none">
          <DndContext
            collisionDetection={closestCenter}
            modifiers={modifiers}
            onDragCancel={handleDragCancel}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDragStart={handleDragStart}
            sensors={sensors}
          >
            <SortableContext items={sortableItems}>
              <div>
                {flatExercises.map((item) => (
                  <ExerciseListItem
                    exercise={item.exercise}
                    isActive={activeId === item.id}
                    isShuffling={shufflingExerciseId === item.exercise.id}
                    key={item.id}
                    muscle={item.muscle}
                    onDelete={onDelete}
                    onDeleteFeedback={feedback.onDelete}
                    onShuffle={onShuffle}
                    onShuffleFeedback={feedback.onShuffle}
                  />
                ))}
              </div>
            </SortableContext>

            <DragOverlay dropAnimation={{ duration: 200, easing: "cubic-bezier(0.18, 0.67, 0.6, 1.22)" }}>
              {activeItem ? <ExerciseListItemOverlay exercise={activeItem.exercise} muscle={activeItem.muscle} /> : null}
            </DragOverlay>
          </DndContext>
          <div>
            <button
              className="flex min-h-[52px] w-full items-center gap-3 px-4 py-3.5 text-sm font-semibold text-[#1B7A5E] transition-colors hover:bg-[#1B7A5E]/[0.06] dark:text-[#22A07B] dark:hover:bg-[#22A07B]/[0.08]"
              onClick={onAdd}
              type="button"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1B7A5E] text-white dark:bg-[#22A07B] dark:text-[#06140f]">
                <Plus className="h-4 w-4" />
              </span>
              <span>{t("commons.add")}</span>
            </button>
          </div>
        </div>
      ) : error ? (
        <div className="flex flex-1 items-center justify-center px-4 py-10 text-center">
          <p className="text-red-600 dark:text-red-400">{t("workout_builder.error.loading_exercises")}</p>
        </div>
      ) : (
        <div className="flex flex-1 items-center justify-center px-4 py-10 text-center">
          <p className="max-w-md text-balance text-slate-600 dark:text-slate-400">{t("workout_builder.no_exercises_found")}</p>
        </div>
      )}

    </div>
  );
};
