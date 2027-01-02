import { useMemo } from "react";
import { useCurrentLocale } from "locales/client";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import dayjs from "dayjs";

import type { WorkoutSession } from "@/shared/lib/workout-session/types/workout-session";

import { cn } from "@/shared/lib/utils";
import { useWorkoutSessions } from "@/features/workout-session/model/use-workout-sessions";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

// Configure dayjs with timezone support
dayjs.extend(utc);
dayjs.extend(timezone);


const DEFAULT_STREAK_COUNT = 5;

/**
 * Props for WorkoutStreakHeader component
 */
export interface WorkoutStreakHeaderProps {
  className?: string;
  /** Number of days to display in the streak (default: 5) */
  streakCount?: number;
}

/**
 * Represents the streak data for a given day
 */
export interface DayStreakData {
  /** The date for this day */
  date: string;
  /** Whether the user worked out on this day */
  hasWorkout: boolean;
  /** The workout session for this day (if any, maybe we could redirect to the session page in the future) */
  session?: WorkoutSession;
}

/**
 * Complete streak data for the component
 */
export interface StreakData {
  /** Array of daily streak data */
  days: DayStreakData[];
  /** Current streak count */
  currentStreak: number;
  /** Total workouts in the displayed period */
  totalWorkouts: number;
}

/**
 * WorkoutStreakHeader component displays a visual representation of the user's
 * workout streak over the last N days (default 5).
 *
 * @param props - Component props
 * @returns JSX element representing the workout streak
 */
