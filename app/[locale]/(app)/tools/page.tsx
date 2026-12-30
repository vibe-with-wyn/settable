import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ChevronRight, Syringe } from "lucide-react";
import { getI18n } from "locales/server";

import { CalculatorIcon, GymIcon, HeartIcon, ScanBarcodeIcon, StatsUpSquareIcon } from "@/components/icons/iconoir";

interface FitnessTool {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  href: string;
  comingSoon?: boolean;
  liveOverride?: {
    title: string;
    description: string;
    cta: string;
  };
}

const FITNESS_TOOLS: FitnessTool[] = [
  {
    id: "calorie-calculator",
    icon: CalculatorIcon,
    iconBg: "bg-[#3B82F6]/15 text-[#2563EB] dark:bg-[#3B82F6]/20 dark:text-[#60A5FA]",
    href: "/tools/calorie-calculator",
  },
  {
    id: "bmi-calculator",
    icon: HeartIcon,
    iconBg: "bg-[#EF4444]/15 text-[#DC2626] dark:bg-[#EF4444]/20 dark:text-[#F87171]",
    href: "/tools/bmi-calculator",
  },
  {
    id: "macro-calculator",
    icon: ScanBarcodeIcon,
    iconBg: "bg-[#1B7A5E]/15 text-[#1B7A5E] dark:bg-[#22A07B]/20 dark:text-[#22A07B]",
    href: "/nutrition",
    liveOverride: {
      title: "Macro & Barcode Tracker",
      description: "Scan food barcodes, search USDA and Open Food Facts, and log daily calories and macros.",
      cta: "Open Tracker",
    },
  },
  {
    id: "heart-rate-calculator",
    icon: StatsUpSquareIcon,
    iconBg: "bg-[#8B5CF6]/15 text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#A78BFA]",
    href: "/tools/heart-rate-zones",
  },
  {
    id: "peptide-calculator",
    icon: Syringe,
    iconBg: "bg-[#06B6D4]/15 text-[#0891B2] dark:bg-[#06B6D4]/20 dark:text-[#22D3EE]",
    href: "/tools/peptide-calculator",
  },
  {
    id: "one-rep-max",
    icon: GymIcon,
    iconBg: "bg-[#F59E0B]/15 text-[#D97706] dark:bg-[#F59E0B]/20 dark:text-[#FBBF24]",
    href: "/statistics",
    liveOverride: {
      title: "1RM & Volume Charts",
      description: "Estimated 1-rep max and weekly volume pulled straight from your logged sets.",
      cta: "View Charts",
    },
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const t = await getI18n();

  return {
    title: t("tools.meta.title"),
    description: t("tools.meta.description"),
    keywords: t("tools.meta.keywords"),
  };
}

export default async function ToolsPage() {
  const t = await getI18n();

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 py-6 sm:py-10">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-3xl">{t("tools.title")}</h1>
        <p className="text-sm text-[#5C6670] dark:text-[#8E98A3]">{t("tools.subtitle")}</p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {FITNESS_TOOLS.map((tool) => {
          const Icon = tool.icon;
          const title = tool.liveOverride?.title ?? t(`tools.${tool.id}.title` as keyof typeof t);
          const description = tool.liveOverride?.description ?? t(`tools.${tool.id}.description` as keyof typeof t);
          const cta = tool.liveOverride?.cta ?? t("tools.try_now");

          return (
            <Link
              className="group flex flex-col justify-between rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-colors duration-150 hover:border-[#1B7A5E]/40 dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none dark:hover:border-[#22A07B]/45 !no-underline"
              href={tool.href}
              key={tool.id}
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${tool.iconBg}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <ChevronRight className="h-4 w-4 text-[#8E98A3] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#1B7A5E] dark:group-hover:text-[#22A07B]" />
                </div>

                <h2 className="text-lg font-bold tracking-tight text-[#111518] dark:text-white">{title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">{description}</p>
              </div>

              <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#1B7A5E] dark:text-[#22A07B]">
                <span>{cta}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
