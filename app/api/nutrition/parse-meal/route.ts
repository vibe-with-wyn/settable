import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { parseMealText } from "@/features/nutrition/lib/ai-meal-parser";

const parseMealSchema = z.object({
  text: z.string().min(1).max(600),
  apiKey: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = parseMealSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Enter a short meal description.", items: [] }, { status: 400 });
    }

    const result = await parseMealText(parsed.data.text, {
      apiKey: parsed.data.apiKey?.trim() || process.env.GEMINI_API_KEY || "",
    });

    const status = result.ok ? 200 : result.code === "MISSING_API_KEY" ? 422 : 400;
    return NextResponse.json(result, { status });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload.", items: [] }, { status: 400 });
  }
}
