"use client";

import { AlertTriangle, Trash2 } from "lucide-react";
import { useI18n } from "locales/client";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface QuitWorkoutDialogProps {
  isOpen: boolean;
  onClose: VoidFunction;
  onQuitWithoutSave: VoidFunction;
  exercisesCompleted: number;
  totalExercises: number;
}

export function QuitWorkoutDialog({ isOpen, onClose, onQuitWithoutSave, exercisesCompleted, totalExercises }: QuitWorkoutDialogProps) {
  const t = useI18n();
  const progressRatio = totalExercises > 0 ? Math.min(1, exercisesCompleted / totalExercises) : 0;

  return (
    <Dialog
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      open={isOpen}
    >
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:bg-amber-400/15 dark:text-amber-400">
              <AlertTriangle className="h-5 w-5" />
            </span>
            <span>{t("workout_builder.session.quit_workout_title")}</span>
          </DialogTitle>
          <DialogDescription className="pt-1">{t("workout_builder.session.quit_warning")}</DialogDescription>
        </DialogHeader>

        {/* Progress Summary */}
        <div className="rounded-2xl border border-black/[0.06] bg-[#F2F4F7] p-4 dark:border-white/[0.08] dark:bg-black/70">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5C6670] dark:text-[#8E98A3]">{t("workout_builder.session.progress")}</span>
              <span className="font-display font-bold tabular-nums text-[#111518] dark:text-white">
                {exercisesCompleted} / {totalExercises}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.10]">
              <div
                className="h-full w-full origin-left rounded-full bg-[#1B7A5E] transition-transform duration-300 ease-out dark:bg-[#22A07B]"
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons — safe action emphasized per Modern Web Guidance */}
        <div className="flex flex-col gap-2.5 pt-1">
          <Button className="w-full" onClick={onClose} size="large" type="button">
            {t("workout_builder.session.continue_workout")}
          </Button>
          <Button
            className="w-full border border-red-500/25 bg-red-500/10 text-red-600 hover:bg-red-500/15 dark:border-red-400/25 dark:bg-red-500/12 dark:text-red-400 dark:hover:bg-red-500/20"
            onClick={onQuitWithoutSave}
            size="large"
            type="button"
            variant="ghost"
          >
            <Trash2 className="h-4 w-4" />
            {t("workout_builder.session.quit_without_save")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
