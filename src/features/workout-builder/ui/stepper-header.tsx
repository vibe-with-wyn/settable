"use client";

import React from "react";
import { Check } from "lucide-react";

import { StepperStepProps } from "../types";

import { cn } from "@/shared/lib/utils";

interface StepperHeaderProps {
  steps: StepperStepProps[];
  currentStep: number;
  canNavigateToStep?: (stepNumber: number) => boolean;
  onStepClick?: (stepNumber: number) => void;
}

export function StepperHeader({ steps, currentStep, canNavigateToStep, onStepClick }: StepperHeaderProps) {
  const activeStep = steps.find((s) => s.stepNumber === currentStep) ?? steps[0];

  return (
    <div className="w-full pb-4 pt-4 sm:pb-5 sm:pt-6">
      {/* Compact horizontal step indicator */}
      <div className="mx-auto flex max-w-xl items-center justify-between gap-2">
        {steps.map((step, index) => {
          const canClick =
            step.stepNumber !== currentStep &&
            (canNavigateToStep ? canNavigateToStep(step.stepNumber) : step.stepNumber < currentStep || step.isCompleted);

          return (
            <React.Fragment key={step.stepNumber}>
              <button
                className={cn(
                  "group flex min-h-[38px] items-center gap-2 rounded-full px-2.5 py-1.5 text-left transition-colors duration-150 sm:px-3.5",
                  step.isActive && "bg-[#1B7A5E]/12 text-[#1B7A5E] dark:bg-[#22A07B]/18 dark:text-[#22A07B]",
                  step.isCompleted &&
                    "text-[#111518] hover:bg-black/[0.04] dark:text-[#F3F5F7] dark:hover:bg-white/[0.06]",
                  !step.isActive && !step.isCompleted && "text-[#8E98A3] dark:text-[#5C6670]",
                  canClick ? "cursor-pointer" : "cursor-default",
                )}
                disabled={!canClick}
                onClick={() => canClick && onStepClick?.(step.stepNumber)}
                type="button"
              >
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums transition-colors",
                    step.isCompleted && "bg-[#1B7A5E] text-white dark:bg-[#22A07B] dark:text-[#06140f]",
                    step.isActive && "bg-[#1B7A5E] text-white dark:bg-[#22A07B] dark:text-[#06140f]",
                    !step.isActive &&
                      !step.isCompleted &&
                      "border border-black/[0.12] bg-white text-[#5C6670] dark:border-white/[0.12] dark:bg-[#15181C] dark:text-[#8E98A3]",
                  )}
                >
                  {step.isCompleted ? <Check className="h-3.5 w-3.5" strokeWidth={2.7} /> : step.stepNumber}
                </span>
                <span className="text-xs font-semibold sm:text-sm">{step.title}</span>
              </button>

              {index < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className={cn(
                    "h-[2px] flex-1 rounded-full transition-colors duration-200",
                    step.isCompleted ? "bg-[#1B7A5E] dark:bg-[#22A07B]" : "bg-black/[0.08] dark:bg-white/[0.09]",
                  )}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Single clear step prompt without repeating the step label */}
      {activeStep && (
        <div className="mt-3.5 text-center sm:mt-4">
          <h1 className="text-2xl font-bold tracking-tight text-[#111518] dark:text-[#F3F5F7] sm:text-3xl">
            {activeStep.description}
          </h1>
        </div>
      )}
    </div>
  );
}
