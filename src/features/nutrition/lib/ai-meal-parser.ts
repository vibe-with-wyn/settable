import type { NormalizedFood } from "./food-lookup";

export interface ParseMealOptions {
  apiKey?: string;
  model?: string;
  fetchImpl?: typeof fetch;
}

export interface ParseMealResult {
  ok: boolean;
  code?: "MISSING_API_KEY" | "EMPTY_INPUT" | "API_ERROR" | "PARSE_ERROR";
  error?: string;
  items: NormalizedFood[];
}

interface RawAiMealItem {
  name?: string;
  servingQty?: number;
  servingUnit?: string;
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
}

function stripCodeFences(text: string): string {
  const trimmed = text.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenced ? fenced[1].trim() : trimmed;
}

function safeNumber(v: unknown, fallback = 0): number {
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 10) / 10 : fallback;
}

export async function parseMealText(text: string, options: ParseMealOptions = {}): Promise<ParseMealResult> {
  const cleaned = text.trim();
  if (!cleaned) {
    return { ok: false, code: "EMPTY_INPUT", error: "Enter a meal description first.", items: [] };
  }

  const apiKey = options.apiKey !== undefined ? options.apiKey : (process.env.GEMINI_API_KEY ?? "");
  if (!apiKey.trim()) {
    return {
      ok: false,
      code: "MISSING_API_KEY",
      error: "Add your free Gemini API key to use plain-text AI meal logging, or use free barcode/food search.",
      items: [],
    };
  }

  const model = options.model ?? "gemini-2.5-flash";
  const fetchImpl = options.fetchImpl ?? fetch;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;

  const prompt = [
    "Parse the user's meal description into a JSON array of food items.",
    'Return ONLY valid JSON array: [{"name": string, "servingQty": number, "servingUnit": string, "calories": number, "protein": number, "carbs": number, "fat": number}].',
    "Use realistic USDA estimates in grams for protein/carbs/fat and kcal for calories. No prose.",
    `Meal: ${cleaned}`,
  ].join("\n");

  try {
    const response = await fetchImpl(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.1,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        code: "API_ERROR",
        error: `Gemini API returned ${response.status}. Check your API key or try barcode/food search.`,
        items: [],
      };
    }

    const payload = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };

    const rawText = payload.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    const parsed = JSON.parse(stripCodeFences(rawText)) as RawAiMealItem[];

    if (!Array.isArray(parsed) || parsed.length === 0) {
      return { ok: false, code: "PARSE_ERROR", error: "Could not extract food items from that description.", items: [] };
    }

    const items: NormalizedFood[] = parsed
      .filter((item) => Boolean(item?.name?.trim()))
      .map((item, idx) => ({
        id: `ai-${Date.now()}-${idx}`,
        name: item.name!.trim(),
        source: "AI",
        servingQty: safeNumber(item.servingQty, 1) || 1,
        servingUnit: item.servingUnit?.trim() || "serving",
        calories: safeNumber(item.calories),
        protein: safeNumber(item.protein),
        carbs: safeNumber(item.carbs),
        fat: safeNumber(item.fat),
      }));

    return { ok: true, items };
  } catch (error) {
    return {
      ok: false,
      code: "PARSE_ERROR",
      error: error instanceof Error ? error.message : "Failed to parse AI meal response.",
      items: [],
    };
  }
}
