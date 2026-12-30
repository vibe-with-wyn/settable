"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { MoonIcon, SunIcon } from "lucide-react";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const iconClass = "h-[18px] w-[18px] text-[#5C6670] dark:text-[#8E98A3] transition-colors group-hover:text-[#111518] dark:group-hover:text-[#F3F5F7]";
  const buttonClass =
    "group flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-black/[0.05] dark:hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A5E]";

  if (!mounted) {
    return (
      <button aria-label="Toggle theme" className={buttonClass} type="button">
        <MoonIcon className={iconClass} />
      </button>
    );
  }

  return (
    <div className="tooltip tooltip-bottom" data-tip={resolvedTheme === "light" ? "Dark mode" : "Light mode"}>
      <button
        aria-label={resolvedTheme === "light" ? "Switch to dark mode" : "Switch to light mode"}
        className={buttonClass}
        onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
        type="button"
      >
        {resolvedTheme === "light" ? <MoonIcon className={iconClass} /> : <SunIcon className={iconClass} />}
      </button>
    </div>
  );
}
