import React from "react";

import { cn } from "@/shared/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
  rounded?: string;
}

/**
 * Settable OLED / Apple HIG composite-only shimmer skeleton.
 * Animates a GPU-composited ::after transform sweep without layout reflows.
 */
export function Skeleton({ width, height, rounded = "rounded-xl", className, ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("skeleton-shimmer", rounded, className)}
      style={{
        width,
        height,
        ...props.style,
      }}
      {...props}
    />
  );
}
