"use client";

import { Play } from "lucide-react";
import { useI18n } from "locales/client";

import type { ReactNode } from "react";

import { cn } from "@/shared/lib/utils";
import { RewardedAdGate } from "@/components/ads/custom/RewardedAdGate";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons/iconoir";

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
    <div className="mx-auto mt-5 w-full max-w-3xl pb-2">
      <div className="flex flex-col gap-4 [&>:empty]:hidden">
        {bottomBanner}

        <div
          className={cn(
            "flex items-center gap-3",
            isFirstStep ? "justify-center" : "justify-between",
          )}
        >
          {!isFirstStep && (
            <button
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-black/[0.09] bg-white px-5 text-sm font-semibold text-[#111518] transition-colors hover:bg-[#F2F4F7] active:scale-[0.98] dark:border-white/[0.11] dark:bg-[#121417] dark:text-[#F3F5F7] dark:hover:bg-[#1A1D22]"
              onClick={onPrevious}
              type="button"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              <span>{t("workout_builder.navigation.previous")}</span>
            </button>
          )}

          {isFinalStep && onStartWorkout ? (
            <RewardedAdGate onRewardGranted={onStartWorkout}>
              <button
                className={cn(
                  "inline-flex min-h-[46px] min-w-[200px] items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-[transform,background-color,color] active:scale-[0.98]",
                  canContinue
                    ? "bg-[#1B7A5E] text-white shadow-sm hover:bg-[#15634C] dark:bg-[#22A07B] dark:text-[#06140f] dark:hover:bg-[#1D8C6B]"
                    : "cursor-not-allowed border border-black/[0.07] bg-black/[0.04] text-[#8E98A3] dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-[#5C6670]",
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
                "inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold transition-[transform,background-color,color] active:scale-[0.98]",
                isFirstStep ? "w-full max-w-xs" : "min-w-[180px]",
                canContinue
                  ? "bg-[#1B7A5E] text-white shadow-sm hover:bg-[#15634C] dark:bg-[#22A07B] dark:text-[#06140f] dark:hover:bg-[#1D8C6B]"
                  : "cursor-not-allowed border border-black/[0.07] bg-black/[0.04] text-[#8E98A3] dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-[#5C6670]",
              )}
              disabled={!canContinue}
              onClick={onNext}
              type="button"
            >
              <span>{t("workout_builder.navigation.continue")}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
