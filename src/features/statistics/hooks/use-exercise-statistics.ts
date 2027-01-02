"use client";

import { useQuery } from "@tanstack/react-query";

import { StatisticsTimeframe } from "@/shared/constants/statistics";

export class StatisticsApiError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "StatisticsApiError";
    this.status = status;
    this.code = code;
  }
}

function shouldRetryStatisticsQuery(failureCount: number, error: unknown): boolean {
  if (error instanceof StatisticsApiError && (error.status === 401 || error.status === 403 || error.status === 400)) {
    return false;
  }
  return failureCount < 1;
}

// Query keys
export const STATISTICS_QUERY_KEYS = {
  all: ["exercise-statistics"] as const,
  byExercise: (exerciseId: string) => [...STATISTICS_QUERY_KEYS.all, exerciseId] as const,
  weightProgression: (exerciseId: string, timeframe: StatisticsTimeframe) =>
    [...STATISTICS_QUERY_KEYS.byExercise(exerciseId), "weight-progression", timeframe] as const,
  oneRepMax: (exerciseId: string, timeframe: StatisticsTimeframe) =>
    [...STATISTICS_QUERY_KEYS.byExercise(exerciseId), "one-rep-max", timeframe] as const,
  volume: (exerciseId: string, timeframe: StatisticsTimeframe) =>
    [...STATISTICS_QUERY_KEYS.byExercise(exerciseId), "volume", timeframe] as const,
};

async function parseStatisticsResponse(response: Response, fallbackMessage: string) {
  if (!response.ok) {
    let payload: { message?: string; error?: string } = {};
    try {
      payload = await response.json();
    } catch {
      // Non-JSON proxy or network error body
    }
    throw new StatisticsApiError(payload.message || fallbackMessage, response.status, payload.error);
  }
  return response.json();
}

// Fetch functions
async function fetchWeightProgression(exerciseId: string, timeframe: StatisticsTimeframe) {
  const response = await fetch(`/api/exercises/${exerciseId}/statistics/weight-progression?timeframe=${timeframe}`, {
    credentials: "include",
  });
  return parseStatisticsResponse(response, "Failed to fetch weight progression");
}

async function fetchOneRepMax(exerciseId: string, timeframe: StatisticsTimeframe) {
  const response = await fetch(`/api/exercises/${exerciseId}/statistics/one-rep-max?timeframe=${timeframe}`, {
    credentials: "include",
  });
  return parseStatisticsResponse(response, "Failed to fetch one-rep max data");
}

async function fetchVolume(exerciseId: string, timeframe: StatisticsTimeframe) {
  const response = await fetch(`/api/exercises/${exerciseId}/statistics/volume?timeframe=${timeframe}`, {
    credentials: "include",
  });
  return parseStatisticsResponse(response, "Failed to fetch volume data");
}

// Hook for weight progression data
export function useWeightProgression(exerciseId: string, timeframe: StatisticsTimeframe = "8weeks", enabled = true) {
  return useQuery({
    queryKey: STATISTICS_QUERY_KEYS.weightProgression(exerciseId, timeframe),
    queryFn: () => fetchWeightProgression(exerciseId, timeframe),
    enabled: enabled && !!exerciseId,
    retry: shouldRetryStatisticsQuery,
    staleTime: 60 * 60 * 1000, // 1 hour
    gcTime: 2 * 60 * 60 * 1000, // 2 hours
  });
}

// Hook for one-rep max data
export function useOneRepMax(exerciseId: string, timeframe: StatisticsTimeframe = "8weeks", enabled = true) {
  return useQuery({
    queryKey: STATISTICS_QUERY_KEYS.oneRepMax(exerciseId, timeframe),
    queryFn: () => fetchOneRepMax(exerciseId, timeframe),
    enabled: enabled && !!exerciseId,
    retry: shouldRetryStatisticsQuery,
    staleTime: 60 * 60 * 1000, // 1 hour
    gcTime: 2 * 60 * 60 * 1000, // 2 hours
  });
}

// Hook for volume data
export function useVolumeData(exerciseId: string, timeframe: StatisticsTimeframe = "8weeks", enabled = true) {
  return useQuery({
    queryKey: STATISTICS_QUERY_KEYS.volume(exerciseId, timeframe),
    queryFn: () => fetchVolume(exerciseId, timeframe),
    enabled: enabled && !!exerciseId,
    retry: shouldRetryStatisticsQuery,
    staleTime: 60 * 60 * 1000, // 1 hour
    gcTime: 2 * 60 * 60 * 1000, // 2 hours
  });
}
