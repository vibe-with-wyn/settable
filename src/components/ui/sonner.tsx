"use client";

import { Toaster as Sonner } from "sonner";
import { useTheme } from "next-themes";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const ToastSonner = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      className="toaster group"
      closeButton={false}
      position="top-center"
      theme={theme as ToasterProps["theme"]}
      toastOptions={{
        duration: 2800,
        classNames: {
          toast:
            "group toast rounded-2xl border border-black/[0.08] bg-white/95 p-0 text-[#111518] shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur-md dark:border-white/[0.11] dark:bg-[#171B20]/95 dark:text-white dark:shadow-[0_10px_36px_rgba(0,0,0,0.65)]",
          description: "text-xs text-[#5C6670] dark:text-[#8E98A3]",
          actionButton: "rounded-lg bg-[#1B7A5E] text-white dark:bg-[#22A07B] dark:text-[#05130e]",
          cancelButton: "rounded-lg bg-black/[0.06] text-[#111518] dark:bg-white/[0.08] dark:text-white",
        },
      }}
      {...props}
    />
  );
};

export { ToastSonner };
