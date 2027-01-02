"use client";

import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

import { cn } from "@/shared/lib/utils";

const TooltipProvider = ({
  delayDuration = 180,
  skipDelayDuration = 250,
  ...props
}: React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Provider>) => (
  <TooltipPrimitive.Provider delayDuration={delayDuration} skipDelayDuration={skipDelayDuration} {...props} />
);

const TooltipRoot = TooltipPrimitive.Root;

const Tooltip = TooltipPrimitive.Root;

const TooltipTrigger = TooltipPrimitive.Trigger;

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 8, collisionPadding = 12, ...props }, ref) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content
      className={cn(
        "z-[60] select-none overflow-hidden rounded-[10px] border border-black/[0.08] bg-white/95 px-2.5 py-1.5 text-[12px] font-medium leading-[1.3] tracking-[-0.005em] text-[#111518] shadow-[0_8px_24px_-4px_rgba(15,23,42,0.12),0_2px_6px_-1px_rgba(15,23,42,0.06)] backdrop-blur-xl dark:border-white/[0.11] dark:bg-[#16191D]/95 dark:text-[#F5F7F9] dark:shadow-[0_12px_32px_-4px_rgba(0,0,0,0.65),0_2px_8px_rgba(0,0,0,0.4)]",
        "animate-in fade-in-0 zoom-in-[0.96] duration-150 ease-out data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.96] data-[state=closed]:duration-100 data-[side=bottom]:slide-in-from-top-1 data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1 data-[side=top]:slide-in-from-bottom-1 motion-reduce:animate-none",
        className,
      )}
      collisionPadding={collisionPadding}
      ref={ref}
      sideOffset={sideOffset}
      {...props}
    />
  </TooltipPrimitive.Portal>
));
TooltipContent.displayName = TooltipPrimitive.Content.displayName;

const InlineTooltip = ({
  children,
  title,
  delayDuration,
  className,
  side = "top",
  sideOffset = 8,
  align = "center",
  disabled = false,
}: React.PropsWithChildren<{
  title: React.ReactNode;
  delayDuration?: number;
  className?: string;
  side?: "top" | "bottom" | "left" | "right";
  sideOffset?: number;
  align?: "start" | "center" | "end";
  disabled?: boolean;
}>) => {
  if (disabled || !title) {
    return <>{children}</>;
  }

  return (
    <TooltipRoot delayDuration={delayDuration}>
      <TooltipTrigger asChild={typeof children !== "string"}>{children}</TooltipTrigger>
      <TooltipContent align={align} className={cn("max-w-xs", className)} side={side} sideOffset={sideOffset}>
        {typeof title === "string" ? <span className="block text-center">{title}</span> : title}
      </TooltipContent>
    </TooltipRoot>
  );
};

export { InlineTooltip, Tooltip, TooltipContent, TooltipProvider, TooltipRoot, TooltipTrigger };
