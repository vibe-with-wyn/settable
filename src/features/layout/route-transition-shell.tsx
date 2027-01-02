"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

import {
  AppPageSkeleton,
  AuthForgotPasswordSkeleton,
  AuthResetPasswordSkeleton,
  AuthSignInSkeleton,
  AuthSignUpSkeleton,
  CalorieHubSkeleton,
  HeartRateZonesSkeleton,
  NutritionPageSkeleton,
  PricingPageSkeleton,
  ProfilePageSkeleton,
  ProgramsPageSkeleton,
  StatisticsPageSkeleton,
  ToolCalculatorSplitSkeleton,
  ToolsPageSkeleton,
} from "@/components/ui/page-skeletons";

const LOCALE_PREFIX_RE = /^\/(en|fr|es|pt|ru|zh-CN)(?=\/|$)/;

function normalizeAppPath(rawPath: string): string {
  const withoutLocale = rawPath.replace(LOCALE_PREFIX_RE, "") || "/";
  if (withoutLocale.length > 1 && withoutLocale.endsWith("/")) {
    return withoutLocale.slice(0, -1);
  }
  return withoutLocale;
}

function renderSkeletonForPath(normalizedPath: string): ReactNode {
  if (normalizedPath === "/nutrition" || normalizedPath.startsWith("/nutrition/")) {
    return <NutritionPageSkeleton />;
  }
  if (normalizedPath === "/programs" || normalizedPath.startsWith("/programs/")) {
    return <ProgramsPageSkeleton />;
  }
  if (normalizedPath === "/statistics" || normalizedPath.startsWith("/statistics/")) {
    return <StatisticsPageSkeleton />;
  }
  if (normalizedPath === "/tools") {
    return <ToolsPageSkeleton />;
  }
  if (normalizedPath === "/tools/calorie-calculator") {
    return <CalorieHubSkeleton />;
  }
  if (normalizedPath === "/tools/heart-rate-zones") {
    return <HeartRateZonesSkeleton />;
  }
  if (normalizedPath.startsWith("/tools/")) {
    return <ToolCalculatorSplitSkeleton />;
  }
  if (normalizedPath === "/premium" || normalizedPath.startsWith("/premium/")) {
    return <PricingPageSkeleton />;
  }
  if (normalizedPath === "/profile" || normalizedPath.startsWith("/profile/")) {
    return <ProfilePageSkeleton />;
  }
  if (normalizedPath === "/auth/signin" || normalizedPath === "/auth/login") {
    return <AuthSignInSkeleton />;
  }
  if (normalizedPath === "/auth/signup") {
    return <AuthSignUpSkeleton />;
  }
  if (normalizedPath === "/auth/forgot-password") {
    return <AuthForgotPasswordSkeleton />;
  }
  if (normalizedPath === "/auth/reset-password") {
    return <AuthResetPasswordSkeleton />;
  }
  return <AppPageSkeleton />;
}

/**
 * Client-side instant route skeleton shell.
 *
 * Next.js `loading.tsx` only appears after the server sends back the initial
 * response for the new URL, which leaves the old screen frozen during `next dev`
 * compilation or slow network requests. This wrapper swaps the main slot to the
 * destination route's matching skeleton on click (0ms) while keeping Header and
 * BottomNavigation mounted and interactive.
 */
export function RouteTransitionShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [pendingPath, setPendingPath] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  // Route committed by Next.js: clear pending skeleton immediately
  useEffect(() => {
    clearTimer();
    setPendingPath(null);
  }, [pathname]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download") || anchor.hasAttribute("data-no-skeleton")) {
        return;
      }

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }

      try {
        const currentUrl = new URL(window.location.href);
        const nextUrl = new URL(anchor.href, currentUrl);

        if (nextUrl.origin !== currentUrl.origin) return;
        if (nextUrl.pathname.startsWith("/api/")) return;

        const currentNormalized = normalizeAppPath(currentUrl.pathname);
        const nextNormalized = normalizeAppPath(nextUrl.pathname);

        // Clicking back to the currently active page cancels any in-flight skeleton
        if (nextNormalized === currentNormalized) {
          clearTimer();
          setPendingPath(null);
          return;
        }

        clearTimer();
        setPendingPath(nextNormalized);
        window.scrollTo({ top: 0, behavior: "instant" });

        // Failsafe if a navigation gets aborted by an offline error
        timeoutRef.current = setTimeout(() => {
          setPendingPath(null);
        }, 60000);
      } catch {
        // Ignore malformed URLs
      }
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
      clearTimer();
    };
  }, []);

  return (
    <>
      {pendingPath ? renderSkeletonForPath(pendingPath) : null}
      <div aria-hidden={Boolean(pendingPath)} className={pendingPath ? "hidden" : "flex flex-1 flex-col"}>
        {children}
      </div>
    </>
  );
}
