"use client";

import { useEffect, useRef, useState } from "react";
import { Crown, LogIn, LogOut, UserPlus } from "lucide-react";
import { useI18n } from "locales/client";

import { LanguageSelector } from "@/widgets/language-selector/language-selector";
import { usePremiumStatus } from "@/shared/lib/premium/use-premium";
import { ThemeToggle } from "@/features/theme/ThemeToggle";
import { ReleaseNotesDialog } from "@/features/release-notes";
import WorkoutStreakHeader from "@/features/layout/workout-streak-header";
import { useLogout } from "@/features/auth/model/useLogout";
import { useSession } from "@/features/auth/lib/auth-client";
import { WorkoutImportModal } from "@/features/workout-import/ui/WorkoutImportModal";
import { Link } from "@/components/ui/link";
import { SparksIcon, UploadIcon, UserIcon } from "@/components/icons/iconoir";
import { SettableLogo } from "@/components/brand/SettableLogo";

export const Header = () => {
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

          {/* Right Global Utilities & Account Cluster */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <WorkoutStreakHeader className="mr-0.5 hidden sm:flex" />

            <button
              aria-label="Import workout CSV"
              className="hidden h-9 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-3.5 text-xs font-semibold text-[#111518] transition-[background-color,border-color,color,transform] duration-150 hover:border-[#1B7A5E]/40 hover:text-[#1B7A5E] active:scale-[0.98] dark:border-white/[0.09] dark:bg-[#121417] dark:text-white dark:hover:border-[#22A07B]/50 dark:hover:text-[#22A07B] sm:inline-flex"
              onClick={() => setImportOpen(true)}
              type="button"
            >
              <UploadIcon className="h-3.5 w-3.5 text-[#1B7A5E] dark:text-[#22A07B]" />
              Import CSV
            </button>

            <div className="flex items-center gap-0.5 rounded-full border border-black/[0.06] bg-white/80 p-0.5 dark:border-white/[0.08] dark:bg-[#121417]/80">
              <ReleaseNotesDialog />
              <ThemeToggle />
              <LanguageSelector />
            </div>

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
                {userAvatar || <UserIcon className="h-4 w-4" />}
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
                    <UserIcon className="h-4 w-4 text-[#5C6670] dark:text-[#8E98A3]" />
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
                    <UploadIcon className="h-4 w-4 text-[#1B7A5E] dark:text-[#22A07B]" />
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
                        <SparksIcon className="h-4 w-4 text-[#1B7A5E] dark:text-[#22A07B]" />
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