export default function WorkoutStreakHeader({ className, streakCount = DEFAULT_STREAK_COUNT }: WorkoutStreakHeaderProps) {
  const { data: sessions, isLoading: sessionsLoading, error: sessionsError } = useWorkoutSessions();
  const locale = useCurrentLocale();
  // Get user's timezone for accurate date calculations (memoized for performance)
  const userTimezone = useMemo(() => {
    try {
      return dayjs.tz.guess();
    } catch (error) {
      console.warn("Failed to detect timezone, falling back to UTC:", error);
      return "UTC";
    }
  }, []);

  // Calculate recent sessions within the streak period
  const recentSessions = useMemo(() => {
    if (!sessions) return [];

    const recentSessions = sessions.filter((s) => {
      // Only include sessions that have ended (completed workouts)
      if (!s.endedAt) return false;

      try {
        // Convert session end time to user's timezone for accurate day comparison
        const endDate = dayjs(s.endedAt).tz(userTimezone);
        const cutoffDate = dayjs().tz(userTimezone).subtract(streakCount, "day").startOf("day");

        return endDate.isAfter(cutoffDate);
      } catch (error) {
        console.warn("Error processing session date:", error, s);
        return false;
      }
    });

    // Sort from oldest to most recent
    recentSessions.sort((a, b) => dayjs(a.endedAt).diff(dayjs(b.endedAt)));
    return recentSessions;
  }, [sessions, streakCount, userTimezone]);

  // Generate streak data for each day in the period
  const streakData = useMemo<StreakData>(() => {
    const days: DayStreakData[] = [...Array(streakCount)].map((_, i) => {
      try {
        // Calculate target date in user's timezone
        const targetDate = dayjs()
          .tz(userTimezone)
          .subtract(streakCount - 1 - i, "day")
          .startOf("day");

        // Find the most recent session for this day in user's timezone
        const session = recentSessions.findLast((session) => {
          try {
            const sessionDate = dayjs(session.endedAt).tz(userTimezone);
            return sessionDate.isSame(targetDate, "day");
          } catch (error) {
            console.warn("Error comparing session date:", error, session);
            return false;
          }
        });

        const date = new Intl.DateTimeFormat(locale, {
          month: "short",
          day: "numeric",
          year: "numeric",
        }).format(targetDate.toDate());
        return {
          date,
          hasWorkout: !!session,
          session: session || undefined,
        };
      } catch (error) {
        console.warn("Error calculating streak data for day:", error, i);
        // Return fallback data for this day
        const fallbackDate = dayjs()
          .subtract(streakCount - 1 - i, "day")
          .format("YYYY-MM-DD");
        return {
          date: fallbackDate,
          hasWorkout: false,
          session: undefined,
        };
      }
    });

    // Calculate current streak (consecutive days from the end)
    let currentStreak = 0;
    for (let i = days.length - 1; i >= 0; i--) {
      if (days[i].hasWorkout) {
        currentStreak++;
      } else {
        break;
      }
    }

    // Calculate total workouts in the period
    const totalWorkouts = days.filter((day) => day.hasWorkout).length;

    return {
      days,
      currentStreak,
      totalWorkouts,
    };
  }, [recentSessions, streakCount, userTimezone]);

  // Handle loading state
  if (sessionsLoading) {
    return (
      <div aria-label="Loading workout streak" className={cn("flex items-center gap-1", className)} role="status">
        {[...Array(streakCount)].map((_, i) => (
          <div
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-black/[0.08] dark:bg-white/[0.1] animate-pulse"
            key={i}
          />
        ))}
      </div>
    );
  }

  // Handle error state
  if (sessionsError) {
    return (
      <div aria-label="Error loading workout streak" className={cn("flex items-center gap-1", className)} role="alert">
        {[...Array(streakCount)].map((_, i) => (
          <div aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-red-500/30" key={i} />
        ))}
      </div>
    );
  }

  return (
    <div
      aria-label={`Workout streak: ${streakData.currentStreak} day${streakData.currentStreak !== 1 ? "s" : ""}, ${streakData.totalWorkouts} workouts in last ${streakCount} days`}
      className={cn(
        "flex items-center gap-0.5 rounded-full border border-black/[0.06] bg-white/70 px-2 py-1 dark:border-white/[0.07] dark:bg-[#15181C]",
        className,
      )}
      role="group"
    >
      {streakData.days.map((day) => {
        const statusLabel = day.hasWorkout ? "Workout logged" : "Rest day";

        return (
          <Tooltip key={day.date}>
            <TooltipTrigger asChild>
              <button
                aria-label={`${day.date}: ${statusLabel}`}
                className="group/dot flex h-5 w-4 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/60 dark:focus-visible:ring-[#22A07B]/70"
                type="button"
              >
                <span
                  className={cn(
                    "h-2.5 w-2.5 rounded-full transition-transform duration-150 ease-out group-hover/dot:scale-125 group-focus-visible/dot:scale-125",
                    day.hasWorkout
                      ? "bg-[#1B7A5E] group-hover/dot:ring-4 group-hover/dot:ring-[#1B7A5E]/20 dark:bg-[#22A07B] dark:group-hover/dot:ring-[#22A07B]/25"
                      : "bg-black/[0.14] group-hover/dot:bg-black/30 dark:bg-white/[0.16] dark:group-hover/dot:bg-white/35",
                  )}
                />
              </button>
            </TooltipTrigger>
            <TooltipContent className="px-3 py-1.5" side="bottom" sideOffset={10}>
              <div className="flex items-center gap-2 whitespace-nowrap">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-1.5 w-1.5 shrink-0 rounded-full",
                    day.hasWorkout ? "bg-[#1B7A5E] dark:bg-[#22A07B]" : "bg-black/25 dark:bg-white/30",
                  )}
                />
                <span className="font-semibold text-[#111518] dark:text-[#F5F7F9]">{day.date}</span>
                <span aria-hidden="true" className="h-3 w-px bg-black/[0.08] dark:bg-white/[0.12]" />
                <span
                  className={cn(
                    day.hasWorkout ? "font-medium text-[#1B7A5E] dark:text-[#22A07B]" : "text-[#5C6670] dark:text-[#8E98A3]",
                  )}
                >
                  {statusLabel}
                </span>
              </div>
            </TooltipContent>
          </Tooltip>
        );
      })}
    </div>
  );
}
