"use client";

import { useAction } from "next-safe-action/hooks";
import { Languages } from "lucide-react";
import { useChangeLocale, languages, useI18n } from "locales/client";

import { updateUserAction } from "@/entities/user/model/update-user.action";

const languageFlags: Record<string, string> = {
  en: "🇬🇧",
  fr: "🇫🇷",
  es: "🇪🇸",
  "zh-CN": "🇨🇳",
  ru: "🇷🇺",
  pt: "🇵🇹",
};

export function LanguageSelector() {
  const action = useAction(updateUserAction);
  const changeLocale = useChangeLocale();

  const t = useI18n();

  const handleLanguageChange = async (newLocale: string) => {
    // update cookie to prevent auto-detection conflicts
    document.cookie = `detected-locale=${newLocale}; max-age=${60 * 60 * 24 * 365}; path=/; samesite=lax`;

    // change locale immediately for better UX
    changeLocale(newLocale as "en" | "fr" | "es" | "zh-CN" | "ru" | "pt");

    // save to database (fire and forget)
    action.execute({ locale: newLocale });
  };

  const getLanguageName = (language: string) => {
    switch (language) {
      case "en":
        return "English";
      case "fr":
        return "Français";
      case "es":
        return "Español";
      case "zh-CN":
        return "中文";
      case "ru":
        return "Русский";
      case "pt":
        return "Português";
      default:
        return language;
    }
  };

  return (
    <div className="dropdown dropdown-end">
      <div className="tooltip tooltip-bottom" data-tip={t("commons.change_language")}>
        <div
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#5C6670] transition-colors hover:bg-black/[0.05] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:bg-white/[0.07] dark:hover:text-[#F3F5F7]"
          role="button"
          tabIndex={0}
        >
          <Languages className="h-[18px] w-[18px]" />
        </div>
      </div>
      <ul
        className="dropdown-content menu menu-sm z-50 mt-2.5 rounded-2xl border border-black/[0.08] bg-white/95 p-1.5 text-[#111518] shadow-xl backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#15181C]/95 dark:text-[#F3F5F7]"
        tabIndex={0}
      >
        {languages.map((language) => (
          <li className="" key={language}>
            <button
              className="flex items-center gap-2 text-base hover:bg-slate-200 dark:hover:bg-gray-800 rounded-lg px-3 py-2 transition-colors whitespace-nowrap min-w-fit"
              onClick={() => handleLanguageChange(language)}
            >
              <span className="text-lg">{languageFlags[language]}</span>
              <span className="text-base whitespace-nowrap">{getLanguageName(language)}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
