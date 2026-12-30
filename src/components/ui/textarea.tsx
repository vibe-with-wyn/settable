import * as React from "react";

import { cn } from "@/shared/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "min-h-[104px] w-full resize-y rounded-xl border border-black/[0.10] bg-[#F2F4F7]/80 px-3.5 py-3 text-base font-medium leading-relaxed text-[#111518] outline-none transition-[border-color,box-shadow,background-color] duration-150 placeholder:font-normal placeholder:text-[#8E98A3] focus-visible:border-[#1B7A5E] focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/25 disabled:cursor-not-allowed disabled:opacity-45 dark:border-white/[0.10] dark:bg-black/75 dark:text-[#F5F7F9] dark:placeholder:text-[#6B7682] dark:focus-visible:border-[#22A07B] dark:focus-visible:bg-[#0B0D0F] dark:focus-visible:ring-[#22A07B]/25 sm:text-sm",
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
