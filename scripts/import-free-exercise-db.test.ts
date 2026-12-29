import { describe, expect, it } from "vitest";

import { mapFreeExerciseRecord, type FreeExerciseDbItem } from "./import-free-exercise-db";

describe("mapFreeExerciseRecord", () => {
  it("maps a public-domain Free Exercise DB record into Settable Exercise shape", () => {
    const sample: FreeExerciseDbItem = {
      id: "Barbell_Bench_Press_-_Medium_Grip",
      name: "Barbell Bench Press - Medium Grip",
      force: "push",
      level: "beginner",
      mechanic: "compound",
      equipment: "barbell",
      primaryMuscles: ["chest"],
      secondaryMuscles: ["shoulders", "triceps"],
      instructions: ["Lie back on a flat bench.", "Lower the bar to your mid-chest."],
      category: "strength",
      images: ["Barbell_Bench_Press_-_Medium_Grip/0.jpg"],
    };

    const mapped = mapFreeExerciseRecord(sample);

    expect(mapped.name).toBe("Barbell Bench Press - Medium Grip");
    expect(mapped.nameEn).toBe("Barbell Bench Press - Medium Grip");
    expect(mapped.slug).toBe("barbell-bench-press-medium-grip");
    expect(mapped.description).toContain("Lie back on a flat bench.");
    expect(mapped.fullVideoImageUrl).toContain("Barbell_Bench_Press_-_Medium_Grip/0.jpg");
    expect(mapped.attributes).toEqual(
      expect.arrayContaining([
        { attributeName: "PRIMARY_MUSCLE", attributeValue: "CHEST" },
        { attributeName: "EQUIPMENT", attributeValue: "BARBELL" },
        { attributeName: "TYPE", attributeValue: "STRENGTH" },
        { attributeName: "MECHANICS_TYPE", attributeValue: "COMPOUND" },
      ]),
    );
  });

  it("handles null equipment and missing secondary muscles cleanly", () => {
    const sample: FreeExerciseDbItem = {
      id: "Pushups",
      name: "Pushups",
      equipment: null,
      primaryMuscles: ["chest"],
      secondaryMuscles: [],
      instructions: ["Start in a plank."],
      category: "strength",
      images: [],
    };

    const mapped = mapFreeExerciseRecord(sample);

    expect(mapped.slug).toBe("pushups");
    expect(mapped.fullVideoImageUrl).toBeNull();
    expect(mapped.attributes).toEqual(
      expect.arrayContaining([
        { attributeName: "PRIMARY_MUSCLE", attributeValue: "CHEST" },
        { attributeName: "EQUIPMENT", attributeValue: "BODY_ONLY" },
      ]),
    );
  });
});
