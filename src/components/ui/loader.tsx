import type { SVGProps } from "react";

import { cn } from "@/shared/lib/utils";

interface LoaderProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * Apple HIG / SmartGym-inspired circular activity indicator with subtle track
 * and rounded-cap Pine Emerald arc (composite transform rotation only).
 */
export const Loader = ({ className, size = 22, ...props }: LoaderProps) => {
  return (
    <svg
      aria-hidden="true"
      className={cn("animate-spin text-[#1B7A5E] dark:text-[#22A07B]", className)}
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      {...props}
    >
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeOpacity="0.18" strokeWidth="2.5" />
      <path
        d="M12 2.5a9.5 9.5 0 0 1 9.5 9.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.5"
      />
    </svg>
  );
};
