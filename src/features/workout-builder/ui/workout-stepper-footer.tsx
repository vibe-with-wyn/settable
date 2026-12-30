"use client";

import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { useI18n } from "locales/client";

import type { ReactNode } from "react";

import { cn } from "@/shared/lib/utils";
import { RewardedAdGate } from "@/components/ads/custom/RewardedAdGate";

export function WorkoutBuilderFooter({
  currentStep,
  totalSteps,
  canContinue,
  onPrevious,
  onNext,
  onStartWorkout,
  bottomBanner,
}: {
  currentStep: number;
  totalSteps: number;
  canContinue: boolean;
  onPrevious: VoidFunction;
  onNext: VoidFunction;
  onStartWorkout?: VoidFunction;
  bottomBanner?: ReactNode;
}) {
  const t = useI18n();
  const isFirstStep = currentStep === 1;
  const isFinalStep = currentStep === totalSteps;

  return (
    <div className="sticky bottom-[72px] z-sticky mt-6 w-full pb-2 pt-2 md:bottom-[84px]">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-3 [&>:empty]:hidden">
        {bottomBanner}

        <div className="flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/85 p-1.5 shadow-lg shadow-black/[0.06] backdrop-blur-xl dark:border-white/[0.09] dark:bg-[#15181C]/90 dark:shadow-black/40">
          <button
            className={cn(
              "flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors",
              isFirstStep
                ? "cursor-not-allowed text-[#8E98A3]/60 dark:text-[#5C6670]/60"
                : "text-[#111518] hover:bg-black/[0.05] dark:text-[#F3F5F7] dark:hover:bg-white/[0.07]",
            )}
            disabled={isFirstStep}
            onClick={onPrevious}
            type="button"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t("workout_builder.navigation.previous")}</span>
          </button>

          {isFinalStep && onStartWorkout ? (
            <RewardedAdGate onRewardGranted={onStartWorkout}>
              <button
                className={cn(
                  "flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-[transform,background-color,color] active:scale-[0.98]",
                  canContinue
                    ? "bg-[#1B7A5E] text-white shadow-sm hover:bg-[#15634C] dark:bg-[#22A07B] dark:text-[#06140f] dark:hover:bg-[#1D8C6B]"
                    : "cursor-not-allowed bg-[#1B7A5E]/35 text-white/70 dark:bg-[#22A07B]/25 dark:text-[#F3F5F7]/40",
                )}
                disabled={!canContinue}
                type="button"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>{t("workout_builder.navigation.start_workout")}</span>
              </button>
            </RewardedAdGate>
          ) : (
            <button
              className={cn(
                "flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-[transform,background-color,color] active:scale-[0.98]",
                canContinue
                  ? "bg-[#1B7A5E] text-white shadow-sm hover:bg-[#15634C] dark:bg-[#22A07B] dark:text-[#06140f] dark:hover:bg-[#1D8C6B]"
                  : "cursor-not-allowed bg-[#1B7A5E]/30 text-white/75 dark:bg-[#22A07B]/20 dark:text-[#F3F5F7]/40",
              )}
              disabled={!canContinue}
              onClick={onNext}
              type="button"
            >
              <span>{t("workout_builder.navigation.continue")}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
