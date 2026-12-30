"use client";

import Image from "next/image";
import { Check, Play } from "lucide-react";
import { useCurrentLocale, useI18n } from "locales/client";
import { ExerciseAttributeNameEnum } from "@prisma/client";

import type { ExerciseWithAttributes } from "../types";

import { getExerciseAttributesValueOf } from "@/entities/exercise/shared/muscles";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ExercisePickModalProps {
  exercise: ExerciseWithAttributes | null;
  muscle: string;
  isOpen: boolean;
  onClose: () => void;
  onConfirmPick: () => void;
}

export function ExercisePickModal({ exercise, muscle, isOpen, onClose, onConfirmPick }: ExercisePickModalProps) {
  const t = useI18n();
  const locale = useCurrentLocale();

  if (!exercise) return null;

  const exerciseName = locale === "fr" ? exercise.name : exercise.nameEn;
  const exerciseDescription = locale === "fr" ? exercise.description : exercise.descriptionEn;

  const equipmentAttributes = getExerciseAttributesValueOf(exercise, ExerciseAttributeNameEnum.EQUIPMENT);
  const typeAttributes = getExerciseAttributesValueOf(exercise, ExerciseAttributeNameEnum.TYPE);
  const mechanicsTypeValue = getExerciseAttributesValueOf(exercise, ExerciseAttributeNameEnum.MECHANICS_TYPE);

  const handleConfirm = () => {
    onConfirmPick();
    onClose();
  };

  return (
    <Dialog
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      open={isOpen}
    >
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{exerciseName}</DialogTitle>
          <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
            <span className="rounded-full bg-[#1B7A5E]/12 px-2.5 py-0.5 text-xs font-semibold text-[#1B7A5E] dark:bg-[#22A07B]/20 dark:text-[#22A07B]">
              {t(`workout_builder.muscles.${muscle.toLowerCase()}` as keyof typeof t)}
            </span>
            {mechanicsTypeValue?.map((value) => (
              <span
                className="rounded-full bg-[#F2F4F7] px-2.5 py-0.5 text-xs font-medium text-[#5C6670] dark:bg-black dark:text-[#8E98A3]"
                key={value}
              >
                {value.replace("_", " ")}
              </span>
            ))}
          </div>
        </DialogHeader>

        {exercise.fullVideoImageUrl && (
          <div className="relative h-48 overflow-hidden rounded-2xl border border-black/[0.06] bg-[#F2F4F7] dark:border-white/[0.08] dark:bg-black">
            <Image
              alt={exerciseName || "Exercise"}
              className="object-cover"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              src={exercise.fullVideoImageUrl}
            />
            {exercise.fullVideoUrl && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3.5 py-1.5 text-xs font-semibold text-[#111518] shadow-sm">
                  <Play className="h-3.5 w-3.5 fill-current" />
                  {t("workout_builder.exercise.watch_video")}
                </span>
              </div>
            )}
          </div>
        )}

        {exerciseDescription && (
          <div className="space-y-1">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5C6670] dark:text-[#8E98A3]">Description</h4>
            <p className="text-sm leading-relaxed text-[#5C6670] dark:text-[#9CA6B0]">{exerciseDescription}</p>
          </div>
        )}

        <div className="space-y-3">
          {equipmentAttributes.length > 0 && (
            <div className="space-y-1.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5C6670] dark:text-[#8E98A3]">Equipment</h4>
              <div className="flex flex-wrap gap-1.5">
                {equipmentAttributes.map((equipment, index) => (
                  <span
                    className="rounded-full border border-black/[0.08] bg-[#F2F4F7] px-2.5 py-0.5 text-xs font-medium text-[#111518] dark:border-white/[0.09] dark:bg-black dark:text-[#F5F7F9]"
                    key={index}
                  >
                    {equipment.replace("_", " ")}
                  </span>
                ))}
              </div>
            </div>
          )}

          {typeAttributes.length > 0 && (
            <div className="space-y-1.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5C6670] dark:text-[#8E98A3]">Exercise Types</h4>
              <div className="flex flex-wrap gap-1.5">
                {typeAttributes.map((type, index) => (
                  <span
                    className="rounded-full bg-[#1B7A5E]/12 px-2.5 py-0.5 text-xs font-semibold text-[#1B7A5E] dark:bg-[#22A07B]/20 dark:text-[#22A07B]"
                    key={index}
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button onClick={onClose} type="button" variant="secondary">
            Cancel
          </Button>
          <Button onClick={handleConfirm} type="button">
            <Check className="h-4 w-4" />
            Confirm Pick
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
