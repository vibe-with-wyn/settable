"use client";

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

/**
 * Apple HIG destructive confirmation dialog:
 * - Monochrome typography-first header (no competing amber warning badge)
 * - Calm neutral safe action receives initial focus ("Keep training")
 * - Single clean Apple System Red destructive confirmation ("Quit without saving")
 */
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
      <DialogContent className="max-w-[400px]">
        <DialogHeader>
          <DialogTitle>{t("workout_builder.session.quit_workout_title")}</DialogTitle>
          <DialogDescription>{t("workout_builder.session.quit_warning")}</DialogDescription>
        </DialogHeader>

        {/* Quiet Progress Summary */}
        <div className="rounded-2xl border border-black/[0.06] bg-[#F2F4F7]/80 px-4 py-3.5 dark:border-white/[0.07] dark:bg-black/45">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#5C6670] dark:text-[#8E98A3]">{t("workout_builder.session.progress")}</span>
            <span className="font-display text-sm font-bold tabular-nums text-[#111518] dark:text-white">
              {exercisesCompleted} / {totalExercises}
            </span>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.1]">
            <div
              className="h-full w-full origin-left rounded-full bg-[#1B7A5E] transition-transform duration-300 ease-out dark:bg-[#22A07B]"
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>
        </div>

        {/* Apple HIG Destructive Action Hierarchy: neutral safe action + single System Red destructive action */}
        <div className="flex flex-col gap-2 pt-1">
          <Button autoFocus className="w-full" onClick={onClose} size="large" type="button" variant="secondary">
            {t("workout_builder.session.continue_workout")}
          </Button>
          <Button className="w-full" onClick={onQuitWithoutSave} size="large" type="button" variant="destructive">
            {t("workout_builder.session.quit_without_save")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
