"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { useI18n } from "locales/client";
import { zodResolver } from "@hookform/resolvers/zod";

import type { HeartRateResults } from "../lib/utils";
import { calculateHeartRateZones } from "../lib/utils";

import { env } from "@/env";
import { Slider } from "@/components/ui/slider";
import { ActivityIcon } from "@/components/icons/iconoir";
import { InArticle } from "@/components/ads";

const simpleHeartRateSchema = z.object({
  age: z.coerce.number().min(1).max(120),
});

type SimpleHeartRateFormData = z.infer<typeof simpleHeartRateSchema>;

interface SEOFriendlyHeartRateCalculatorProps {
  defaultAge?: number;
  defaultResults?: HeartRateResults;
}

export function HeartRateZonesCalculatorClient({ defaultAge = 30, defaultResults }: SEOFriendlyHeartRateCalculatorProps) {
  const t = useI18n();
  const [results, setResults] = useState<HeartRateResults | null>(defaultResults || null);

  const { watch, setValue } = useForm<SimpleHeartRateFormData>({
    resolver: zodResolver(simpleHeartRateSchema),
    defaultValues: {
      age: defaultAge,
    },
  });

  const age = watch("age");

  useEffect(() => {
    if (age && age >= 1 && age <= 120) {
      setResults(calculateHeartRateZones(age, t));
    }
  }, [age, t]);

  return (
    <div className="space-y-6">
      {/* Top Row: Age Input + Max Heart Rate */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none md:col-span-2">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#111518] dark:text-white">{t("tools.heart-rate-zones.age")}</h2>
              <p className="mt-0.5 text-xs text-[#5C6670] dark:text-[#8E98A3]">{t("tools.heart-rate-zones.age_placeholder")}</p>
            </div>
            <div className="font-display text-4xl font-bold tabular-nums text-[#1B7A5E] dark:text-[#22A07B]">
              {age}
            </div>
          </div>

          <div className="mt-6">
            <Slider
              aria-label={t("tools.heart-rate-zones.age")}
              max={120}
              min={1}
              onValueChange={([next]) => {
                if (typeof next === "number") setValue("age", next);
              }}
              step={1}
              value={[Math.min(120, Math.max(1, Number(age) || 30))]}
            />
            <div className="mt-2.5 flex justify-between text-xs font-medium tabular-nums text-[#5C6670] dark:text-[#8E98A3]">
              <span>1</span>
              <span>120</span>
            </div>
          </div>
        </div>

        {results && (
          <div className="flex flex-col justify-between rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">
              <ActivityIcon className="h-4 w-4 text-[#1B7A5E] dark:text-[#22A07B]" />
              <span>{t("tools.heart-rate-zones.results.max_heart_rate")}</span>
            </div>
            <div className="mt-4 flex items-baseline gap-1.5">
              <span className="font-display text-5xl font-bold tabular-nums text-[#111518] dark:text-white">
                {results.maxHeartRate}
              </span>
              <span className="text-sm font-medium text-[#5C6670] dark:text-[#8E98A3]">bpm</span>
            </div>
          </div>
        )}
      </div>

      {/* Results section */}
      {results && (
        <div className="space-y-6">
          {/* Heart rate zones */}
          <div className="rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
            <h3 className="text-lg font-bold text-[#111518] dark:text-white">
              {t("tools.heart-rate-zones.results.target_zones")}
            </h3>

            {/* Global zones bar */}
            <div className="mt-5 rounded-2xl border border-black/[0.05] bg-[#F2F4F7]/70 p-4 dark:border-white/[0.07] dark:bg-black/50">
              <div className="mb-2 text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">
                {t("tools.heart-rate-zones.results.overview")}
              </div>
              <div className="relative h-4 overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/[0.08]">
                {results.zones.map((zone) => (
                  <div
                    className={`absolute h-full ${zone.barColor}`}
                    key={zone.code}
                    style={{
                      left: `${(zone.minHR / results.maxHeartRate) * 100}%`,
                      width: `${((zone.maxHR - zone.minHR) / results.maxHeartRate) * 100}%`,
                    }}
                    title={`${zone.name}: ${zone.minHR}-${zone.maxHR} bpm`}
                  />
                ))}
              </div>
              <div className="mt-2 flex justify-between text-xs tabular-nums text-[#5C6670] dark:text-[#8E98A3]">
                <span>0</span>
                <span>{Math.round(results.maxHeartRate * 0.5)}</span>
                <span>{Math.round(results.maxHeartRate * 0.75)}</span>
                <span>{results.maxHeartRate} bpm</span>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {results.zones.map((zone) => (
                <div
                  className="rounded-2xl border border-black/[0.06] bg-[#F2F4F7]/50 p-4 dark:border-white/[0.07] dark:bg-black/45 sm:p-5"
                  key={zone.code}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold tabular-nums ${zone.badgeColor}`}
                      >
                        {zone.code}
                      </span>
                      <div>
                        <h4 className="text-base font-bold text-[#111518] dark:text-white">{zone.name}</h4>
                        <p className="mt-0.5 text-xs text-[#5C6670] dark:text-[#8E98A3]">{zone.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-display text-2xl font-bold tabular-nums ${zone.color}`}>
                        {zone.minHR}-{zone.maxHR}
                      </div>
                      <div className="text-xs text-[#5C6670] dark:text-[#8E98A3]">
                        bpm ({Math.round((zone.maxHR / results.maxHeartRate) * 100)}% max HR)
                      </div>
                    </div>
                  </div>

                  <div className="mt-3.5 h-1.5 overflow-hidden rounded-full bg-black/[0.07] dark:bg-white/[0.09]">
                    <div
                      className={`h-full rounded-full ${zone.barColor}`}
                      style={{
                        width: `${(zone.maxHR / results.maxHeartRate) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {env.NEXT_PUBLIC_IN_ARTICLE_HEART_ZONES_AD_SLOT_3 && <InArticle adSlot={env.NEXT_PUBLIC_IN_ARTICLE_HEART_ZONES_AD_SLOT_3} />}

          {/* Training Tips */}
          <div className="rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
            <h3 className="text-lg font-bold text-[#111518] dark:text-white">{t("tools.heart-rate-zones.tips.title")}</h3>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {(["tip1", "tip2", "tip3", "tip4"] as const).map((key, idx) => (
                <div
                  className="rounded-2xl border border-black/[0.05] bg-[#F2F4F7]/60 p-4 dark:border-white/[0.07] dark:bg-black/45"
                  key={key}
                >
                  <span className="text-xs font-semibold tabular-nums text-[#1B7A5E] dark:text-[#22A07B]">0{idx + 1}</span>
                  <p className="mt-1 text-sm leading-relaxed text-[#5C6670] dark:text-[#9CA6B0]">
                    {t(`tools.heart-rate-zones.tips.${key}` as keyof typeof t)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
