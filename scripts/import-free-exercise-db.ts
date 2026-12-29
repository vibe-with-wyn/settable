import slugify from "slugify";
import { ExerciseAttributeNameEnum, ExerciseAttributeValueEnum, PrismaClient } from "@prisma/client";

export interface FreeExerciseDbItem {
  id: string;
  name: string;
  force?: string | null;
  level?: string | null;
  mechanic?: string | null;
  equipment?: string | null;
  primaryMuscles?: string[];
  secondaryMuscles?: string[];
  instructions?: string[];
  category?: string | null;
  images?: string[];
}

export interface MappedExerciseRecord {
  name: string;
  nameEn: string;
  slug: string;
  slugEn: string;
  description: string | null;
  descriptionEn: string | null;
  fullVideoImageUrl: string | null;
  attributes: Array<{
    attributeName: ExerciseAttributeNameEnum;
    attributeValue: ExerciseAttributeValueEnum;
  }>;
}

const FREE_EXERCISE_DB_JSON_URL = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json";
const FREE_EXERCISE_DB_IMAGE_BASE = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";

const MUSCLE_MAP: Record<string, ExerciseAttributeValueEnum> = {
  abdominals: ExerciseAttributeValueEnum.ABDOMINALS,
  abductors: ExerciseAttributeValueEnum.ABDUCTORS,
  adductors: ExerciseAttributeValueEnum.ADDUCTORS,
  biceps: ExerciseAttributeValueEnum.BICEPS,
  calves: ExerciseAttributeValueEnum.CALVES,
  chest: ExerciseAttributeValueEnum.CHEST,
  forearms: ExerciseAttributeValueEnum.FOREARMS,
  glutes: ExerciseAttributeValueEnum.GLUTES,
  hamstrings: ExerciseAttributeValueEnum.HAMSTRINGS,
  lats: ExerciseAttributeValueEnum.LATS,
  "lower back": ExerciseAttributeValueEnum.BACK,
  "middle back": ExerciseAttributeValueEnum.BACK,
  neck: ExerciseAttributeValueEnum.NECK,
  quadriceps: ExerciseAttributeValueEnum.QUADRICEPS,
  shoulders: ExerciseAttributeValueEnum.SHOULDERS,
  traps: ExerciseAttributeValueEnum.TRAPS,
  triceps: ExerciseAttributeValueEnum.TRICEPS,
};

const EQUIPMENT_MAP: Record<string, ExerciseAttributeValueEnum> = {
  bands: ExerciseAttributeValueEnum.BANDS,
  barbell: ExerciseAttributeValueEnum.BARBELL,
  "body only": ExerciseAttributeValueEnum.BODY_ONLY,
  cable: ExerciseAttributeValueEnum.CABLE,
  dumbbell: ExerciseAttributeValueEnum.DUMBBELL,
  "e-z curl bar": ExerciseAttributeValueEnum.EZ_BAR,
  "exercise ball": ExerciseAttributeValueEnum.SWISS_BALL,
  "foam roll": ExerciseAttributeValueEnum.FOAM_ROLL,
  kettlebells: ExerciseAttributeValueEnum.KETTLEBELLS,
  machine: ExerciseAttributeValueEnum.MACHINE,
  "medicine ball": ExerciseAttributeValueEnum.MEDICINE_BALL,
  other: ExerciseAttributeValueEnum.OTHER,
};

const CATEGORY_MAP: Record<string, ExerciseAttributeValueEnum> = {
  strength: ExerciseAttributeValueEnum.STRENGTH,
  stretching: ExerciseAttributeValueEnum.STRETCHING,
  plyometrics: ExerciseAttributeValueEnum.PLYOMETRICS,
  powerlifting: ExerciseAttributeValueEnum.POWERLIFTING,
  "olympic weightlifting": ExerciseAttributeValueEnum.WEIGHTLIFTING,
  strongman: ExerciseAttributeValueEnum.STRONGMAN,
  cardio: ExerciseAttributeValueEnum.CARDIO,
};

const MECHANIC_MAP: Record<string, ExerciseAttributeValueEnum> = {
  compound: ExerciseAttributeValueEnum.COMPOUND,
  isolation: ExerciseAttributeValueEnum.ISOLATION,
};

