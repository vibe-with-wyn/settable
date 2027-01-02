import { Star } from "lucide-react";

import { cn } from "@/shared/lib/utils";

interface StarButtonProps {
  isActive: boolean;
  isLoading: boolean;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  ariaLabel?: string;
  title?: string;
  children?: React.ReactNode;
}

export function StarButton({ isActive, isLoading, onClick, className, ariaLabel, title, children }: StarButtonProps) {
  return (
    <button
      aria-label={ariaLabel}
      aria-pressed={isActive}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-colors disabled:opacity-50",
        isActive
          ? "border-amber-500/40 bg-amber-500/[0.14] text-amber-500 hover:bg-amber-500/20 dark:border-amber-400/40 dark:bg-amber-400/[0.16] dark:text-amber-400"
          : "border-black/[0.08] bg-[#F2F4F7]/70 text-[#5C6670] hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-500 dark:border-white/[0.09] dark:bg-black/50 dark:text-[#8E98A3] dark:hover:border-amber-400/40 dark:hover:text-amber-400",
        className,
      )}
      disabled={isLoading}
      onClick={onClick}
      title={title}
      type="button"
    >
      <Star
        className={cn("h-4 w-4 shrink-0 transition-transform duration-150", isLoading && "animate-pulse")}
        fill={isActive ? "currentColor" : "none"}
      />
      {children}
    </button>
  );
}
