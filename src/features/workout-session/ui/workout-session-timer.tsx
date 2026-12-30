"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Play, Pause, RotateCcw } from "lucide-react";
import { useCurrentLocale } from "locales/client";

import { cn } from "@/shared/lib/utils";
import { useWorkoutSession } from "@/features/workout-builder";
import { Timer } from "@/components/ui/timer";
import { Button } from "@/components/ui/button";

export function WorkoutSessionTimer() {
  const { isWorkoutActive, isTimerRunning, toggleTimer, resetTimer } = useWorkoutSession();

  const [resetCount, setResetCount] = useState(0);
  const pathname = usePathname();
  const locale = useCurrentLocale();

  // The rest timer belongs to the session screens (workout builder home, program session).
  // Elsewhere it stays mounted, so a running count survives a detour, but hidden.
  const isOnSessionScreen = pathname === "/" || pathname === `/${locale}` || pathname.includes("/session/");

  const handleReset = () => {
    resetTimer();
    setResetCount((c) => c + 1);
  };

  if (!isWorkoutActive) {
    return null;
  }

  // Docked as a sleek floating glass capsule above the bottom navigation dock (mobile & desktop).
  return (
    <div
      className={cn(
        "fixed bottom-[72px] left-1/2 z-floating -translate-x-1/2 px-4 md:bottom-[84px]",
        !isOnSessionScreen && "hidden",
      )}
    >
      <div className="flex h-12 items-center justify-center gap-4 rounded-full border border-black/[0.08] bg-white/90 px-4 shadow-lg shadow-black/[0.08] backdrop-blur-2xl dark:border-white/[0.11] dark:bg-[#121417]/92 dark:shadow-black/60">
        {/* Timer display */}
        <div className="pl-1 font-display text-lg font-bold tabular-nums tracking-wider text-[#111518] dark:text-white">
          <Timer initialSeconds={0} isRunning={isTimerRunning} key={resetCount} />
        </div>

        {/* Control buttons */}
        <div className="flex items-center gap-1.5">
          <Button
            aria-label={isTimerRunning ? "Pause timer" : "Start timer"}
            className={cn(
              "h-8 w-8 rounded-full p-0 text-white shadow-sm",
              isTimerRunning
                ? "bg-amber-500 hover:bg-amber-600 dark:text-[#1a1103]"
                : "bg-[#1B7A5E] hover:bg-[#15634C] dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B]",
            )}
            onClick={toggleTimer}
            size="icon"
          >
            {isTimerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </Button>

          <Button
            aria-label="Reset timer"
            className="h-8 w-8 rounded-full p-0"
            onClick={handleReset}
            size="icon"
            variant="secondary"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
