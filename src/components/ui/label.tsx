import * as React from "react";
import { type VariantProps, cva } from "class-variance-authority";
import * as LabelPrimitive from "@radix-ui/react-label";

import { cn } from "@/shared/lib/utils";

const labelVariants = cva(
  "inline-block text-xs font-semibold tracking-wide text-[#5C6670] dark:text-[#8E98A3] peer-disabled:cursor-not-allowed peer-disabled:opacity-60",
);

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> & VariantProps<typeof labelVariants>
>(({ className, ...props }, ref) => <LabelPrimitive.Root className={cn(labelVariants(), className)} ref={ref} {...props} />);
Label.displayName = LabelPrimitive.Root.displayName;

export { Label };
