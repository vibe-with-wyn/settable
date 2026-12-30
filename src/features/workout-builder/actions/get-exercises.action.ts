"use server";

import { ExerciseAttributeNameEnum } from "@prisma/client";

import { getExercisesSchema } from "../schema/get-exercises.schema";

import { prisma } from "@/shared/lib/prisma";
import { actionClient } from "@/shared/api/safe-actions";


// Utility function to shuffle an array (Fisher-Yates shuffle)
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Cache static ExerciseAttributeName IDs across requests (enum lookup rows never mutate)
let cachedAttributeNameIds: {
  primaryMuscleId: string;
  secondaryMuscleId: string;
  equipmentId: string;
} | null = null;

async function getAttributeNameIds() {
  if (cachedAttributeNameIds) return cachedAttributeNameIds;

  const rows = await prisma.exerciseAttributeName.findMany({
    where: {
      name: {
        in: [
          ExerciseAttributeNameEnum.PRIMARY_MUSCLE,
          ExerciseAttributeNameEnum.SECONDARY_MUSCLE,
          ExerciseAttributeNameEnum.EQUIPMENT,
        ],
      },
    },
    select: { id: true, name: true },
  });

  const byName = new Map(rows.map((r) => [r.name, r.id]));
  const primaryMuscleId = byName.get(ExerciseAttributeNameEnum.PRIMARY_MUSCLE);
  const secondaryMuscleId = byName.get(ExerciseAttributeNameEnum.SECONDARY_MUSCLE);
  const equipmentId = byName.get(ExerciseAttributeNameEnum.EQUIPMENT);

  if (!primaryMuscleId || !secondaryMuscleId || !equipmentId) {
    throw new Error("Missing attributes in database");
  }

  cachedAttributeNameIds = { primaryMuscleId, secondaryMuscleId, equipmentId };
  return cachedAttributeNameIds;
}

export const getExercisesAction = actionClient.schema(getExercisesSchema).action(async ({ parsedInput }) => {
  const { equipment, muscles, limit } = parsedInput;

  try {
    const { primaryMuscleId, secondaryMuscleId, equipmentId } = await getAttributeNameIds();

    const MINIMUM_THRESHOLD = 20;
    const TARGET_POOL_SIZE = Math.max(limit * 4, 30);

    // Batched query #1: fetch primary exercises for ALL selected muscles in one round-trip
    const primaryPool = await prisma.exercise.findMany({
      where: {
        AND: [
          {
            attributes: {
              some: {
                attributeNameId: primaryMuscleId,
                attributeValue: { value: { in: muscles } },
              },
            },
          },
          {
            attributes: {
              some: {
                attributeNameId: equipmentId,
                attributeValue: { value: { in: equipment } },
              },
            },
          },
          {
            NOT: {
              attributes: {
                some: { attributeValue: { value: "STRETCHING" } },
              },
            },
          },
        ],
      },
      include: {
        attributes: {
          include: {
            attributeName: true,
            attributeValue: true,
          },
        },
      },
      take: TARGET_POOL_SIZE * Math.max(1, muscles.length),
    });

    // Group primary exercises by muscle
    const primaryByMuscle = new Map<string, typeof primaryPool>();
    for (const m of muscles) primaryByMuscle.set(m, []);
    for (const ex of primaryPool) {
      for (const attr of ex.attributes) {
        if (attr.attributeNameId === primaryMuscleId) {
          const bucket = primaryByMuscle.get(attr.attributeValue.value);
          if (bucket && bucket.length < TARGET_POOL_SIZE) {
            bucket.push(ex);
          }
        }
      }
    }

    // Batched query #2 (only if any muscle fell below MINIMUM_THRESHOLD)
    const musclesNeedingSecondary = muscles.filter((m) => (primaryByMuscle.get(m)?.length ?? 0) < MINIMUM_THRESHOLD);
    const secondaryByMuscle = new Map<string, typeof primaryPool>();
    for (const m of musclesNeedingSecondary) secondaryByMuscle.set(m, []);

    if (musclesNeedingSecondary.length > 0) {
      const secondaryPool = await prisma.exercise.findMany({
        where: {
          AND: [
            {
              attributes: {
                some: {
                  attributeNameId: secondaryMuscleId,
                  attributeValue: { value: { in: musclesNeedingSecondary } },
                },
              },
            },
            {
              attributes: {
                some: {
                  attributeNameId: equipmentId,
                  attributeValue: { value: { in: equipment } },
                },
              },
            },
            {
              NOT: {
                attributes: {
                  some: { attributeValue: { value: "STRETCHING" } },
                },
              },
            },
          ],
        },
        include: {
          attributes: {
            include: {
              attributeName: true,
              attributeValue: true,
            },
          },
        },
        take: TARGET_POOL_SIZE * musclesNeedingSecondary.length,
      });

      for (const ex of secondaryPool) {
        for (const attr of ex.attributes) {
          if (attr.attributeNameId === secondaryMuscleId) {
            const bucket = secondaryByMuscle.get(attr.attributeValue.value);
            const primaries = primaryByMuscle.get(attr.attributeValue.value) ?? [];
            if (bucket && bucket.length < TARGET_POOL_SIZE && !primaries.some((p) => p.id === ex.id)) {
              bucket.push(ex);
            }
          }
        }
      }
    }

    // Step 3 & 4: Weighted randomization per muscle (favor 70% primary muscle exercises)
    const exercisesByMuscle = muscles.map((muscle) => {
      const primaryExercises = primaryByMuscle.get(muscle) ?? [];
      const secondaryExercises = secondaryByMuscle.get(muscle) ?? [];

      const shuffledPrimary = shuffleArray(primaryExercises);
      const shuffledSecondary = shuffleArray(secondaryExercises);

      const selectedExercises = [];
      const primaryRatio = 0.7;
      const targetPrimary = Math.ceil(limit * primaryRatio);
      const targetSecondary = limit - targetPrimary;

      selectedExercises.push(...shuffledPrimary.slice(0, Math.min(targetPrimary, shuffledPrimary.length)));

      const remainingSlots = limit - selectedExercises.length;
      if (remainingSlots > 0) {
        if (shuffledSecondary.length > 0) {
          selectedExercises.push(...shuffledSecondary.slice(0, Math.min(targetSecondary, shuffledSecondary.length)));
        }

        const stillNeedMore = limit - selectedExercises.length;
        if (stillNeedMore > 0 && shuffledPrimary.length > targetPrimary) {
          selectedExercises.push(...shuffledPrimary.slice(targetPrimary, targetPrimary + stillNeedMore));
        }
      }

      return {
        muscle,
        exercises: shuffleArray(selectedExercises).slice(0, limit),
      };
    });

    // Filter muscles that have no exercises
    return exercisesByMuscle.filter((group) => group.exercises.length > 0);
  } catch (error) {
    console.error("Error fetching exercises:", error);
    throw new Error("Error fetching exercises");
  }
});
