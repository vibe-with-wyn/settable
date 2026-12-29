import { describe, expect, it, vi } from "vitest";

import { parseMealText } from "./ai-meal-parser";

describe("parseMealText", () => {
  it("returns MISSING_API_KEY gracefully when no Gemini key is provided", async () => {
    const result = await parseMealText("2 eggs and toast", { apiKey: "" });

    expect(result.ok).toBe(false);
    expect(result.code).toBe("MISSING_API_KEY");
    expect(result.items).toEqual([]);
  });

  it("parses structured JSON meal items from Gemini Flash including markdown code fences", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        candidates: [
          {
            content: {
              parts: [
                {
                  text: '```json\n[{"name":"Large Eggs","servingQty":2,"servingUnit":"eggs","calories":144,"protein":12.6,"carbs":0.8,"fat":9.6},{"name":"Sourdough Toast","servingQty":1,"servingUnit":"slice","calories":120,"protein":4,"carbs":24,"fat":0.6}]\n```',
                },
              ],
            },
          },
        ],
      }),
    });

    const result = await parseMealText("2 eggs and 1 slice sourdough", {
      apiKey: "test-gemini-key",
      fetchImpl: fetchMock as unknown as typeof fetch,
    });

    expect(result.ok).toBe(true);
    expect(result.items).toHaveLength(2);
    expect(result.items[0]).toMatchObject({
      name: "Large Eggs",
      calories: 144,
      protein: 12.6,
      source: "AI",
    });
  });
});
