"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Dumbbell, Utensils, Grid, Activity, Hammer } from "lucide-react";
import { useCurrentLocale, useI18n } from "locales/client";

import { cn } from "@/shared/lib/utils";
import { paths } from "@/shared/constants/paths";

export function BottomNavigation() {
  const pathname = usePathname();
  const t = useI18n();
  const locale = useCurrentLocale();

  const tabs = [
    {
      id: "workout-builder",
      label: t("bottom_navigation.workouts"),
      href: paths.root,
      icon: Dumbbell,
      description: t("bottom_navigation.workouts_tooltip"),
      isActive: pathname === paths.root || pathname === `/${locale}`,
    },
    {
      id: "nutrition",
      label: "Nutrition",
      href: `/${locale}/nutrition`,
      icon: Utensils,
      description: "Daily calories, macros, barcode scan & AI meal log",
      isActive: pathname.includes("/nutrition"),
    },
    {
      id: "programs",
      label: t("bottom_navigation.programs"),
      href: `${paths.programs}`,
      icon: Grid,
      description: t("bottom_navigation.programs_tooltip"),
      isActive: pathname.includes(paths.programs),
    },
    {
      id: "statistics",
      label: t("bottom_navigation.statistics"),
      href: `/${locale}/statistics`,
      icon: Activity,
      description: t("bottom_navigation.statistics_tooltip"),
      isActive: pathname.includes("/statistics"),
    },
    {
      id: "tools",
      label: t("bottom_navigation.tools"),
      href: `/${locale}/tools`,
      icon: Hammer,
      description: t("bottom_navigation.tools_tooltip"),
      isActive: pathname.includes("/tools"),
    },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 z-nav w-full max-w-3xl -translate-x-1/2 bg-[#F8F9FA]/95 dark:bg-[#111315]/95 backdrop-blur-xl border-t border-[#DCE2E6] dark:border-[#282E34]">
      <div className="relative flex h-16 items-center px-1 sm:px-3">
        <div className="flex w-full justify-around items-center gap-1 sm:gap-2">
          {tabs.map((tab) => {
            const isActive = tab.isActive;
            const IconComponent = tab.icon;

            return (
              <Link
                className={cn(
                  "group relative flex flex-col items-center gap-0.5 sm:gap-1 flex-1 min-w-0 px-1 sm:px-3 py-1.5 rounded-xl transition-colors duration-150",
                  isActive
                    ? "bg-[#E6F4EF] dark:bg-[#132B24] text-[#1B7A5E] dark:text-[#22A07B]"
                    : "text-[#5C6670] dark:text-[#94A0AB] hover:bg-[#EDF0F2] dark:hover:bg-[#1A1E22] hover:text-[#161A1D] dark:hover:text-[#F1F3F5]",
                )}
                href={tab.href}
                key={tab.id}
              >
                {isActive && (
                  <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-[#1B7A5E] dark:bg-[#22A07B]" />
                )}

                <div
                  className={cn(
                    "relative flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full transition-colors duration-150",
                    isActive
                      ? "bg-[#1B7A5E] dark:bg-[#22A07B] text-white dark:text-[#0B1411]"
                      : "text-current",
                  )}
                >
                  <IconComponent size={isActive ? 15 : 14} strokeWidth={isActive ? 2.4 : 2} />
                </div>

                <span className="text-[10px] sm:text-xs font-semibold leading-tight truncate max-w-full text-center">
                  {tab.label}
                </span>

                <div
                  className={cn(
                    "absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-[#161A1D] text-[#F8F9FA] text-xs rounded-lg opacity-0 pointer-events-none transition-all duration-150 whitespace-nowrap z-50",
                    "hidden sm:block sm:group-hover:opacity-100 sm:group-hover:-translate-y-1",
                  )}
                >
                  {tab.description}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
