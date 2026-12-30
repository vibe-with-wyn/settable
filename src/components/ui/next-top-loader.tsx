"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import { Loader } from "@/components/ui/loader";

export type NextTopLoaderProps = {
  color?: string;
  initialPosition?: number;
  crawlSpeed?: number;
  height?: number;
  crawl?: boolean;
  showSpinner?: boolean;
  easing?: string;
  speed?: number;
  shadow?: string | false;
  delay?: number;
};

const isSameDocumentHash = (currentUrl: string, newUrl: string) => {
  try {
    const a = new URL(currentUrl);
    const b = new URL(newUrl);
    return a.origin === b.origin && a.pathname === b.pathname && a.search === b.search && a.hash !== b.hash;
  } catch {
    return false;
  }
};

/**
 * Modern Apple HIG / Dynamic-Island-inspired route transition indicator.
 * Replaces the legacy nprogress top linear bar:
 * - Never flashes on instant navigations (waits `delay` ms, default 140ms)
 * - Uses only GPU-composited `transform` and `opacity` (zero layout/width reflows)
 * - Displays a sleek frosted-glass activity capsule just beneath the sticky header
 */
export const NextTopLoader = ({ delay = 140 }: NextTopLoaderProps) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const failSafeRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (failSafeRef.current) {
      clearTimeout(failSafeRef.current);
      failSafeRef.current = null;
    }
  };

  // Route finished navigating — dismiss smoothly
  useEffect(() => {
    clearTimers();
    setVisible(false);
  }, [pathname, searchParams]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      try {
        const currentUrl = window.location.href;
        const resolved = new URL(anchor.href, currentUrl);
        if (resolved.origin !== window.location.origin) return;
        if (resolved.href === currentUrl || isSameDocumentHash(currentUrl, resolved.href)) return;

        clearTimers();
        timerRef.current = setTimeout(() => {
          setVisible(true);
        }, Math.max(80, delay));

        // Safety auto-dismiss if a transition is aborted
        failSafeRef.current = setTimeout(() => {
          setVisible(false);
        }, 8000);
      } catch {
        // Ignore malformed URLs
      }
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
      clearTimers();
    };
  }, [delay]);

  return (
    <div
      aria-hidden={!visible}
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 top-[64px] z-[60] flex justify-center px-4 transition-[opacity,transform] duration-200 ease-out ${
        visible ? "translate-y-0 scale-100 opacity-100" : "-translate-y-2 scale-95 opacity-0"
      }`}
      role="status"
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/90 px-3.5 py-1.5 shadow-lg shadow-black/[0.08] backdrop-blur-2xl dark:border-white/[0.12] dark:bg-[#121417]/90 dark:shadow-black/50">
        <Loader size={15} />
        <span className="h-1.5 w-10 overflow-hidden rounded-full bg-[#1B7A5E]/15 dark:bg-[#22A07B]/20">
          <span className="skeleton-shimmer block h-full w-full rounded-full bg-[#1B7A5E]/60 dark:bg-[#22A07B]/70" />
        </span>
      </div>
    </div>
  );
};
