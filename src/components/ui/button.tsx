import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/shared/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-center text-sm font-semibold outline-none transition-[transform,background-color,border-color,color,opacity] duration-150 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-[#22A07B]/45 dark:focus-visible:ring-offset-[#16191D] disabled:pointer-events-none disabled:opacity-45 disabled:active:scale-100 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[#1B7A5E] text-white shadow-sm hover:bg-[#15634C] dark:bg-[#22A07B] dark:text-[#04120D] dark:hover:bg-[#1E926F]",
        destructive:
          "bg-[#DC2626] text-white shadow-sm hover:bg-[#B91C1C] focus-visible:ring-[#DC2626]/40 dark:bg-[#E5484D] dark:text-white dark:hover:bg-[#D93D42] dark:focus-visible:ring-[#E5484D]/45",
        "destructive-subtle":
          "bg-transparent text-[#DC2626] hover:bg-[#DC2626]/[0.08] focus-visible:ring-[#DC2626]/35 dark:text-[#FF5A5F] dark:hover:bg-[#FF5A5F]/[0.12] dark:focus-visible:ring-[#FF5A5F]/40",
        secondary:
          "bg-[#E9EDF2] text-[#111518] hover:bg-[#DFE5EC] dark:bg-white/[0.1] dark:text-white dark:hover:bg-white/[0.15]",
        ghost:
          "bg-transparent text-[#5C6670] hover:bg-black/[0.05] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:bg-white/[0.08] dark:hover:text-[#F5F7F9]",
        link: "bg-transparent px-0 text-[#1B7A5E] underline-offset-4 hover:underline dark:text-[#22A07B]",
        black:
          "bg-[#111518] text-white hover:bg-[#1E2329] dark:bg-[#F5F7F9] dark:text-[#0B0D0F] dark:hover:bg-white",
        outline:
          "border border-[#1B7A5E]/40 bg-transparent text-[#1B7A5E] hover:bg-[#1B7A5E]/[0.07] dark:border-[#22A07B]/45 dark:text-[#22A07B] dark:hover:bg-[#22A07B]/[0.12]",
        "outline-black":
          "border border-black/20 bg-transparent text-[#111518] hover:bg-black/[0.04] dark:border-white/25 dark:text-[#F5F7F9] dark:hover:bg-white/[0.08]",
        "outline-general":
          "border border-black/[0.10] bg-white text-[#111518] hover:bg-[#F2F4F7] dark:border-white/[0.12] dark:bg-[#121417] dark:text-[#F5F7F9] dark:hover:bg-[#1A1D22]",
      },
      size: {
        extraSmall: "min-h-[30px] rounded-lg px-2 py-1 text-xs",
        small: "min-h-[36px] rounded-lg px-3 py-1.5 text-xs",
        default: "min-h-[42px] rounded-xl px-4 py-2 text-sm",
        large: "min-h-[46px] rounded-xl px-5 py-2.5 text-sm",
        extralarge: "min-h-[50px] rounded-2xl px-6 py-3 text-base font-semibold [&>svg]:size-[18px]",
        icon: "h-10 w-10 rounded-full p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
});
Button.displayName = "Button";

export { Button, buttonVariants };
