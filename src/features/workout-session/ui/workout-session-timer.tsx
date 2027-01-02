"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Timer as TimerIcon } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { useWorkoutSession } from "@/features/workout-session/model/use-workout-session";

interface WorkoutSessionTimerProps {
  className?: string;
  compact?: boolean;
}

function formatTimerSeconds(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  if (h > 0) {
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

/**
 * Timestamp-backed rest timer pill that survives tab/page switches and supports
 * optional auto-start on set completion.
 */
export function WorkoutSessionTimer({ className, compact = false }: WorkoutSessionTimerProps) {
  const {
    isWorkoutActive,
    isTimerRunning,
    timerStartedAt,
    timerAccumulatedMs,
    autoStartRest,
    toggleTimer,
    resetTimer,
    setAutoStartRest,
    getTimerElapsedSeconds,
  } = useWorkoutSession();

  const [displaySeconds, setDisplaySeconds] = useState(() => getTimerElapsedSeconds());

  useEffect(() => {
    setDisplaySeconds(getTimerElapsedSeconds());
    if (!isTimerRunning) return;

    const id = setInterval(() => {
      setDisplaySeconds(getTimerElapsedSeconds());
    }, 250);

    return () => clearInterval(id);
  }, [isTimerRunning, timerStartedAt, timerAccumulatedMs, getTimerElapsedSeconds]);

  if (!isWorkoutActive) {
    return null;
  }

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

      <span className="min-w-[44px] font-display text-sm font-bold tabular-nums tracking-tight text-[#111518] dark:text-white">
        {formatTimerSeconds(displaySeconds)}
      </span>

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
          onClick={resetTimer}
          type="button"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>

        {!compact && (
          <button
            aria-label="Auto-start rest timer when finishing a set"
            aria-pressed={autoStartRest}
            className={cn(
              "ml-0.5 hidden rounded-full px-2 py-1 text-[10px] font-semibold transition-colors sm:inline-flex",
              autoStartRest
                ? "bg-[#1B7A5E]/[0.12] text-[#1B7A5E] dark:bg-[#22A07B]/[0.18] dark:text-[#22A07B]"
                : "text-[#5C6670] hover:bg-black/[0.05] dark:text-[#8E98A3] dark:hover:bg-white/[0.08]",
            )}
            onClick={() => setAutoStartRest(!autoStartRest)}
            title={autoStartRest ? "Auto-rest is on" : "Auto-rest is off"}
            type="button"
          >
            Auto
          </button>
        )}
      </div>
    </div>
  );
}
