import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import slugify from "slugify";
import { z } from "zod";
import { WorkoutSetType } from "@prisma/client";

import { prisma } from "@/shared/lib/prisma";
import { parseWorkoutCsv } from "@/features/workout-import/lib/csv-importer";
import { auth } from "@/features/auth/lib/better-auth";

const importBodySchema = z.object({
  csvText: z.string().min(1).max(2_000_000),
});

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user?.id) {
      return NextResponse.json({ ok: false, error: "Sign in to import workouts into your Settable history." }, { status: 401 });
    }

    const json = await request.json();
    const parsedBody = importBodySchema.safeParse(json);
    if (!parsedBody.success) {
      return NextResponse.json({ ok: false, error: "Invalid CSV payload." }, { status: 400 });
    }

    const parsed = parseWorkoutCsv(parsedBody.data.csvText);
    if (!parsed.ok) {
      return NextResponse.json({ ok: false, error: parsed.error, warnings: parsed.warnings }, { status: 400 });
    }

    const userId = session.user.id;
    let importedSessions = 0;
    let importedSets = 0;

    // Cache exercise lookup by lowercase name
    const existingExercises = await prisma.exercise.findMany({
      select: { id: true, name: true, nameEn: true, slug: true },
    });
    const exerciseIdByName = new Map<string, string>();
    for (const ex of existingExercises) {
      exerciseIdByName.set(ex.name.toLowerCase(), ex.id);
      if (ex.nameEn) exerciseIdByName.set(ex.nameEn.toLowerCase(), ex.id);
    }

    for (const s of parsed.sessions) {
      const startedAt = new Date(s.startedAt);
      const endedAt = s.durationSec ? new Date(startedAt.getTime() + s.durationSec * 1000) : startedAt;

      const createdSession = await prisma.workoutSession.create({
        data: {
          userId,
          startedAt,
          endedAt,
          duration: s.durationSec ?? 0,
          muscles: [],
        },
      });

      for (let exOrder = 0; exOrder < s.exercises.length; exOrder++) {
        const ex = s.exercises[exOrder];
        const key = ex.name.toLowerCase();
        let exerciseId = exerciseIdByName.get(key);

        if (!exerciseId) {
          const baseSlug = slugify(ex.name, { lower: true, strict: true }) || `custom-${Date.now()}`;
          const uniqueSlug = `${baseSlug}-${Math.random().toString(36).slice(2, 7)}`;
          const createdEx = await prisma.exercise.create({
            data: {
              name: ex.name,
              nameEn: ex.name,
              slug: uniqueSlug,
              slugEn: uniqueSlug,
            },
          });
          exerciseId = createdEx.id;
          exerciseIdByName.set(key, exerciseId);
        }

        const createdSessionEx = await prisma.workoutSessionExercise.create({
          data: {
            workoutSessionId: createdSession.id,
            exerciseId,
            order: exOrder,
          },
        });

        for (const set of ex.sets) {
          const types: string[] = [];
          const valuesInt: number[] = [];
          const valuesSec: number[] = [];
          const units: string[] = [];

          if (set.weight !== undefined) {
            types.push("WEIGHT");
            valuesInt.push(set.weight);
            units.push(set.unit);
          }
          if (set.reps !== undefined) {
            types.push("REPS");
            valuesInt.push(set.reps);
          }
          if (set.durationSec !== undefined && set.durationSec > 0) {
            types.push("TIME");
            valuesInt.push(Math.floor(set.durationSec / 60));
            valuesSec.push(set.durationSec % 60);
          }

          const primaryType: WorkoutSetType =
            set.weight !== undefined
              ? WorkoutSetType.WEIGHT
              : set.durationSec !== undefined && set.durationSec > 0
                ? WorkoutSetType.TIME
                : WorkoutSetType.REPS;

          await prisma.workoutSet.create({
            data: {
              workoutSessionExerciseId: createdSessionEx.id,
              setIndex: set.setIndex,
              type: primaryType,
              types,
              valuesInt,
              valuesSec,
              units,
              completed: true,
            },
          });
          importedSets++;
        }
      }

      importedSessions++;
    }

    return NextResponse.json({
      ok: true,
      format: parsed.format,
      importedSessions,
      importedSets,
      warnings: parsed.warnings,
    });
  } catch (error) {
    console.error("[POST /api/workouts/import]", error);
    return NextResponse.json({ ok: false, error: "Failed to import workouts." }, { status: 500 });
  }
}
