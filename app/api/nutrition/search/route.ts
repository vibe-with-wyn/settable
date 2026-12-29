import { NextRequest, NextResponse } from "next/server";

import { lookupBarcode, searchFoods } from "@/features/nutrition/lib/food-lookup";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const barcode = searchParams.get("barcode")?.trim();
  const query = searchParams.get("q")?.trim();

  if (barcode) {
    const food = await lookupBarcode(barcode);
    if (!food) {
      return NextResponse.json({
        ok: false,
        items: [],
        error: "Barcode not found in Open Food Facts. Try food search or manual entry.",
      });
    }
    return NextResponse.json({ ok: true, items: [food] });
  }

  if (query) {
    const items = await searchFoods(query);
    return NextResponse.json({ ok: true, items });
  }

  return NextResponse.json({ ok: false, items: [], error: "Provide ?barcode=... or ?q=..." }, { status: 400 });
}
