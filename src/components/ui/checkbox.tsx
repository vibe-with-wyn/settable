"use client";

import * as React from "react";

import { cn } from "@/shared/lib/utils";

export interface CheckboxProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  invalid?: boolean;
}

/**
 * Modern non-native custom checkbox following Apple HIG.
 * Renders an accessible button[role="checkbox"] with crisp surface contrast,
 * Pine Emerald checked fill, and GPU-composited checkmark motion.
 */
const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  ({ checked = false, onCheckedChange, invalid = false, disabled = false, className, onClick, ...props }, ref) => {
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      if (!disabled) {
        onCheckedChange?.(!checked);
      }
      onClick?.(event);
    };

    return (
      <button
        aria-checked={checked}
        aria-invalid={invalid || undefined}
        className={cn(
          "group relative inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5.5px] border transition-[background-color,border-color,box-shadow,transform] duration-150 ease-out active:scale-[0.92] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/35 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F4F7] disabled:cursor-not-allowed disabled:opacity-45 dark:focus-visible:ring-[#22A07B]/40 dark:focus-visible:ring-offset-black",
          checked
            ? "border-[#1B7A5E] bg-[#1B7A5E] text-white shadow-[0_1px_2px_rgba(27,122,94,0.28)] hover:border-[#15634C] hover:bg-[#15634C] dark:border-[#22A07B] dark:bg-[#22A07B] dark:text-[#05130e] dark:shadow-none dark:hover:border-[#1D8C6B] dark:hover:bg-[#1D8C6B]"
            : invalid
              ? "border-[#DC2626] bg-white hover:border-[#B91C1C] dark:border-[#E5484D] dark:bg-[#121519] dark:hover:border-[#F87171]"
              : "border-black/[0.2] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] hover:border-black/[0.36] dark:border-white/[0.2] dark:bg-[#121519] dark:shadow-none dark:hover:border-white/[0.38]",
          className,
        )}
        data-state={checked ? "checked" : "unchecked"}
        disabled={disabled}
        onClick={handleClick}
        ref={ref}
        role="checkbox"
        type="button"
        {...props}
      >
        <svg
          aria-hidden="true"
          className={cn(
            "h-3 w-3 transition-[opacity,transform] duration-150 ease-out motion-reduce:transition-none",
            checked ? "scale-100 opacity-100" : "scale-50 opacity-0",
          )}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.75}
          viewBox="0 0 14 14"
        >
          <path d="M2.75 7.25L5.75 10.25L11.25 3.75" />
        </svg>
      </button>
    );
  },
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
