"use client";

import { useScrollToTop } from "@/shared/hooks/useScrollToTop";

interface ScrollToTopButtonProps {
  text: string;
}

export function ScrollToTopButton({ text }: ScrollToTopButtonProps) {
  const scrollToTop = useScrollToTop();

  return (
    <button
      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#1B7A5E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15634B] active:opacity-90 dark:bg-[#22A07B] dark:hover:bg-[#1B7A5E]"
      onClick={scrollToTop}
      type="button"
    >
      {text}
    </button>
  );
}
