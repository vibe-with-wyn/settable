"use client";

import { useQueryState } from "nuqs";


import { useUserPosition } from "../hooks/use-user-position";
import { LeaderboardPeriod } from "../actions/get-top-workout-users.action";

import { useSession } from "@/features/auth/lib/auth-client";

export default function UserLeaderboardPosition() {
  const { data: session } = useSession();
  const isAuthenticated = !!session?.user;
  const userId = session?.user?.id;

  // Get period from URL using nuqs
  const [period] = useQueryState<LeaderboardPeriod>("period", {
    defaultValue: "all-time",
    parse: (value) => {
      if (value === "weekly" || value === "monthly" || value === "all-time") {
        return value as LeaderboardPeriod;
      }
      return "all-time";
    },
  });

  const { data: userPosition, isLoading } = useUserPosition({
    userId,
    period,
    enabled: isAuthenticated,
  });

  if (!isAuthenticated || isLoading || !userPosition) {
    return null;
  }

  const { position, totalWorkouts, totalUsers } = userPosition;

  if (totalWorkouts === 0) {
    return (
      <div className="mx-auto mb-6 w-full max-w-md">
        <div className="rounded-2xl border border-black/[0.06] bg-white px-4 py-3 shadow-sm dark:border-white/[0.08] dark:bg-[#121417]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#111518] dark:text-white">Not ranked yet</p>
              <p className="text-xs text-[#5C6670] dark:text-[#8E98A3]">Finish your first workout to join the board.</p>
            </div>
            <span className="rounded-full bg-[#1B7A5E]/12 px-3 py-1 text-xs font-semibold text-[#1B7A5E] dark:bg-[#22A07B]/18 dark:text-[#22A07B]">
              Start
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto mb-6 w-full max-w-md">
      <div className="rounded-2xl border border-black/[0.06] bg-white px-4 py-3 shadow-sm dark:border-white/[0.08] dark:bg-[#121417]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold tabular-nums ${
                position <= 3
                  ? "bg-[#1B7A5E] text-white dark:bg-[#22A07B] dark:text-[#05130e]"
                  : "bg-[#F2F4F7] text-[#111518] dark:bg-black dark:text-white"
              }`}
            >
              #{position}
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold text-[#111518] dark:text-white">
                Rank #{position} of {totalUsers}
              </p>
              <p className="text-xs text-[#5C6670] dark:text-[#8E98A3]">
                {totalWorkouts} {totalWorkouts === 1 ? "session" : "sessions"}{" "}
                {period === "weekly" ? "this week" : period === "monthly" ? "this month" : "total"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