export function mapFreeExerciseRecord(raw: FreeExerciseDbItem): MappedExerciseRecord {
  const cleanName = raw.name.trim();
  const slug = slugify(cleanName, { lower: true, strict: true });
  const instructionsText = raw.instructions?.length ? raw.instructions.join("\n") : null;
  const firstImage = raw.images && raw.images.length > 0 ? `${FREE_EXERCISE_DB_IMAGE_BASE}${raw.images[0]}` : null;

  const attributes: MappedExerciseRecord["attributes"] = [];

  for (const muscle of raw.primaryMuscles ?? []) {
    const mapped = MUSCLE_MAP[muscle.toLowerCase()];
    if (mapped) {
      attributes.push({ attributeName: ExerciseAttributeNameEnum.PRIMARY_MUSCLE, attributeValue: mapped });
    }
  }

  for (const muscle of raw.secondaryMuscles ?? []) {
    const mapped = MUSCLE_MAP[muscle.toLowerCase()];
    if (mapped) {
      attributes.push({ attributeName: ExerciseAttributeNameEnum.SECONDARY_MUSCLE, attributeValue: mapped });
    }
  }

  const equipKey = (raw.equipment ?? "body only").toLowerCase();
  const mappedEquip = EQUIPMENT_MAP[equipKey] ?? ExerciseAttributeValueEnum.BODY_ONLY;
  attributes.push({ attributeName: ExerciseAttributeNameEnum.EQUIPMENT, attributeValue: mappedEquip });

  if (raw.category) {
    const mappedCat = CATEGORY_MAP[raw.category.toLowerCase()];
    if (mappedCat) {
      attributes.push({ attributeName: ExerciseAttributeNameEnum.TYPE, attributeValue: mappedCat });
    }
  }

  if (raw.mechanic) {
    const mappedMech = MECHANIC_MAP[raw.mechanic.toLowerCase()];
    if (mappedMech) {
      attributes.push({ attributeName: ExerciseAttributeNameEnum.MECHANICS_TYPE, attributeValue: mappedMech });
    }
  }

  return {
    name: cleanName,
    nameEn: cleanName,
    slug,
    slugEn: slug,
    description: instructionsText,
    descriptionEn: instructionsText,
    fullVideoImageUrl: firstImage,
    attributes,
  };
}

async function seedFreeExerciseDb() {
  const prisma = new PrismaClient();
  try {
    console.log("Fetching public-domain Free Exercise DB (Unlicense)...");
    const response = await fetch(FREE_EXERCISE_DB_JSON_URL);
    if (!response.ok) {
      throw new Error(`Failed to download Free Exercise DB (${response.status})`);
    }
    const items = (await response.json()) as FreeExerciseDbItem[];
    console.log(`Loaded ${items.length} exercises. Seeding into SQLite/D1...`);

    const nameCache = new Map<ExerciseAttributeNameEnum, string>();
    const valueCache = new Map<string, string>();

    async function getAttrNameId(name: ExerciseAttributeNameEnum) {
      const cached = nameCache.get(name);
      if (cached) return cached;
      const row = await prisma.exerciseAttributeName.upsert({
        where: { name },
        create: { name },
        update: {},
      });
      nameCache.set(name, row.id);
      return row.id;
    }

    async function getAttrValueId(attributeNameId: string, value: ExerciseAttributeValueEnum) {
      const key = `${attributeNameId}:${value}`;
      const cached = valueCache.get(key);
      if (cached) return cached;
      const row = await prisma.exerciseAttributeValue.upsert({
        where: { attributeNameId_value: { attributeNameId, value } },
        create: { attributeNameId, value },
        update: {},
      });
      valueCache.set(key, row.id);
      return row.id;
    }

    let imported = 0;
    for (const raw of items) {
      const mapped = mapFreeExerciseRecord(raw);
      const exercise = await prisma.exercise.upsert({
        where: { slug: mapped.slug },
        create: {
          name: mapped.name,
          nameEn: mapped.nameEn,
          slug: mapped.slug,
          slugEn: mapped.slugEn,
          description: mapped.description,
          descriptionEn: mapped.descriptionEn,
          fullVideoImageUrl: mapped.fullVideoImageUrl,
        },
        update: {
          description: mapped.description,
          descriptionEn: mapped.descriptionEn,
          fullVideoImageUrl: mapped.fullVideoImageUrl,
        },
      });

      for (const attr of mapped.attributes) {
        const attributeNameId = await getAttrNameId(attr.attributeName);
        const attributeValueId = await getAttrValueId(attributeNameId, attr.attributeValue);
        await prisma.exerciseAttribute.upsert({
          where: {
            exerciseId_attributeNameId_attributeValueId: {
              exerciseId: exercise.id,
              attributeNameId,
              attributeValueId,
            },
          },
          create: { exerciseId: exercise.id, attributeNameId, attributeValueId },
          update: {},
        });
      }
      imported++;
    }

    console.log(`Done! Seeded ${imported} public-domain exercises.`);
  } finally {
    await prisma.$disconnect();
  }
}

const isMainModule = typeof process !== "undefined" && process.argv[1]?.includes("import-free-exercise-db");
if (isMainModule) {
  seedFreeExerciseDb().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
