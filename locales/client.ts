"use client";

import { createI18nClient } from "next-international/client";

import type { TypedLocales } from "./types";

// NOTE: Also update middleware.ts to support locale
export const languages = ["en", "fr", "es", "zh-CN", "ru", "pt"];

const clientLocales = {
  en: () => import("./en"),
  fr: () => import("./fr"),
  es: () => import("./es"),
  "zh-CN": () => import("./zh-CN"),
  ru: () => import("./ru"),
  pt: () => import("./pt"),
};

// TypedLocales hands next-international a pre-flattened locale type: see locales/types.ts.
export const { useI18n, useScopedI18n, I18nProviderClient, useChangeLocale, defineLocale, useCurrentLocale } = createI18nClient<
  typeof clientLocales,
  TypedLocales
>(clientLocales, {
    // Uncomment to set base path
    // basePath: '/base',
    // Uncomment to use custom segment name
    // segmentName: 'locale',
    // Uncomment to set fallback locale
    // fallbackLocale: en,
});

export type TFunction = Awaited<ReturnType<typeof useI18n>>;