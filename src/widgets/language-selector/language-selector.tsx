"use client";

import { useEffect, useRef, useState } from "react";
import { useAction } from "next-safe-action/hooks";
import { Check } from "lucide-react";
import { useChangeLocale, useCurrentLocale, languages, useI18n } from "locales/client";

import { updateUserAction } from "@/entities/user/model/update-user.action";
import { InlineTooltip } from "@/components/ui/tooltip";
import { GlobeIcon } from "@/components/icons/iconoir";

const LANGUAGE_META: Record<string, { label: string; code: string }> = {
  en: { label: "English", code: "EN" },
  fr: { label: "Français", code: "FR" },
  es: { label: "Español", code: "ES" },
  "zh-CN": { label: "中文", code: "ZH" },
  ru: { label: "Русский", code: "RU" },
  pt: { label: "Português", code: "PT" },
};

export function LanguageSelector() {
  const action = useAction(updateUserAction);
  const changeLocale = useChangeLocale();
  const currentLocale = useCurrentLocale();
  const t = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  const handleLanguageChange = async (newLocale: string) => {
    setOpen(false);
    document.cookie = `detected-locale=${newLocale}; max-age=${60 * 60 * 24 * 365}; path=/; samesite=lax`;
    changeLocale(newLocale as "en" | "fr" | "es" | "zh-CN" | "ru" | "pt");
    action.execute({ locale: newLocale });
  };

  return (
    <div className="relative" ref={containerRef}>
      <InlineTooltip disabled={open} side="bottom" sideOffset={10} title={t("commons.change_language")}>
        <button
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label={t("commons.change_language")}
          className="flex h-9 w-9 items-center justify-center rounded-full text-[#5C6670] transition-colors duration-150 hover:bg-black/[0.05] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:bg-white/[0.08] dark:hover:text-white"
          onClick={() => setOpen((prev) => !prev)}
          type="button"
        >
          <GlobeIcon className="h-[18px] w-[18px]" />
        </button>
      </InlineTooltip>

      {open && (
        <div
          className="absolute right-0 mt-2.5 w-44 origin-top-right space-y-0.5 rounded-2xl border border-black/[0.08] bg-white/95 p-1.5 text-[#111518] shadow-2xl backdrop-blur-2xl dark:border-white/[0.11] dark:bg-[#121417]/95 dark:text-[#F5F7F9]"
          role="menu"
        >
          {languages.map((language) => {
            const meta = LANGUAGE_META[language] ?? { label: language, code: language.toUpperCase() };
            const isSelected = currentLocale === language;
            return (
              <button
                className={`flex min-h-[40px] w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors duration-100 focus-visible:outline-none ${
                  isSelected
                    ? "bg-[#1B7A5E]/12 font-semibold text-[#1B7A5E] dark:bg-[#22A07B]/20 dark:text-[#22A07B]"
                    : "font-medium text-[#111518] hover:bg-black/[0.05] focus-visible:bg-black/[0.05] dark:text-[#F5F7F9] dark:hover:bg-white/[0.08] dark:focus-visible:bg-white/[0.08]"
                }`}
                key={language}
                onClick={() => handleLanguageChange(language)}
                role="menuitemradio"
                aria-checked={isSelected}
                type="button"
              >
                <span className="flex items-center gap-2">
                  <span className="w-6 text-[11px] font-bold tracking-wider opacity-60">{meta.code}</span>
                  <span>{meta.label}</span>
                </span>
                {isSelected && <Check className="h-3.5 w-3.5" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
