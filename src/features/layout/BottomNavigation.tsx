"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useCurrentLocale, useI18n } from "locales/client";

import { cn } from "@/shared/lib/utils";
import { GymIcon, StatsUpSquareIcon, UtensilsIcon, ViewGridIcon, WrenchIcon } from "@/components/icons/iconoir";

/**
 * Unified Bottom Navigation:
 * - Mobile (< md): Edge-to-edge frosted-glass tab bar with safe-area padding.
 * - Desktop (md+): Centered floating glass dock pill with locale-prefixed links
 *   and instant optimistic tab highlight while the destination skeleton loads.
 */
export function BottomNavigation() {
  const pathname = usePathname();
  const t = useI18n();
  const locale = useCurrentLocale();
  const [pendingTabId, setPendingTabId] = useState<string | null>(null);

  useEffect(() => {
    setPendingTabId(null);
  }, [pathname]);

  const tabs = [
    {
      id: "workout-builder",
      label: t("bottom_navigation.workouts"),
      href: `/${locale}`,
      icon: GymIcon,
      isRouteActive: pathname === "/" || pathname === `/${locale}`,
    },
    {
      id: "nutrition",
      label: "Nutrition",
      href: `/${locale}/nutrition`,
      icon: UtensilsIcon,
      isRouteActive: pathname.includes("/nutrition"),
    },
    {
      id: "programs",
      label: t("bottom_navigation.programs"),
      href: `/${locale}/programs`,
      icon: ViewGridIcon,
      isRouteActive: pathname.includes("/programs"),
    },
    {
      id: "statistics",
      label: t("bottom_navigation.statistics"),
      href: `/${locale}/statistics`,
      icon: StatsUpSquareIcon,
      isRouteActive: pathname.includes("/statistics"),
    },
    {
      id: "tools",
      label: t("bottom_navigation.tools"),
      href: `/${locale}/tools`,
      icon: WrenchIcon,
      isRouteActive: pathname.includes("/tools"),
    },
  ];

  return (
    <nav
      aria-label="Primary Navigation"
      className={cn(
        "fixed inset-x-0 bottom-0 z-nav border-t border-black/[0.07] bg-[#F2F4F7]/92 pb-[env(safe-area-inset-bottom)] backdrop-blur-2xl dark:border-white/[0.09] dark:bg-black/92",
        "md:inset-x-auto md:bottom-5 md:left-1/2 md:w-auto md:-translate-x-1/2 md:rounded-full md:border md:border-black/[0.09] md:bg-white/88 md:p-1.5 md:pb-1.5 md:shadow-[0_14px_38px_rgba(16,24,40,0.12)] dark:md:border-white/[0.11] dark:md:bg-[#121417]/90 dark:md:shadow-[0_16px_42px_rgba(0,0,0,0.72)]",
      )}
    >
      <div className="mx-auto flex h-16 max-w-lg items-center justify-around px-2 md:h-auto md:max-w-none md:justify-center md:gap-1 md:px-0">
        {tabs.map((tab) => {
          const isActive = pendingTabId ? pendingTabId === tab.id : tab.isRouteActive;
          const IconComponent = tab.icon;

          return (
            <Link
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "group flex min-h-[44px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 transition-[background-color,color,transform] duration-150 !no-underline active:scale-[0.97]",
                "md:min-h-[42px] md:flex-initial md:flex-row md:gap-2 md:rounded-full md:px-4 md:py-2",
                isActive
                  ? "text-[#1B7A5E] dark:text-[#22A07B] md:bg-[#1B7A5E]/12 dark:md:bg-[#22A07B]/20"
                  : "text-[#5C6670] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-[#F5F7F9] md:hover:bg-black/[0.05] dark:md:hover:bg-white/[0.08]",
              )}
              href={tab.href}
              key={tab.id}
              onClick={() => {
                setPendingTabId(tab.isRouteActive ? null : tab.id);
              }}
              prefetch
            >
              <span
                className={cn(
                  "flex h-7 w-11 items-center justify-center rounded-full transition-colors duration-150 md:h-auto md:w-auto md:bg-transparent dark:md:bg-transparent",
                  isActive && "bg-[#1B7A5E]/14 dark:bg-[#22A07B]/20",
                )}
              >
                <IconComponent className="h-[18px] w-[18px] md:h-4 md:w-4" strokeWidth={isActive ? 2.3 : 1.85} />
              </span>
              <span
                className={cn(
                  "max-w-full truncate text-[10px] leading-tight md:text-sm md:leading-none",
                  isActive ? "font-semibold" : "font-medium",
                )}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
