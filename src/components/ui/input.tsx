"use client";

import * as React from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/shared/lib/utils";

const inputVariants = cva(
  "relative min-h-[44px] w-full rounded-xl border border-black/[0.10] bg-[#F2F4F7]/80 px-3.5 py-2.5 text-base font-medium leading-snug text-[#111518] outline-none transition-[border-color,box-shadow,background-color] duration-150 placeholder:font-normal placeholder:text-[#8E98A3] focus-visible:border-[#1B7A5E] focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/25 disabled:pointer-events-none disabled:opacity-45 dark:border-white/[0.10] dark:bg-black/75 dark:text-[#F5F7F9] dark:placeholder:text-[#6B7682] dark:focus-visible:border-[#22A07B] dark:focus-visible:bg-[#0B0D0F] dark:focus-visible:ring-[#22A07B]/25 sm:text-sm ltr:text-left rtl:text-right",
  {
    variants: {
      variant: {
        default: "",
        Search: "min-h-[40px] rounded-full pl-9 pr-3.5 text-sm",
        "input-form": "pr-10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement>, VariantProps<typeof inputVariants> {
  asChild?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  small?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, type, asChild = false, small = false, iconLeft = null, iconRight = null, ...props }, ref) => {
    const Comp = asChild ? Slot : "input";
    const [showPassword, setShowPassword] = React.useState(false);
    const resolvedType = type === "password" ? (showPassword ? "text" : "password") : type;
    const isIconLeft = iconLeft ? "ltr:pl-10 rtl:pr-10" : "";
    const isIconRight = iconRight || type === "password" ? "ltr:pr-10 rtl:pl-10" : "";

    return (
      <div className="relative w-full">
        <Comp
          className={cn(
            inputVariants({
              variant,
              className,
            }),
            small && "min-h-[36px] py-1.5 text-xs",
            isIconLeft,
            isIconRight,
          )}
          ref={ref}
          type={resolvedType}
          {...props}
        />
        {!!iconLeft && (
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-y-0 flex items-center justify-center text-[#5C6670] dark:text-[#8E98A3] ltr:left-0 rtl:right-0",
              small ? "w-8" : "w-10",
            )}
          >
            {iconLeft}
          </span>
        )}

        {!!iconRight && type !== "password" && (
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-y-0 flex items-center justify-center text-[#5C6670] dark:text-[#8E98A3] ltr:right-0 rtl:left-0",
              small ? "w-8" : "w-10",
            )}
          >
            {iconRight}
          </span>
        )}

        {type === "password" && (
          <button
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute inset-y-0 flex w-10 items-center justify-center rounded-r-xl text-[#5C6670] transition-colors hover:text-[#111518] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/40 dark:text-[#8E98A3] dark:hover:text-white ltr:right-0 rtl:left-0"
            onClick={() => setShowPassword((prev) => !prev)}
            type="button"
          >
            {showPassword ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
          </button>
        )}
      </div>
    );
  },
);
Input.displayName = "Input";

export { Input, inputVariants };
