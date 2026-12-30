"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Activity,
  Crown,
  Dumbbell,
  Grid,
  Hammer,
  LogIn,
  LogOut,
  Sparkles,
  Upload,
  User,
  UserPlus,
  Utensils,
} from "lucide-react";
import { useCurrentLocale, useI18n } from "locales/client";

import { LanguageSelector } from "@/widgets/language-selector/language-selector";
import { cn } from "@/shared/lib/utils";
import { usePremiumStatus } from "@/shared/lib/premium/use-premium";
import { paths } from "@/shared/constants/paths";
import { ThemeToggle } from "@/features/theme/ThemeToggle";
import { ReleaseNotesDialog } from "@/features/release-notes";
import WorkoutStreakHeader from "@/features/layout/workout-streak-header";
import { useLogout } from "@/features/auth/model/useLogout";
import { useSession } from "@/features/auth/lib/auth-client";
import { WorkoutImportModal } from "@/features/workout-import/ui/WorkoutImportModal";
import { Link } from "@/components/ui/link";
import { SettableLogo } from "@/components/brand/SettableLogo";

export const Header = () => {
  const pathname = usePathname();
  const locale = useCurrentLocale();
  const session = useSession();
  const logout = useLogout();
  const t = useI18n();
  const { data: premiumStatus } = usePremiumStatus();
  const [importOpen, setImportOpen] = useState(false);

  const userAvatar = session.data?.user?.email?.substring(0, 2).toUpperCase() || "";
  const isPremium = premiumStatus?.isPremium ?? false;

  const navTabs = [
    {
      id: "workouts",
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

  const handleSignOut = () => {
    logout.mutate();
  };

  const handleCloseDropdown = () => {
    const element = document.activeElement as HTMLElement;
    if (!element) return;
    element.blur();
  };

  return (
    <>
      <header className="sticky top-0 z-nav w-full border-b border-black/[0.06] bg-[#F2F4F7]/80 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#0B0D0F]/80">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link
            className="group flex shrink-0 items-center gap-2.5 rounded-xl py-1 pr-2 transition-opacity hover:opacity-90 !no-underline"
            href="/"
          >
            <SettableLogo className="h-7 w-7 transition-transform duration-200 group-hover:scale-105" size={28} />
            <span className="text-[17px] font-bold tracking-tight text-[#111518] dark:text-[#F3F5F7]">Settable</span>
          </Link>

          {/* Desktop Primary Navigation (Apple HIG translucent segmented bar) */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <Link
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 !no-underline",
                    tab.isActive
                      ? "bg-[#1B7A5E]/12 text-[#1B7A5E] dark:bg-[#22A07B]/18 dark:text-[#22A07B] font-semibold"
                      : "text-[#5C6670] hover:bg-black/[0.04] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:bg-white/[0.06] dark:hover:text-[#F3F5F7]",
                  )}
                  href={tab.href}
                  key={tab.id}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={tab.isActive ? 2.25 : 1.9} />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            <WorkoutStreakHeader className="hidden sm:flex mr-1" />

            <button
              aria-label="Import workout CSV"
              className="hidden lg:inline-flex h-9 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border border-black/[0.08] bg-white/80 px-3 text-xs font-semibold text-[#111518] transition-colors hover:border-[#1B7A5E]/40 hover:text-[#1B7A5E] dark:border-white/[0.08] dark:bg-[#15181C] dark:text-[#F3F5F7] dark:hover:border-[#22A07B]/40 dark:hover:text-[#22A07B]"
              onClick={() => setImportOpen(true)}
              type="button"
            >
              <Upload className="h-3.5 w-3.5 text-[#1B7A5E] dark:text-[#22A07B]" />
              Import CSV
            </button>

            <ReleaseNotesDialog />
            <ThemeToggle />
            <LanguageSelector />

            <div className="dropdown dropdown-end ml-0.5">
              <div className="tooltip tooltip-bottom" data-tip={t("commons.profile")}>
                <button
                  aria-label={t("commons.profile")}
                  className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#1B7A5E] text-xs font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.97] dark:bg-[#22A07B] dark:text-[#06140f]"
                  tabIndex={0}
                  type="button"
                >
                  {userAvatar || <User className="h-4 w-4" />}
                  {isPremium && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400">
                      <Crown className="h-2.5 w-2.5 text-amber-950" />
                    </span>
                  )}
                </button>
              </div>

              <ul
                className="dropdown-content menu menu-sm z-50 mt-2.5 w-52 rounded-2xl border border-black/[0.08] bg-white/95 p-1.5 text-[#111518] shadow-xl backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#15181C]/95 dark:text-[#F3F5F7]"
                onClick={handleCloseDropdown}
                tabIndex={0}
              >
                <li>
                  <Link className="rounded-xl px-3 py-2 text-sm !no-underline" href="/profile" size="base" variant="nav">
                    <User className="h-4 w-4 text-[#5C6670] dark:text-[#8E98A3]" />
                    {t("commons.profile")}
                  </Link>
                </li>
                <li>
                  <button
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#111518] hover:bg-black/[0.04] dark:text-[#F3F5F7] dark:hover:bg-white/[0.06]"
                    onClick={() => setImportOpen(true)}
                    type="button"
                  >
                    <Upload className="h-4 w-4 text-[#1B7A5E] dark:text-[#22A07B]" />
                    Import CSV
                  </button>
                </li>

                <li>
                  <Link
                    className="rounded-xl px-3 py-2 text-sm !no-underline"
                    href={isPremium ? "/api/premium/billing-portal" : "/premium"}
                    size="base"
                    variant="nav"
                    {...(isPremium && {
                      onClick: async (e) => {
                        e.preventDefault();
                        try {
                          const response = await fetch("/api/premium/billing-portal", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ returnUrl: window.location.origin + "/profile" }),
                          });
                          const data = await response.json();
                          if (data.success && data.url) {
                            window.location.href = data.url;
                          }
                        } catch (error) {
                          console.error("Error opening billing portal:", error);
                        }
                      },
                    })}
                  >
                    {isPremium ? (
                      <>
                        <Crown className="h-4 w-4 text-amber-500" />
                        {t("commons.manage_subscription")}
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 text-[#1B7A5E] dark:text-[#22A07B]" />
                        Settable Pro
                      </>
                    )}
                  </Link>
                </li>

                <hr className="my-1 border-black/[0.06] dark:border-white/[0.07]" />

                {!session.data && !session.isPending ? (
                  <>
                    <li>
                      <Link className="rounded-xl px-3 py-2 text-sm !no-underline" href="/auth/signin" size="base" variant="nav">
                        <LogIn className="h-4 w-4 text-[#5C6670] dark:text-[#8E98A3]" />
                        {t("commons.login")}
                      </Link>
                    </li>
                    <li>
                      <Link className="rounded-xl px-3 py-2 text-sm !no-underline" href="/auth/signup" size="base" variant="nav">
                        <UserPlus className="h-4 w-4 text-[#5C6670] dark:text-[#8E98A3]" />
                        {t("commons.register")}
                      </Link>
                    </li>
                  </>
                ) : (
                  <li>
                    <button
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-[#111518] hover:bg-black/[0.04] dark:text-[#F3F5F7] dark:hover:bg-white/[0.06]"
                      onClick={handleSignOut}
                      type="button"
                    >
                      <LogOut className="h-4 w-4 text-[#5C6670] dark:text-[#8E98A3]" />
                      {t("commons.logout")}
                    </button>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </header>
      <WorkoutImportModal onClose={() => setImportOpen(false)} open={importOpen} />
    </>
  );
};
