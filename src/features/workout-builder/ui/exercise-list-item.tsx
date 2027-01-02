import React, { useCallback, useState } from "react";
import Image from "next/image";
import { Play, Shuffle, Trash2, GripVertical, Loader2, BarChart3 } from "lucide-react";
import { useCurrentLocale, useI18n } from "locales/client";
import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";

import { ExerciseVideoModal } from "./exercise-video-modal";

import type { ExerciseWithAttributes } from "../types";

import useBoolean from "@/shared/hooks/useBoolean";
import { Button } from "@/components/ui/button";

/**
 * Lightweight overlay shown inside DragOverlay while dragging.
 * No drag hooks, no interactivity — pure visual clone.
 */
export function ExerciseListItemOverlay({ exercise, muscle }: { exercise: ExerciseWithAttributes; muscle: string }) {
  const t = useI18n();
  const locale = useCurrentLocale();
  const exerciseName = locale === "fr" ? exercise.name : exercise.nameEn;
  const muscleTitle = t(("workout_builder.muscles." + muscle.toLowerCase()) as keyof typeof t);

  return (
    <div
      className="flex items-center gap-2.5 sm:gap-3 rounded-2xl border border-[#1B7A5E]/40 bg-white p-3 shadow-xl select-none dark:border-[#22A07B]/50 dark:bg-[#15181C]"
      style={{ scale: "1.02", opacity: 0.96 }}
    >
      <GripVertical className="h-4 w-4 sm:h-5 sm:w-5 text-[#1B7A5E] dark:text-[#22A07B]" />
      {exercise.fullVideoImageUrl && (
        <div className="relative h-9 w-12 shrink-0 overflow-hidden rounded-lg border border-black/[0.06] bg-[#F2F4F7] dark:border-white/[0.08] dark:bg-black">
          <Image
            alt={exerciseName ?? ""}
            className="h-full w-full object-cover"
            height={36}
            loading="lazy"
            src={exercise.fullVideoImageUrl}
            width={48}
          />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <span className="block truncate text-sm font-semibold text-[#111518] dark:text-white">{exerciseName}</span>
        <span className="text-[11px] font-medium text-[#5C6670] dark:text-[#8E98A3]">{muscleTitle}</span>
      </div>
    </div>
  );
}

interface ExerciseListItemProps {
  exercise: ExerciseWithAttributes;
  muscle: string;
  onShuffle: (exerciseId: string, muscle: string) => void;
  onPick: (exerciseId: string) => void;
  onDelete: (exerciseId: string, muscle: string) => void;
  isShuffling?: boolean;
  isActive?: boolean;
  onShuffleFeedback?: () => void;
  onDeleteFeedback?: () => void;
}

export const ExerciseListItem = React.memo(function ExerciseListItem({
  exercise,
  muscle,
  onShuffle,
  onDelete,
  isShuffling,
  isActive,
  onShuffleFeedback,
  onDeleteFeedback,
}: Omit<ExerciseListItemProps, "onPick">) {
  const t = useI18n();
  const locale = useCurrentLocale();
  const playVideo = useBoolean();
  const [modalTab, setModalTab] = useState<"video" | "statistics">("video");

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: exercise.id,
    transition: {
      duration: 200,
      easing: "cubic-bezier(0.25, 1, 0.5, 1)",
    },
  });

  // When this item is being dragged, it becomes a ghost placeholder
  const isGhost = isDragging;

  const exerciseName = locale === "fr" ? exercise.name : exercise.nameEn;
  const muscleTitle = t(("workout_builder.muscles." + muscle.toLowerCase()) as keyof typeof t);

  const handleShuffle = useCallback(() => {
    onShuffleFeedback?.();
    onShuffle(exercise.id, muscle);
  }, [onShuffle, exercise.id, muscle, onShuffleFeedback]);

  const handleDelete = useCallback(() => {
    onDeleteFeedback?.();
    onDelete(exercise.id, muscle);
  }, [onDelete, exercise.id, muscle, onDeleteFeedback]);

  return (
    <div
      className={`border-b select-none transition-colors duration-150 ${
        isGhost
          ? "rounded-xl border-dashed border-[#1B7A5E]/40 bg-[#1B7A5E]/5 dark:border-[#22A07B]/40 dark:bg-[#22A07B]/10"
          : "flex items-center gap-2.5 sm:gap-3 border-black/[0.06] bg-white dark:border-white/[0.07] dark:bg-[#15181C]"
      } px-3 py-3 sm:px-4`}
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isGhost ? 0 : 1,
        userSelect: "none",
        WebkitUserSelect: "none",
        MozUserSelect: "none",
        msUserSelect: "none",
      }}
    >
      {isGhost ? (
        <div className="h-6 sm:h-8" />
      ) : (
        <>
          <div
            className="cursor-grab active:cursor-grabbing touch-none select-none p-1.5 -m-1 rounded-lg hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
            style={{ touchAction: "none" }}
            {...attributes}
            {...listeners}
          >
            <GripVertical className="h-4 w-4 sm:h-5 sm:w-5 text-slate-400 transition-colors group-hover:text-slate-500" />
          </div>

          {exercise.fullVideoImageUrl && (
            <button
              aria-label={`Watch ${exerciseName} preview`}
              className="group relative h-10 w-14 shrink-0 overflow-hidden rounded-lg border border-black/[0.06] bg-[#F2F4F7] dark:border-white/[0.08] dark:bg-black"
              onClick={() => { setModalTab("video"); playVideo.setTrue(); }}
              type="button"
            >
              <Image
                alt={exerciseName ?? ""}
                className="h-full w-full object-cover"
                height={40}
                loading="lazy"
                src={exercise.fullVideoImageUrl}
                width={56}
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <Play className="h-3.5 w-3.5 fill-current text-white" />
              </div>
            </button>
          )}

          <div className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-[#111518] dark:text-white">{exerciseName}</span>
            <span className="mt-0.5 inline-block rounded-full bg-[#F2F4F7] px-2 py-0.5 text-[11px] font-medium text-[#5C6670] dark:bg-white/[0.07] dark:text-[#8E98A3]">
              {muscleTitle}
            </span>
          </div>

          <Button
            className="p-2 sm:p-2 min-h-[44px] min-w-[44px] sm:min-h-min sm:min-w-min touch-manipulation"
            disabled={isShuffling}
            onClick={handleShuffle}
            size="small"
            variant="outline"
          >
            {isShuffling ? <Loader2 className="h-4 w-4 sm:h-3.5 sm:w-3.5 animate-spin" /> : <Shuffle className="h-4 w-4 sm:h-3.5 sm:w-3.5" />}
            <span className="hidden sm:inline ml-1">{t("workout_builder.exercise.shuffle")}</span>
          </Button>

          <button
            aria-label="Exercise statistics"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#5C6670] transition-colors hover:bg-[#1B7A5E]/10 hover:text-[#1B7A5E] dark:text-[#8E98A3] dark:hover:bg-[#22A07B]/15 dark:hover:text-[#22A07B]"
            onClick={() => { setModalTab("statistics"); playVideo.setTrue(); }}
            type="button"
          >
            <BarChart3 className="h-4 w-4" />
          </button>

          <button
            aria-label="Remove exercise"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#5C6670] transition-colors hover:bg-red-500/10 hover:text-red-500 dark:text-[#8E98A3] dark:hover:text-red-400"
            onClick={handleDelete}
            type="button"
          >
            <Trash2 className="h-4 w-4" />
          </button>

          {exercise.fullVideoUrl && <ExerciseVideoModal defaultTab={modalTab} exercise={exercise} onOpenChange={playVideo.toggle} open={playVideo.value} />}
        </>
      )}
    </div>
  );
});
