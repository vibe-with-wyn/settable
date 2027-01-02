"use client";

import { Toaster as Sonner } from "sonner";
import { useTheme } from "next-themes";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const ToastSonner = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      className="toaster group flex justify-center"
      closeButton={false}
      offset={16}
      position="top-center"
      theme={theme as ToasterProps["theme"]}
      toastOptions={{
        duration: 2400,
        unstyled: true,
        classNames: {
          toast:
            "mx-auto flex w-fit max-w-[min(420px,92vw)] items-center gap-2.5 rounded-full border border-black/[0.08] bg-white/95 px-4 py-2.5 text-[#111518] shadow-[0_8px_28px_rgba(16,24,40,0.12)] backdrop-blur-xl dark:border-white/[0.12] dark:bg-[#161A1E]/95 dark:text-white dark:shadow-[0_12px_36px_rgba(0,0,0,0.68)]",
          title: "text-[13px] font-semibold tracking-tight text-[#111518] dark:text-white",
          description: "text-xs text-[#5C6670] dark:text-[#8E98A3]",
          actionButton: "ml-1 rounded-full bg-[#1B7A5E] px-3 py-1 text-xs font-semibold text-white dark:bg-[#22A07B] dark:text-[#05130e]",
          cancelButton: "rounded-full bg-black/[0.06] px-3 py-1 text-xs font-semibold text-[#111518] dark:bg-white/[0.08] dark:text-white",
        },
      }}
      {...props}
    />
  );
};

export { ToastSonner };
