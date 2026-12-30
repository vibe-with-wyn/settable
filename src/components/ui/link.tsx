import { forwardRef } from "react";
import NextLink from "next/link";

import type { ComponentProps } from "react";

import { cn } from "@/shared/lib/utils";


interface LinkProps extends ComponentProps<typeof NextLink> {
  variant?: "default" | "nav" | "footer" | "button";
  size?: "sm" | "base" | "lg";
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, variant = "default", size = "base", children, ...props }, ref) => {
    const variants = {
      default:
        "text-[#111518] transition-colors hover:text-[#1B7A5E] dark:text-[#F5F7F9] dark:hover:text-[#22A07B]",
      nav: "text-[#5C6670] transition-colors hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-white",
      footer: "text-[#6B7682] transition-colors hover:text-[#111518] dark:text-[#78828E] dark:hover:text-[#F3F5F7]",
      button: "btn btn-link no-underline hover:underline",
    };

    const sizes = {
      sm: "text-sm",
      base: "text-base",
      lg: "text-lg",
    };

    return (
      <NextLink className={cn(variants[variant], sizes[size], className)} ref={ref} {...props}>
        {children}
      </NextLink>
    );
  },
);

Link.displayName = "Link";
