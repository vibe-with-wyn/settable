import { TFunction } from "locales/client";

export interface HeartRateZone {
  code: string;
  name: string;
  minHR: number;
  maxHR: number;
  color: string;
  barColor: string;
  badgeColor: string;
  description: string;
}

export interface HeartRateResults {
  maxHeartRate: number;
  zones: HeartRateZone[];
}

export function calculateHeartRateZones(age: number, t: TFunction): HeartRateResults {
  const maxHeartRate = 220 - age;

  const zones: HeartRateZone[] = [
    {
      code: "Z1",
      name: t("tools.heart-rate-zones.zones.warm_up.name"),
      minHR: Math.round(maxHeartRate * 0.5),
      maxHR: Math.round(maxHeartRate * 0.6),
      color: "text-[#0284C7] dark:text-[#38BDF8]",
      barColor: "bg-[#0284C7] dark:bg-[#38BDF8]",
      badgeColor: "bg-[#0284C7]/12 text-[#0284C7] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]",
      description: t("tools.heart-rate-zones.zones.warm_up.description"),
    },
    {
      code: "Z2",
      name: t("tools.heart-rate-zones.zones.fat_burn.name"),
      minHR: Math.round(maxHeartRate * 0.6),
      maxHR: Math.round(maxHeartRate * 0.7),
      color: "text-[#1B7A5E] dark:text-[#22A07B]",
      barColor: "bg-[#1B7A5E] dark:bg-[#22A07B]",
      badgeColor: "bg-[#1B7A5E]/12 text-[#1B7A5E] dark:bg-[#22A07B]/18 dark:text-[#22A07B]",
      description: t("tools.heart-rate-zones.zones.fat_burn.description"),
    },
    {
      code: "Z3",
      name: t("tools.heart-rate-zones.zones.aerobic.name"),
      minHR: Math.round(maxHeartRate * 0.7),
      maxHR: Math.round(maxHeartRate * 0.8),
      color: "text-[#D97706] dark:text-[#FBBF24]",
      barColor: "bg-[#D97706] dark:bg-[#FBBF24]",
      badgeColor: "bg-[#D97706]/12 text-[#D97706] dark:bg-[#FBBF24]/15 dark:text-[#FBBF24]",
      description: t("tools.heart-rate-zones.zones.aerobic.description"),
    },
    {
      code: "Z4",
      name: t("tools.heart-rate-zones.zones.anaerobic.name"),
      minHR: Math.round(maxHeartRate * 0.8),
      maxHR: Math.round(maxHeartRate * 0.9),
      color: "text-[#EA580C] dark:text-[#FB923C]",
      barColor: "bg-[#EA580C] dark:bg-[#FB923C]",
      badgeColor: "bg-[#EA580C]/12 text-[#EA580C] dark:bg-[#FB923C]/15 dark:text-[#FB923C]",
      description: t("tools.heart-rate-zones.zones.anaerobic.description"),
    },
    {
      code: "Z5",
      name: t("tools.heart-rate-zones.zones.vo2_max.name"),
      minHR: Math.round(maxHeartRate * 0.9),
      maxHR: maxHeartRate,
      color: "text-[#DC2626] dark:text-[#F87171]",
      barColor: "bg-[#DC2626] dark:bg-[#F87171]",
      badgeColor: "bg-[#DC2626]/12 text-[#DC2626] dark:bg-[#F87171]/15 dark:text-[#F87171]",
      description: t("tools.heart-rate-zones.zones.vo2_max.description"),
    },
  ];

  return {
    maxHeartRate,
    zones,
  };
}
