"use client";

import { useEffect, useRef, useState } from "react";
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
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const userAvatar = session.data?.user?.email?.substring(0, 2).toUpperCase() || "";
  const isPremium = premiumStatus?.isPremium ?? false;

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [menuOpen]);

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
    setMenuOpen(false);
    logout.mutate();
  };

  return (
    <>
      <header className="sticky top-0 z-nav w-full border-b border-black/[0.06] bg-[#F2F4F7]/85 backdrop-blur-2xl dark:border-white/[0.08] dark:bg-black/85">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link
            className="group flex shrink-0 items-center gap-2.5 rounded-xl py-1 pr-2 transition-opacity duration-150 hover:opacity-90 !no-underline"
            href="/"
          >
            <SettableLogo className="h-7 w-7 transition-transform duration-150 group-hover:scale-105" size={28} />
            <span className="font-display text-[21px] font-bold tracking-[-0.02em] text-[#111518] dark:text-white">Settable</span>
          </Link>

          {/* Desktop Primary Navigation (Apple HIG clean segmented bar) */}
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <Link
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 !no-underline",
                    tab.isActive
                      ? "bg-[#1B7A5E]/12 font-semibold text-[#1B7A5E] dark:bg-[#22A07B]/20 dark:text-[#22A07B]"
                      : "text-[#5C6670] hover:bg-black/[0.04] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:bg-white/[0.07] dark:hover:text-white",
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
            <WorkoutStreakHeader className="mr-1 hidden sm:flex" />

            <button
              aria-label="Import workout CSV"
              className="hidden h-9 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-3 text-xs font-semibold text-[#111518] transition-colors duration-150 hover:border-[#1B7A5E]/40 hover:text-[#1B7A5E] dark:border-white/[0.09] dark:bg-[#121417] dark:text-white dark:hover:border-[#22A07B]/50 dark:hover:text-[#22A07B] lg:inline-flex"
              onClick={() => setImportOpen(true)}
              type="button"
            >
              <Upload className="h-3.5 w-3.5 text-[#1B7A5E] dark:text-[#22A07B]" />
              Import CSV
            </button>

            <ReleaseNotesDialog />
            <ThemeToggle />
            <LanguageSelector />

            {/* Custom Apple HIG Account Popover (no DaisyUI dropdown) */}
            <div className="relative ml-0.5" ref={menuRef}>
              <button
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label={t("commons.profile")}
                className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#1B7A5E] text-xs font-semibold text-white transition-transform duration-150 hover:scale-[1.04] active:scale-[0.96] dark:bg-[#22A07B] dark:text-[#05130e]"
                onClick={() => setMenuOpen((prev) => !prev)}
                type="button"
              >
                {userAvatar || <User className="h-4 w-4" />}
                {isPremium && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400">
                    <Crown className="h-2.5 w-2.5 text-amber-950" />
                  </span>
                )}
              </button>

              {menuOpen && (
                <div
                  className="absolute right-0 mt-2.5 w-56 origin-top-right rounded-2xl border border-black/[0.08] bg-white/95 p-1.5 text-[#111518] shadow-2xl backdrop-blur-2xl dark:border-white/[0.1] dark:bg-[#121417]/95 dark:text-white"
                  role="menu"
                >
                  <Link
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-[#111518] transition-colors hover:bg-black/[0.04] dark:text-white dark:hover:bg-white/[0.07] !no-underline"
                    href="/profile"
                    onClick={() => setMenuOpen(false)}
                    role="menuitem"
                  >
                    <User className="h-4 w-4 text-[#5C6670] dark:text-[#8E98A3]" />
                    <span>{t("commons.profile")}</span>
                  </Link>

                  <button
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#111518] transition-colors hover:bg-black/[0.04] dark:text-white dark:hover:bg-white/[0.07]"
                    onClick={() => {
                      setMenuOpen(false);
                      setImportOpen(true);
                    }}
                    role="menuitem"
                    type="button"
                  >
                    <Upload className="h-4 w-4 text-[#1B7A5E] dark:text-[#22A07B]" />
                    <span>Import CSV</span>
                  </button>

                  <Link
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-[#111518] transition-colors hover:bg-black/[0.04] dark:text-white dark:hover:bg-white/[0.07] !no-underline"
                    href={isPremium ? "/api/premium/billing-portal" : "/premium"}
                    onClick={async (e) => {
                      setMenuOpen(false);
                      if (!isPremium) return;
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
                    }}
                    role="menuitem"
                  >
                    {isPremium ? (
                      <>
                        <Crown className="h-4 w-4 text-amber-500" />
                        <span>{t("commons.manage_subscription")}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 text-[#1B7A5E] dark:text-[#22A07B]" />
                        <span>Settable Pro</span>
                      </>
                    )}
                  </Link>

                  <div className="my-1.5 h-px bg-black/[0.06] dark:bg-white/[0.08]" />

                  {!session.data && !session.isPending ? (
                    <>
                      <Link
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-[#111518] transition-colors hover:bg-black/[0.04] dark:text-white dark:hover:bg-white/[0.07] !no-underline"
                        href="/auth/signin"
                        onClick={() => setMenuOpen(false)}
                        role="menuitem"
                      >
                        <LogIn className="h-4 w-4 text-[#5C6670] dark:text-[#8E98A3]" />
                        <span>{t("commons.login")}</span>
                      </Link>
                      <Link
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-[#111518] transition-colors hover:bg-black/[0.04] dark:text-white dark:hover:bg-white/[0.07] !no-underline"
                        href="/auth/signup"
                        onClick={() => setMenuOpen(false)}
                        role="menuitem"
                      >
                        <UserPlus className="h-4 w-4 text-[#5C6670] dark:text-[#8E98A3]" />
                        <span>{t("commons.register")}</span>
                      </Link>
                    </>
                  ) : (
                    <button
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-500/10 dark:text-red-400"
                      onClick={handleSignOut}
                      role="menuitem"
                      type="button"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>{t("commons.logout")}</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      <WorkoutImportModal onClose={() => setImportOpen(false)} open={importOpen} />
    </>
  );
};
