export const LocalizedMetadata = {
  en: {
    title: "Settable",
    description: "Modern workout tracker and daily nutrition log — sets, macros, and progress in one calm workspace",
    keywords: [
      "fitness",
      "workout tracker",
      "nutrition",
      "macro tracker",
      "calorie counter",
      "strength training",
      "workout planner",
      "exercise database",
      "settable",
    ],
    ogAlt: "Settable - Modern workout and nutrition tracker",
    applicationName: "Settable",
    category: "fitness",
    classification: "Fitness & Nutrition",
  },
  fr: {
    title: "Settable",
    description: "Suivi d'entraînement et de nutrition moderne — séances, macros et progression dans un seul espace",
    keywords: [
      "fitness",
      "entraînement",
      "nutrition",
      "macros",
      "musculation",
      "planificateur d'entraînement",
      "settable",
    ],
    ogAlt: "Settable - Suivi d'entraînement et de nutrition",
    applicationName: "Settable",
    category: "fitness",
    classification: "Fitness et Nutrition",
  },
  es: {
    title: "Settable",
    description: "Registro moderno de entrenamientos y nutrición diaria en un solo espacio",
    keywords: [
      "fitness",
      "entrenamiento",
      "nutrición",
      "macros",
      "fuerza",
      "planificador de entrenamientos",
      "settable",
    ],
    ogAlt: "Settable - Entrenamiento y nutrición",
    applicationName: "Settable",
    category: "fitness",
    classification: "Fitness y Nutrición",
  },
  pt: {
    title: "Settable",
    description: "Registro moderno de treinos e nutrição diária em um só lugar",
    keywords: ["fitness", "treino", "nutrição", "macros", "musculação", "planejador de treinos", "settable"],
    ogAlt: "Settable - Treinos e nutrição",
    applicationName: "Settable",
    category: "fitness",
    classification: "Fitness e Nutrição",
  },
  ru: {
    title: "Settable",
    description: "Современный трекер тренировок и питания — подходы, макросы и прогресс в одном приложении",
    keywords: ["фитнес", "тренировка", "питание", "макросы", "силовые", "планировщик тренировок", "settable"],
    ogAlt: "Settable - Тренировки и питание",
    applicationName: "Settable",
    category: "фитнес",
    classification: "Фитнес и Питание",
  },
  "zh-CN": {
    title: "Settable",
    description: "现代训练与饮食记录应用 — 在一个简洁空间里管理训练组数与每日营养",
    keywords: ["健身", "训练记录", "饮食记录", "宏量营养素", "力量训练", "健身计划", "settable"],
    ogAlt: "Settable - 现代训练与饮食记录应用",
    applicationName: "Settable",
    category: "健身",
    classification: "健身与营养",
  },
} as const;

export type SupportedLocale = keyof typeof LocalizedMetadata;

export function getLocalizedMetadata(locale: string) {
  const supportedLocales: SupportedLocale[] = ["en", "fr", "es", "pt", "ru", "zh-CN"];

  if (supportedLocales.includes(locale as SupportedLocale)) {
    return LocalizedMetadata[locale as SupportedLocale];
  }

  return LocalizedMetadata.en;
}
