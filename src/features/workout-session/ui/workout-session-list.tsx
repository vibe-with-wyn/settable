import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Play, Repeat2, Trash2 } from "lucide-react";
import { useCurrentLocale, useI18n } from "locales/client";
import { ExerciseAttributeNameEnum } from "@prisma/client";

import { useWorkoutSessionService } from "@/shared/lib/workout-session/use-workout-session.service";
import { useWorkoutFeedback } from "@/shared/hooks/use-workout-feedback";
import { useWorkoutSessions } from "@/features/workout-session/model/use-workout-sessions";
import { useWorkoutBuilderStore } from "@/features/workout-builder/model/workout-builder.store";
import { getExerciseAttributesValueOf, getPrimaryMuscle, getAttributeValue } from "@/entities/exercise/shared/muscles";
import { brandedToast } from "@/components/ui/toast";
import { InlineTooltip } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const MAX_VISIBLE_EXERCISES = 4;

function formatDuration(startedAt: string, endedAt?: string, storedDuration?: number): string | null {
  let seconds = storedDuration;
  if (seconds === undefined && endedAt) {
    seconds = Math.max(0, Math.round((new Date(endedAt).getTime() - new Date(startedAt).getTime()) / 1000));
  }
  if (seconds === undefined || Number.isNaN(seconds)) return null;
  const mins = Math.floor(seconds / 60);
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`;
  }
  if (mins > 0) return `${mins} min`;
  return "< 1 min";
}

function formatMuscleTitle(muscles: string[], t: ReturnType<typeof useI18n>): string {
  if (!muscles || muscles.length === 0) return "Workout Session";
  const labels = muscles.map((muscle) => {
    const key = `workout_builder.muscles.${muscle.toLowerCase()}`;
    try {
      const translated = (t as unknown as (k: string) => string)(key);
      if (translated && typeof translated === "string" && translated !== key) return translated;
    } catch {
      // Fallback below
    }
    return muscle
      .toLowerCase()
      .split("_")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
  });
  if (labels.length === 1) return `${labels[0]} Workout`;
  if (labels.length === 2) return `${labels[0]} & ${labels[1]}`;
  return `${labels.slice(0, 2).join(", ")} +${labels.length - 2}`;
}

export function WorkoutSessionList() {
  const locale = useCurrentLocale();
  const t = useI18n();
  const router = useRouter();
  const loadFromSession = useWorkoutBuilderStore((s) => s.loadFromSession);
  const { remove } = useWorkoutSessionService();
  const feedback = useWorkoutFeedback();

  const { data: sessions = [], refetch } = useWorkoutSessions();
  const activeSession = sessions.find((s) => s.status === "active");
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const confirmDelete = async () => {
    if (!deleteTargetId) return;
    try {
      feedback.onDelete();
      await remove(deleteTargetId);
      setDeleteTargetId(null);
      brandedToast({ title: "Workout deleted", variant: "success" });
      refetch();
    } catch (error) {
      console.error("Error deleting session:", error);
      brandedToast({ title: "Could not delete workout", variant: "error" });
    }
  };

  const handleRepeat = (id: string) => {
    feedback.onNextExercise();
    const sessionToCopy = sessions.find((s) => s.id === id);
    if (!sessionToCopy) return;

    const allEquipment = Array.from(
      new Set(
        sessionToCopy.exercises.flatMap((ex) => getExerciseAttributesValueOf(ex, ExerciseAttributeNameEnum.EQUIPMENT)).filter(Boolean),
      ),
    );

    const allMuscles =
      sessionToCopy.muscles && sessionToCopy.muscles.length > 0
        ? sessionToCopy.muscles
        : Array.from(
            new Set(
              sessionToCopy.exercises
                .flatMap((ex) => getExerciseAttributesValueOf(ex, ExerciseAttributeNameEnum.PRIMARY_MUSCLE))
                .filter(Boolean),
            ),
          );

    const exercisesByMuscle = allMuscles.map((muscle) => ({
      muscle,
      exercises: sessionToCopy.exercises
        .filter((ex) => {
          const primaryMuscle = getPrimaryMuscle(ex.attributes || []);
          return primaryMuscle && getAttributeValue(primaryMuscle) === muscle;
        })
        .map((ex) => ({
          ...ex,
          id: ex.id,
          workoutSessionId: sessionToCopy.id,
          exerciseId: ex.id,
          order: ex.order,
        })),
    }));

    const exercisesOrder = sessionToCopy.exercises.map((ex) => ex.id);

    loadFromSession({
      equipment: allEquipment,
      muscles: allMuscles,
      exercisesByMuscle,
      exercisesOrder,
    });
    router.push(`/${locale}?fromSession=1`);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="font-display text-base font-bold tracking-tight text-[#111518] dark:text-white">
            Workout History
          </h2>
          <span className="inline-flex h-5 min-w-[22px] items-center justify-center rounded-full bg-black/[0.05] px-1.5 text-[11px] font-semibold tabular-nums text-[#5C6670] dark:bg-white/[0.08] dark:text-[#9CA6B0]">
            {sessions.length}
          </span>
        </div>
      </div>

      {sessions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-black/[0.08] px-4 py-8 text-center dark:border-white/[0.09]">
          <p className="text-sm font-medium text-[#374151] dark:text-[#C8D0D8]">
            {t("workout_builder.session.no_workout_yet")}
          </p>
          <p className="mt-1 text-xs text-[#6B7682] dark:text-[#78828E]">
            Complete a session or import a CSV to build your training history.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-black/[0.06] dark:divide-white/[0.07]">
          {sessions.map((session) => {
            const isActive = session.status === "active";
            const startDate = new Date(session.startedAt);
            const monthLabel = new Intl.DateTimeFormat(locale, { month: "short" }).format(startDate);
            const dayNumber = startDate.getDate();
            const startTime = new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit" }).format(startDate);
            const durationLabel = formatDuration(session.startedAt, session.endedAt, session.duration);
            const exercises = session.exercises ?? [];
            const completedSets = exercises.reduce((sum, ex) => sum + (ex.sets?.filter((s) => s.completed).length ?? 0), 0);
            const title = formatMuscleTitle(session.muscles ?? [], t);
            const visibleExercises = exercises.slice(0, MAX_VISIBLE_EXERCISES);
            const remainingCount = Math.max(0, exercises.length - visibleExercises.length);

            const metaItems: string[] = [startTime];
            if (durationLabel) metaItems.push(durationLabel);
            metaItems.push(`${exercises.length} ${exercises.length === 1 ? "exercise" : "exercises"}`);
            if (completedSets > 0) metaItems.push(`${completedSets} ${completedSets === 1 ? "set" : "sets"}`);

            return (
              <li
                className="-mx-2.5 flex flex-col gap-3 rounded-2xl px-2.5 py-4 transition-colors first:pt-2 last:pb-1 hover:bg-black/[0.025] dark:hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between"
                key={session.id}
              >
                <div className="flex min-w-0 flex-1 items-start gap-3.5">
                  {/* Date block */}
                  <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border border-black/[0.05] bg-[#F2F4F7] dark:border-white/[0.06] dark:bg-[#191D23]">
                    <span className="text-[10px] font-semibold leading-none text-[#1B7A5E] dark:text-[#22A07B]">
                      {monthLabel}
                    </span>
                    <span className="mt-1 font-display text-lg font-bold leading-none tabular-nums text-[#111518] dark:text-white">
                      {dayNumber}
                    </span>
                  </div>

                  {/* Session content */}
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[15px] font-semibold leading-snug text-[#111518] dark:text-white">{title}</h3>
                        {isActive && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B7A5E]/[0.12] px-2 py-0.5 text-[11px] font-semibold text-[#1B7A5E] dark:bg-[#22A07B]/[0.18] dark:text-[#22A07B]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#1B7A5E] dark:bg-[#22A07B]" />
                            {t("commons.in_progress")}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs tabular-nums text-[#5C6670] dark:text-[#8E98A3]">
                        {metaItems.map((item, idx) => (
                          <span className="inline-flex items-center gap-2" key={idx}>
                            {idx > 0 && <span aria-hidden="true" className="h-3 w-px bg-black/[0.1] dark:bg-white/[0.12]" />}
                            <span>{item}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {visibleExercises.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {visibleExercises.map((ex) => {
                          const exerciseName = (locale === "fr" ? ex.name : ex.nameEn) || t("workout_builder.session.exercise");
                          return (
                            <span
                              className="inline-flex max-w-[220px] truncate rounded-lg border border-black/[0.06] bg-[#F2F4F7]/80 px-2.5 py-1 text-xs font-medium text-[#374151] dark:border-white/[0.07] dark:bg-white/[0.05] dark:text-[#C8D0D8]"
                              key={ex.id}
                            >
                              {exerciseName}
                            </span>
                          );
                        })}
                        {remainingCount > 0 && (
                          <span className="inline-flex rounded-lg px-1.5 py-1 text-xs font-medium tabular-nums text-[#6B7682] dark:text-[#78828E]">
                            +{remainingCount} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex shrink-0 items-center justify-end gap-1 sm:pl-2">
                  {isActive ? (
                    <Link
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#1B7A5E] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#15634C] dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B] !no-underline"
                      href={`/${locale}`}
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>{t("workout_builder.session.back_to_workout")}</span>
                    </Link>
                  ) : (
                    <>
                      <InlineTooltip
                        side="top"
                        title={
                          activeSession
                            ? t("workout_builder.session.already_have_a_active_session")
                            : t("workout_builder.session.repeat")
                        }
                      >
                        <span className="inline-flex">
                          <Button
                            aria-label={t("workout_builder.session.repeat")}
                            className="h-9 w-9 rounded-full text-[#5C6670] hover:bg-[#1B7A5E]/[0.1] hover:text-[#1B7A5E] dark:text-[#8E98A3] dark:hover:bg-[#22A07B]/[0.14] dark:hover:text-[#22A07B]"
                            disabled={!!activeSession}
                            onClick={() => handleRepeat(session.id)}
                            size="icon"
                            variant="ghost"
                          >
                            <Repeat2 className="h-[18px] w-[18px]" />
                          </Button>
                        </span>
                      </InlineTooltip>

                      <InlineTooltip side="top" title={t("workout_builder.session.delete")}>
                        <Button
                          aria-label={t("workout_builder.session.delete")}
                          className="h-9 w-9 rounded-full"
                          onClick={() => setDeleteTargetId(session.id)}
                          size="icon"
                          variant="destructive-subtle"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </InlineTooltip>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <Dialog
        onOpenChange={(open) => {
          if (!open) setDeleteTargetId(null);
        }}
        open={Boolean(deleteTargetId)}
      >
        <DialogContent className="max-w-[400px]">
          <DialogHeader>
            <DialogTitle>{t("workout_builder.session.delete")}?</DialogTitle>
            <DialogDescription>{t("workout_builder.confirm_delete")}</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-2 pt-1">
            <Button autoFocus className="w-full" onClick={() => setDeleteTargetId(null)} size="large" type="button" variant="secondary">
              Cancel
            </Button>
            <Button className="w-full" onClick={confirmDelete} size="large" type="button" variant="destructive">
              {t("workout_builder.session.delete")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
