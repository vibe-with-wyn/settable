export type FoodSource = "OPEN_FOOD_FACTS" | "USDA" | "AI" | "MANUAL";

export interface NormalizedFood {
  id: string;
  name: string;
  brand?: string;
  barcode?: string;
  source: FoodSource;
  servingQty: number;
  servingUnit: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface FoodLookupOptions {
  usdaApiKey?: string;
  fetchImpl?: typeof fetch;
}

function round1(value: unknown): number {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.round(num * 10) / 10;
}

export async function lookupBarcode(barcode: string, options: FoodLookupOptions = {}): Promise<NormalizedFood | null> {
  const cleaned = barcode.replace(/[^0-9]/g, "").trim();
  if (!cleaned) return null;

  const fetchImpl = options.fetchImpl ?? fetch;
  try {
    const response = await fetchImpl(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(cleaned)}.json`, {
      headers: {
        "User-Agent": "Settable/1.0 (https://settable.app)",
      },
    });

    if (!response.ok) return null;

    const payload = (await response.json()) as {
      status?: number;
      product?: {
        code?: string;
        product_name?: string;
        brands?: string;
        serving_size?: string;
        nutriments?: Record<string, number | undefined>;
      };
    };

    if (payload.status !== 1 || !payload.product) {
      return null;
    }

    const p = payload.product;
    const n = p.nutriments ?? {};
    const name = p.product_name?.trim();
    if (!name) return null;

    return {
      id: `off-${p.code || cleaned}`,
      name,
      brand: p.brands?.trim() || undefined,
      barcode: p.code || cleaned,
      source: "OPEN_FOOD_FACTS",
      servingQty: 100,
      servingUnit: p.serving_size?.trim() ? `100g (${p.serving_size.trim()})` : "100g",
      calories: round1(n["energy-kcal_100g"] ?? n["energy-kcal_serving"] ?? 0),
      protein: round1(n.proteins_100g ?? n.proteins_serving ?? 0),
      carbs: round1(n.carbohydrates_100g ?? n.carbohydrates_serving ?? 0),
      fat: round1(n.fat_100g ?? n.fat_serving ?? 0),
    };
  } catch {
    return null;
  }
}

interface UsdaFoodItem {
  fdcId: number;
  description?: string;
  brandOwner?: string;
  servingSize?: number;
  servingSizeUnit?: string;
  foodNutrients?: Array<{
    nutrientName?: string;
    unitName?: string;
    value?: number;
  }>;
}

function getUsdaNutrient(food: UsdaFoodItem, matchers: string[], unit?: string): number {
  const nutrients = food.foodNutrients ?? [];
  const found = nutrients.find((item) => {
    const name = (item.nutrientName ?? "").toLowerCase();
    const matchesName = matchers.some((m) => name.includes(m));
    const matchesUnit = !unit || (item.unitName ?? "").toUpperCase() === unit;
    return matchesName && matchesUnit;
  });
  return round1(found?.value ?? 0);
}

export async function searchFoods(query: string, options: FoodLookupOptions = {}): Promise<NormalizedFood[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const fetchImpl = options.fetchImpl ?? fetch;
  const usdaKey = options.usdaApiKey ?? process.env.USDA_API_KEY ?? "";

  if (usdaKey) {
    try {
      const url = `https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${encodeURIComponent(usdaKey)}&query=${encodeURIComponent(trimmed)}&pageSize=12`;
      const response = await fetchImpl(url);
      if (response.ok) {
        const data = (await response.json()) as { foods?: UsdaFoodItem[] };
        const mapped = (data.foods ?? [])
          .filter((f) => Boolean(f.description))
          .map((f): NormalizedFood => ({
            id: `usda-${f.fdcId}`,
            name: f.description!.trim(),
            brand: f.brandOwner?.trim() || undefined,
            source: "USDA",
            servingQty: f.servingSize ?? 100,
            servingUnit: f.servingSizeUnit?.toLowerCase() ?? "g",
            calories: getUsdaNutrient(f, ["energy"], "KCAL"),
            protein: getUsdaNutrient(f, ["protein"]),
            carbs: getUsdaNutrient(f, ["carbohydrate"]),
            fat: getUsdaNutrient(f, ["total lipid"]),
          }));
        if (mapped.length > 0) return mapped;
      }
    } catch {
      // Fall through to Open Food Facts text search
    }
  }

  // Free zero-key fallback: Open Food Facts search
  try {
    const offUrl = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(trimmed)}&search_simple=1&action=process&json=1&page_size=12`;
    const response = await fetchImpl(offUrl, {
      headers: { "User-Agent": "Settable/1.0 (https://settable.app)" },
    });
    if (!response.ok) return [];
    const data = (await response.json()) as {
      products?: Array<{
        code?: string;
        product_name?: string;
        brands?: string;
        nutriments?: Record<string, number | undefined>;
      }>;
    };

    return (data.products ?? [])
      .filter((p) => Boolean(p.product_name?.trim()))
      .map((p, idx): NormalizedFood => {
        const n = p.nutriments ?? {};
        return {
          id: `off-${p.code || idx}`,
          name: p.product_name!.trim(),
          brand: p.brands?.trim() || undefined,
          barcode: p.code || undefined,
          source: "OPEN_FOOD_FACTS",
          servingQty: 100,
          servingUnit: "g",
          calories: round1(n["energy-kcal_100g"] ?? 0),
          protein: round1(n.proteins_100g ?? 0),
          carbs: round1(n.carbohydrates_100g ?? 0),
          fat: round1(n.fat_100g ?? 0),
        };
      });
  } catch {
    return [];
  }
}
