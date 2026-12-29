import { describe, expect, it, vi } from "vitest";

import { lookupBarcode, searchFoods } from "./food-lookup";

describe("food-lookup", () => {
  it("normalizes an Open Food Facts barcode match", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        status: 1,
        product: {
          code: "0012345678905",
          product_name: "Greek Yogurt Plain 0%",
          brands: "Fage",
          serving_size: "170g",
          nutriments: {
            "energy-kcal_100g": 54,
            proteins_100g: 10.3,
            carbohydrates_100g: 3,
            fat_100g: 0,
          },
        },
      }),
    });

    const food = await lookupBarcode("0012345678905", { fetchImpl: fetchMock as unknown as typeof fetch });

    expect(food).not.toBeNull();
    expect(food?.name).toBe("Greek Yogurt Plain 0%");
    expect(food?.brand).toBe("Fage");
    expect(food?.source).toBe("OPEN_FOOD_FACTS");
    expect(food?.calories).toBe(54);
    expect(food?.protein).toBe(10.3);
    expect(food?.carbs).toBe(3);
    expect(food?.fat).toBe(0);
  });

  it("returns null gracefully when barcode is not found in Open Food Facts", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ status: 0 }),
    });

    const food = await lookupBarcode("9999999999999", { fetchImpl: fetchMock as unknown as typeof fetch });
    expect(food).toBeNull();
  });

  it("normalizes USDA FoodData Central search results when apiKey is supplied", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        foods: [
          {
            fdcId: 171477,
            description: "Chicken breast, roasted",
            foodNutrients: [
              { nutrientName: "Energy", unitName: "KCAL", value: 165 },
              { nutrientName: "Protein", unitName: "G", value: 31 },
              { nutrientName: "Carbohydrate, by difference", unitName: "G", value: 0 },
              { nutrientName: "Total lipid (fat)", unitName: "G", value: 3.6 },
            ],
          },
        ],
      }),
    });

    const results = await searchFoods("chicken breast", {
      usdaApiKey: "demo-usda-key",
      fetchImpl: fetchMock as unknown as typeof fetch,
    });

    expect(results).toHaveLength(1);
    expect(results[0]).toMatchObject({
      name: "Chicken breast, roasted",
      source: "USDA",
      calories: 165,
      protein: 31,
      carbs: 0,
      fat: 3.6,
    });
  });
});
