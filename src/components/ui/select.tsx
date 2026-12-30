"use client";

import * as React from "react";
import { Check, ChevronDown, ChevronsUpDown } from "lucide-react";
import * as SelectPrimitive from "@radix-ui/react-select";

import { cn } from "@/shared/lib/utils";

const Select = SelectPrimitive.Root;
Select.displayName = SelectPrimitive.Root.displayName;

const SelectGroup = SelectPrimitive.Group;
const SelectValue = SelectPrimitive.Value;

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
    icons?: string;
  }
>(({ className, children, icons, ...props }, ref) => {
  return (
    <SelectPrimitive.Trigger
      className={cn(
        "flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-black/[0.10] bg-[#F2F4F7]/80 px-3.5 py-2.5 text-left text-sm font-medium text-[#111518] outline-none transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-[#8E98A3] focus-visible:border-[#1B7A5E] focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/25 disabled:cursor-not-allowed disabled:opacity-45 dark:border-white/[0.10] dark:bg-black/75 dark:text-[#F5F7F9] dark:focus-visible:border-[#22A07B] dark:focus-visible:bg-[#0B0D0F] dark:focus-visible:ring-[#22A07B]/25 [&>span]:line-clamp-1",
        className,
      )}
      ref={ref}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        {icons === "shorting" ? (
          <ChevronsUpDown className="size-4 shrink-0 text-[#5C6670] dark:text-[#8E98A3]" />
        ) : (
          <ChevronsUpDown className="h-4 w-4 shrink-0 text-[#5C6670] dark:text-[#8E98A3]" />
        )}
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
});
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

const SelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton className={cn("flex cursor-default items-center justify-center py-1 text-[#5C6670] dark:text-[#8E98A3]", className)} ref={ref} {...props}>
    <ChevronDown className="h-4 w-4 rotate-180" />
  </SelectPrimitive.ScrollUpButton>
));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;

const SelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton className={cn("flex cursor-default items-center justify-center py-1 text-[#5C6670] dark:text-[#8E98A3]", className)} ref={ref} {...props}>
    <ChevronDown className="h-4 w-4" />
  </SelectPrimitive.ScrollDownButton>
));
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      className={cn(
        "relative z-[1100] max-h-80 w-full overflow-hidden rounded-2xl border border-black/[0.08] bg-white/95 text-sm font-medium text-[#111518] shadow-2xl backdrop-blur-2xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 dark:border-white/[0.11] dark:bg-[#121417]/95 dark:text-[#F5F7F9]",
        position === "popper" &&
          "data-[side=bottom]:translate-y-1.5 data-[side=left]:-translate-x-1.5 data-[side=right]:translate-x-1.5 data-[side=top]:-translate-y-1.5",
        className,
      )}
      position={position}
      ref={ref}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn(
          "p-1.5",
          position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]",
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
));
SelectContent.displayName = SelectPrimitive.Content.displayName;

const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label className={cn("px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#5C6670] dark:text-[#8E98A3]", className)} ref={ref} {...props} />
));
SelectLabel.displayName = SelectPrimitive.Label.displayName;

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    className={cn(
      "relative flex min-h-[40px] w-full cursor-pointer select-none items-center justify-between rounded-xl py-2 pl-3 pr-8 text-sm font-medium text-[#111518] outline-none transition-colors duration-100 hover:bg-black/[0.05] focus:bg-black/[0.05] data-[disabled]:pointer-events-none data-[state=checked]:bg-[#1B7A5E]/12 data-[state=checked]:font-semibold data-[state=checked]:text-[#1B7A5E] data-[disabled]:opacity-50 dark:text-[#F5F7F9] dark:hover:bg-white/[0.08] dark:focus:bg-white/[0.08] dark:data-[state=checked]:bg-[#22A07B]/20 dark:data-[state=checked]:text-[#22A07B]",
      className,
    )}
    ref={ref}
    {...props}
  >
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    <span className="absolute right-2.5 flex h-4 w-4 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="h-3.5 w-3.5 text-[#1B7A5E] dark:text-[#22A07B]" />
      </SelectPrimitive.ItemIndicator>
    </span>
  </SelectPrimitive.Item>
));
SelectItem.displayName = SelectPrimitive.Item.displayName;

const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator className={cn("-mx-1 my-1 h-px bg-black/[0.06] dark:bg-white/[0.08]", className)} ref={ref} {...props} />
));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
};
