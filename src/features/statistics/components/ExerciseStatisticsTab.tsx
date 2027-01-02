"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { useI18n, useCurrentLocale } from "locales/client";

import { StatisticsApiError, useWeightProgression, useOneRepMax, useVolumeData } from "../hooks/use-exercise-statistics";
import { WeightProgressionChart } from "./WeightProgressionChart";
import { VolumeChart } from "./VolumeChart";
import { OneRepMaxChart } from "./OneRepMaxChart";

import { cn } from "@/shared/lib/utils";
import { formatDate } from "@/shared/lib/date";
import { StatisticsTimeframe } from "@/shared/constants/statistics";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

interface ExerciseStatisticsTabProps {
  exerciseId: string;
  unit?: "kg" | "lbs";
  className?: string;
  timeframe: StatisticsTimeframe;
  enabled?: boolean;
  onAuthRequired?: () => void;
}

function ChartCardSkeleton() {
  return (
    <div
      aria-busy="true"
      className="space-y-4 rounded-[24px] border border-black/[0.06] bg-white p-5 dark:border-white/[0.08] dark:bg-[#121417]"
    >
      <div className="flex items-center justify-between">
        <Skeleton className="h-5 w-44" rounded="rounded-lg" />
        <Skeleton className="h-4 w-16" rounded="rounded-md" />
      </div>
      <Skeleton className="h-[244px] w-full" rounded="rounded-2xl" />
    </div>
  );
}

function ChartErrorCard({
  title,
  description,
  onRetry,
  isRetrying,
}: {
  title: string;
  description: string;
  onRetry: () => void;
  isRetrying: boolean;
}) {
  return (
    <div
      className="flex flex-col items-start justify-between gap-4 rounded-[24px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:flex-row sm:items-center sm:p-6"
      role="alert"
    >
      <div className="space-y-1">
        <p className="font-display text-sm font-bold text-[#111518] dark:text-white">{title}</p>
        <p className="text-xs leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">{description}</p>
      </div>
      <Button
        className="shrink-0 rounded-full"
        disabled={isRetrying}
        onClick={onRetry}
        size="small"
        type="button"
        variant="secondary"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        <span>Try again</span>
      </Button>
    </div>
  );
}

function isUnauthorizedError(error: unknown): boolean {
  return error instanceof StatisticsApiError && error.status === 401;
}

export function ExerciseCharts({
  timeframe,
  exerciseId,
  unit = "kg",
  className,
  enabled = true,
  onAuthRequired,
}: ExerciseStatisticsTabProps) {
  const t = useI18n();
  const locale = useCurrentLocale();

  const weightProgressionQuery = useWeightProgression(exerciseId, timeframe, enabled);
  const oneRepMaxQuery = useOneRepMax(exerciseId, timeframe, enabled);
  const volumeQuery = useVolumeData(exerciseId, timeframe, enabled);

  const authExpired =
    isUnauthorizedError(weightProgressionQuery.error) ||
    isUnauthorizedError(oneRepMaxQuery.error) ||
    isUnauthorizedError(volumeQuery.error);

  useEffect(() => {
    if (authExpired) {
      onAuthRequired?.();
    }
  }, [authExpired, onAuthRequired]);

  if (!enabled || authExpired) {
    return null;
  }

  const allFailed = weightProgressionQuery.isError && oneRepMaxQuery.isError && volumeQuery.isError;
  const isRetryingAll =
    weightProgressionQuery.isFetching || oneRepMaxQuery.isFetching || volumeQuery.isFetching;

  const handleRetryAll = () => {
    weightProgressionQuery.refetch();
    oneRepMaxQuery.refetch();
    volumeQuery.refetch();
  };

  if (allFailed) {
    return (
      <div className={cn("space-y-4", className)}>
        <ChartErrorCard
          description="Could not load your statistics right now. Check your connection and try again."
          isRetrying={isRetryingAll}
          onRetry={handleRetryAll}
          title={t("statistics.error_loading_data")}
        />
      </div>
    );
  }

  return (
    <div className={cn("space-y-5", className)}>
      <div className="grid gap-5">
        {/* Weight Progression Chart */}
        <div>
          {weightProgressionQuery.isLoading ? (
            <ChartCardSkeleton />
          ) : weightProgressionQuery.isError ? (
            <ChartErrorCard
              description="We could not load this chart right now."
              isRetrying={weightProgressionQuery.isFetching}
              onRetry={() => weightProgressionQuery.refetch()}
              title={t("statistics.error_loading_weight_progression")}
            />
          ) : (
            <WeightProgressionChart data={weightProgressionQuery.data?.data || []} height={300} unit={unit} width={800} />
          )}
        </div>

        {/* One Rep Max Chart */}
        <div>
          {oneRepMaxQuery.isLoading ? (
            <ChartCardSkeleton />
          ) : oneRepMaxQuery.isError ? (
            <ChartErrorCard
              description="We could not load this chart right now."
              isRetrying={oneRepMaxQuery.isFetching}
              onRetry={() => oneRepMaxQuery.refetch()}
              title={t("statistics.error_loading_1rm")}
            />
          ) : (
            <OneRepMaxChart
              data={oneRepMaxQuery.data?.data || []}
              formula={oneRepMaxQuery.data?.formula || "Lombardi"}
              formulaDescription={oneRepMaxQuery.data?.formulaDescription || ""}
              height={300}
              unit={unit}
              width={400}
            />
          )}
        </div>

        {/* Volume Chart */}
        <div>
          {volumeQuery.isLoading ? (
            <ChartCardSkeleton />
          ) : volumeQuery.isError ? (
            <ChartErrorCard
              description="We could not load this chart right now."
              isRetrying={volumeQuery.isFetching}
              onRetry={() => volumeQuery.refetch()}
              title={t("statistics.error_loading_volume")}
            />
          ) : (
            <VolumeChart data={volumeQuery.data?.data || []} height={300} width={400} />
          )}
        </div>
      </div>

      <div className="text-center text-xs text-[#6B7682] dark:text-[#78828E]">
        {t("statistics.last_updated", {
          date: formatDate(new Date(), locale),
        })}
      </div>
    </div>
  );
}
