"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Dumbbell, Utensils, Grid, Activity, Hammer } from "lucide-react";
import { useCurrentLocale, useI18n } from "locales/client";

import { cn } from "@/shared/lib/utils";
import { paths } from "@/shared/constants/paths";

// Mobile-only Apple HIG frosted-glass tab bar (desktop uses top navigation in Header).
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
      isActive: pathname === paths.root || pathname === `/${locale}`,
    },
    {
      id: "nutrition",
      label: "Nutrition",
      href: `/${locale}/nutrition`,
      icon: Utensils,
      isActive: pathname.includes("/nutrition"),
    },
    {
      id: "programs",
      label: t("bottom_navigation.programs"),
      href: paths.programs,
      icon: Grid,
      isActive: pathname.includes(paths.programs),
    },
    {
      id: "statistics",
      label: t("bottom_navigation.statistics"),
      href: `/${locale}/statistics`,
      icon: Activity,
      isActive: pathname.includes("/statistics"),
    },
    {
      id: "tools",
      label: t("bottom_navigation.tools"),
      href: `/${locale}/tools`,
      icon: Hammer,
      isActive: pathname.includes("/tools"),
    },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed inset-x-0 bottom-0 z-nav border-t border-black/[0.07] bg-[#F2F4F7]/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#0B0D0F]/85 md:hidden"
    >
      <div className="mx-auto flex h-16 max-w-lg items-center justify-around px-2">
        {tabs.map((tab) => {
          const isActive = tab.isActive;
          const IconComponent = tab.icon;

          return (
            <Link
              className={cn(
                "flex min-h-[44px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 transition-colors duration-150",
                isActive
                  ? "text-[#1B7A5E] dark:text-[#22A07B]"
                  : "text-[#5C6670] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-[#F3F5F7]",
              )}
              href={tab.href}
              key={tab.id}
            >
              <span
                className={cn(
                  "flex h-7 w-11 items-center justify-center rounded-full transition-colors duration-150",
                  isActive && "bg-[#1B7A5E]/14 dark:bg-[#22A07B]/20",
                )}
              >
                <IconComponent size={18} strokeWidth={isActive ? 2.3 : 1.8} />
              </span>
              <span className={cn("max-w-full truncate text-[10px] leading-tight", isActive ? "font-semibold" : "font-medium")}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
