"use client";

import { useState } from "react";
import { Pause, Play, RotateCcw, Timer as TimerIcon } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { useWorkoutSession } from "@/features/workout-session/model/use-workout-session";
import { Timer } from "@/components/ui/timer";

interface WorkoutSessionTimerProps {
  className?: string;
}

/**
 * Inline Apple HIG rest timer pill integrated directly into the session header,
 * so it never obscures set controls or collides with the bottom navigation dock.
 */
export function WorkoutSessionTimer({ className }: WorkoutSessionTimerProps) {
  const { isWorkoutActive, isTimerRunning, toggleTimer, resetTimer } = useWorkoutSession();
  const [resetCount, setResetCount] = useState(0);

  if (!isWorkoutActive) {
    return null;
  }

  const handleReset = () => {
    resetTimer();
    setResetCount((c) => c + 1);
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-black/[0.07] bg-[#F2F4F7] py-1 pl-3 pr-1.5 dark:border-white/[0.09] dark:bg-black/70",
        className,
      )}
    >
      <TimerIcon
        aria-hidden="true"
        className={cn(
          "h-3.5 w-3.5 shrink-0",
          isTimerRunning ? "text-[#1B7A5E] dark:text-[#22A07B]" : "text-[#5C6670] dark:text-[#8E98A3]",
        )}
      />

      <div className="min-w-[44px] font-display text-sm font-bold tabular-nums tracking-tight text-[#111518] dark:text-white">
        <Timer initialSeconds={0} isRunning={isTimerRunning} key={resetCount} />
      </div>

      <div className="flex items-center gap-1">
        <button
          aria-label={isTimerRunning ? "Pause rest timer" : "Start rest timer"}
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded-full transition-colors",
            isTimerRunning
              ? "bg-amber-500 text-white hover:bg-amber-600 dark:text-[#1a1103]"
              : "bg-[#1B7A5E] text-white hover:bg-[#15634C] dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B]",
          )}
          onClick={toggleTimer}
          type="button"
        >
          {isTimerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />}
        </button>

        <button
          aria-label="Reset rest timer"
          className="flex h-7 w-7 items-center justify-center rounded-full text-[#5C6670] transition-colors hover:bg-black/[0.06] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:bg-white/[0.1] dark:hover:text-white"
          onClick={handleReset}
          type="button"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
