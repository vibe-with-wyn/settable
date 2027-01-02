import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { BarChart3, Play } from "lucide-react";
import { useCurrentLocale, useI18n } from "locales/client";
import { ExerciseAttributeNameEnum, ExerciseAttributeValueEnum } from "@prisma/client";

import type { ExerciseWithAttributes } from "@/entities/exercise/types/exercise.types";

import { getYouTubeEmbedUrl } from "@/shared/lib/youtube";
import { getAttributeValueLabel } from "@/shared/lib/attribute-value-translation";
import { StatisticsTimeframe } from "@/shared/constants/statistics";
import { TimeframeSelector } from "@/features/statistics/components/TimeframeSelector";
import { getExerciseAttributesValueOf } from "@/entities/exercise/shared/muscles";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const ExerciseCharts = dynamic(
  () => import("@/features/statistics/components/ExerciseStatisticsTab").then((m) => m.ExerciseCharts),
  {
    ssr: false,
    loading: () => (
      <div aria-busy="true" className="space-y-4">
        <Skeleton className="h-[260px] w-full" rounded="rounded-2xl" />
      </div>
    ),
  },
);

interface ExerciseVideoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  exercise: ExerciseWithAttributes;
  defaultTab?: "video" | "statistics";
}

export function ExerciseVideoModal({ open, onOpenChange, exercise, defaultTab = "video" }: ExerciseVideoModalProps) {
  const t = useI18n();
  const locale = useCurrentLocale();
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [selectedTimeframe, setSelectedTimeframe] = useState<StatisticsTimeframe>("8weeks");

  useEffect(() => {
    if (open) setActiveTab(defaultTab);
  }, [open, defaultTab]);

  const title = locale === "fr" ? exercise.name : exercise.nameEn || exercise.name;
  const introduction = locale === "fr" ? exercise.introduction : exercise.introductionEn || exercise.introduction;
  const description = locale === "fr" ? exercise.description : exercise.descriptionEn || exercise.description;
  const videoUrl = exercise.fullVideoUrl;
  const youTubeEmbedUrl = getYouTubeEmbedUrl(videoUrl ?? "");

  const type = getExerciseAttributesValueOf(exercise, ExerciseAttributeNameEnum.TYPE);
  const pMuscles = getExerciseAttributesValueOf(exercise, ExerciseAttributeNameEnum.PRIMARY_MUSCLE);
  const sMuscles = getExerciseAttributesValueOf(exercise, ExerciseAttributeNameEnum.SECONDARY_MUSCLE);
  const equipment = getExerciseAttributesValueOf(exercise, ExerciseAttributeNameEnum.EQUIPMENT);
  const mechanics = getExerciseAttributesValueOf(exercise, ExerciseAttributeNameEnum.MECHANICS_TYPE);

  const badgeColors: Record<string, string> = {
    TYPE: "bg-[#F2F4F7] text-[#424B54] dark:bg-white/[0.08] dark:text-[#C8D0D8]",
    PRIMARY_MUSCLE: "bg-[#1B7A5E]/[0.12] text-[#1B7A5E] dark:bg-[#22A07B]/[0.18] dark:text-[#22A07B]",
    SECONDARY_MUSCLE: "bg-[#F2F4F7] text-[#5C6670] dark:bg-white/[0.06] dark:text-[#8E98A3]",
    EQUIPMENT: "bg-[#F2F4F7] text-[#424B54] dark:bg-white/[0.08] dark:text-[#C8D0D8]",
    MECHANICS_TYPE: "bg-[#F2F4F7] text-[#5C6670] dark:bg-white/[0.06] dark:text-[#8E98A3]",
  };

  const renderBadge = (value: ExerciseAttributeValueEnum, color: string) => {
    return (
      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${color}`} key={value}>
        {getAttributeValueLabel(value, t)}
      </span>
    );
  };

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="flex max-h-[86dvh] max-w-2xl flex-col gap-0 overflow-hidden p-0 sm:p-0">
        <DialogHeader className="shrink-0 border-b border-black/[0.06] px-6 py-5 pr-14 dark:border-white/[0.08] sm:px-7">
          <DialogTitle className="flex flex-col gap-2.5 text-left">
            <span>{title}</span>
            <div className="flex flex-wrap gap-1.5">
              {type.map((type) => renderBadge(type, badgeColors.TYPE))}
              {pMuscles.map((pMuscle) => renderBadge(pMuscle, badgeColors.PRIMARY_MUSCLE))}
              {sMuscles.map((sMuscle) => renderBadge(sMuscle, badgeColors.SECONDARY_MUSCLE))}
              {equipment.map((eq) => renderBadge(eq, badgeColors.EQUIPMENT))}
              {mechanics.map((mechanic) => renderBadge(mechanic, badgeColors.MECHANICS_TYPE))}
            </div>
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="min-h-0 flex-1" viewportClassName="max-h-[calc(86dvh-108px)]">
          {/* @ts-expect-error Tabs shadcn */}
          <Tabs className="flex-1" onValueChange={setActiveTab} value={activeTab}>
            <div className="px-6 pt-5 sm:px-7">
            <TabsList className="grid w-full grid-cols-2 rounded-xl bg-[#F2F4F7] p-1 dark:bg-black">
              <TabsTrigger
                className="flex min-h-[38px] items-center justify-center gap-2 rounded-lg text-xs font-semibold data-[state=active]:bg-white data-[state=active]:text-[#1B7A5E] data-[state=active]:shadow-sm dark:data-[state=active]:bg-[#1A1D22] dark:data-[state=active]:text-[#22A07B]"
                value="video"
              >
                <Play size={15} />
                {t("statistics.tabs.video")}
              </TabsTrigger>
              <TabsTrigger
                className="flex min-h-[38px] items-center justify-center gap-2 rounded-lg text-xs font-semibold data-[state=active]:bg-white data-[state=active]:text-[#1B7A5E] data-[state=active]:shadow-sm dark:data-[state=active]:bg-[#1A1D22] dark:data-[state=active]:text-[#22A07B]"
                value="statistics"
              >
                <BarChart3 size={15} />
                {t("statistics.title") || "Statistics"}
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent className="mt-4" value="video">
            {/* Introduction */}
            {introduction && (
              <div
                className="prose prose-sm max-w-none px-6 pb-3 text-[#5C6670] dark:prose-invert dark:text-[#9CA6B0]"
                dangerouslySetInnerHTML={{ __html: introduction }}
              />
            )}

            {/* Video */}
            <div className="flex aspect-video w-full items-center justify-center bg-black">
              {videoUrl ? (
                youTubeEmbedUrl ? (
                  <iframe
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    className="h-full w-full border-0"
                    referrerPolicy="strict-origin-when-cross-origin"
                    src={youTubeEmbedUrl}
                    title={title ?? ""}
                  />
                ) : (
                  <video className="h-full w-full bg-black object-contain" controls playsInline preload="metadata" src={videoUrl} />
                )
              ) : (
                <div className="p-8 text-center text-sm text-white/75">{t("workout_builder.exercise.no_video_available")}</div>
              )}
            </div>

            {/* Instructions (description) */}
            {description && (
              <div
                className="prose prose-sm mt-2 max-w-none border-t border-black/[0.06] px-6 pb-6 pt-4 text-[#5C6670] dark:prose-invert dark:border-white/[0.08] dark:text-[#9CA6B0]"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            )}
          </TabsContent>

          <TabsContent className="mt-0" value="statistics">
            <div className="space-y-4 px-5 pb-6 pt-4 sm:px-6">
              {/* Header — title + timeframe aligned */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#1B7A5E]/12 text-[#1B7A5E] dark:bg-[#22A07B]/18 dark:text-[#22A07B]">
                    <BarChart3 className="h-4 w-4" />
                  </div>
                  <h3 className="truncate font-display text-base font-bold text-[#111518] dark:text-white sm:text-lg">
                    {t("statistics.performance_over_time")}
                  </h3>
                </div>
                <TimeframeSelector className="shrink-0" onSelect={setSelectedTimeframe} selected={selectedTimeframe} />
              </div>

              {/* Charts in card — lazy-mounted only when statistics tab is active */}
              <div className="rounded-2xl border border-black/[0.06] bg-[#F2F4F7]/60 p-3 dark:border-white/[0.08] dark:bg-black/50 sm:p-4">
                {activeTab === "statistics" && <ExerciseCharts exerciseId={exercise.id} timeframe={selectedTimeframe} />}
              </div>
            </div>
          </TabsContent>
        </Tabs>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
