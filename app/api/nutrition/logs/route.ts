import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { z } from "zod";
import { MealItemSource, MealType } from "@prisma/client";

import { prisma } from "@/shared/lib/prisma";
import { auth } from "@/features/auth/lib/better-auth";

const createMealItemSchema = z.object({
  date: z.string().optional(),
  mealType: z.nativeEnum(MealType).default(MealType.LUNCH),
  name: z.string().min(1).max(200),
  brand: z.string().optional(),
  barcode: z.string().optional(),
  source: z.nativeEnum(MealItemSource).default(MealItemSource.MANUAL),
  servingQty: z.number().positive().default(1),
  servingUnit: z.string().min(1).max(60).default("serving"),
  calories: z.number().min(0),
  protein: z.number().min(0),
  carbs: z.number().min(0),
  fat: z.number().min(0),
});

function dayRange(dateStr?: string | null) {
  const base = dateStr ? new Date(`${dateStr}T00:00:00.000Z`) : new Date();
  const start = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate(), 0, 0, 0));
  const end = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate(), 23, 59, 59, 999));
  return { start, end };
}

export async function GET(request: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.id) {
    return NextResponse.json({ authenticated: false, target: null, logs: [] });
  }

  const dateParam = new URL(request.url).searchParams.get("date");
  const { start, end } = dayRange(dateParam);

  const [target, logs] = await Promise.all([
    prisma.nutritionTarget.findUnique({ where: { userId: session.user.id } }),
    prisma.mealLog.findMany({
      where: {
        userId: session.user.id,
        loggedAt: { gte: start, lte: end },
      },
      include: { items: { orderBy: { createdAt: "asc" } } },
      orderBy: { createdAt: "asc" },
    }),
  ]);

  return NextResponse.json({
    authenticated: true,
    target: target ?? { caloriesTarget: 2200, proteinTarget: 150, carbsTarget: 220, fatTarget: 70 },
    logs,
  });
}

export async function POST(request: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.id) {
    return NextResponse.json({ ok: false, error: "Sign in to sync meals to cloud (guest logs stay on device)." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = createMealItemSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid meal item fields.", details: parsed.error.flatten() }, { status: 400 });
  }

  const data = parsed.data;
  const { start, end } = dayRange(data.date);

  let log = await prisma.mealLog.findFirst({
    where: {
      userId: session.user.id,
      mealType: data.mealType,
      loggedAt: { gte: start, lte: end },
    },
  });

  if (!log) {
    log = await prisma.mealLog.create({
      data: {
        userId: session.user.id,
        mealType: data.mealType,
        loggedAt: start,
      },
    });
  }

  const item = await prisma.mealItem.create({
    data: {
      mealLogId: log.id,
      name: data.name,
      brand: data.brand,
      barcode: data.barcode,
      source: data.source,
      servingQty: data.servingQty,
      servingUnit: data.servingUnit,
      calories: data.calories,
      protein: data.protein,
      carbs: data.carbs,
      fat: data.fat,
    },
  });

  return NextResponse.json({ ok: true, item }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.id) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const itemId = new URL(request.url).searchParams.get("itemId");
  if (!itemId) {
    return NextResponse.json({ ok: false, error: "Missing itemId" }, { status: 400 });
  }

  const item = await prisma.mealItem.findUnique({
    where: { id: itemId },
    include: { mealLog: true },
  });

  if (!item || item.mealLog.userId !== session.user.id) {
    return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  }

  await prisma.mealItem.delete({ where: { id: itemId } });
  return NextResponse.json({ ok: true });
}
