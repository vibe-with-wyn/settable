import { describe, expect, it } from "vitest";

import { detectWorkoutCsvFormat, parseWorkoutCsv } from "./csv-importer";

describe("csv-importer", () => {
  it("detects Strong, Hevy, FitNotes, and unknown headers", () => {
    expect(detectWorkoutCsvFormat(["Date", "Workout Name", "Exercise Name", "Set Order", "Weight", "Reps"])).toBe("strong");
    expect(detectWorkoutCsvFormat(["title", "start_time", "end_time", "exercise_title", "set_index", "weight_kg", "reps"])).toBe("hevy");
    expect(detectWorkoutCsvFormat(["Date", "Exercise", "Category", "Weight (kgs)", "Reps"])).toBe("fitnotes");
    expect(detectWorkoutCsvFormat(["foo", "bar"])).toBe("unknown");
  });

  it("parses a Strong CSV export into grouped workout sessions", () => {
    const csv = [
      "Date,Workout Name,Duration,Exercise Name,Set Order,Weight,Reps,Distance,Seconds,Notes,Workout Notes,RPE",
      "2026-12-20 08:30:00,Upper Push,45m,Bench Press (Barbell),1,80,8,0,0,,,8",
      "2026-12-20 08:30:00,Upper Push,45m,Bench Press (Barbell),2,82.5,6,0,0,,,9",
      "2026-12-20 08:30:00,Upper Push,45m,Incline Dumbbell Press,1,30,10,0,0,,,8",
    ].join("\n");

    const res = parseWorkoutCsv(csv);

    expect(res.ok).toBe(true);
    expect(res.format).toBe("strong");
    expect(res.sessions).toHaveLength(1);
    expect(res.sessions[0].title).toBe("Upper Push");
    expect(res.sessions[0].exercises).toHaveLength(2);
    expect(res.sessions[0].exercises[0].sets).toHaveLength(2);
    expect(res.sessions[0].exercises[0].sets[1]).toMatchObject({ weight: 82.5, reps: 6 });
  });

  it("parses a Hevy CSV export into grouped workout sessions", () => {
    const csv = [
      "title,start_time,end_time,description,exercise_title,superset_id,exercise_notes,set_index,set_type,weight_kg,reps,distance_km,duration_seconds,rpe",
      "Leg Day,21 Dec 2026 09:00,21 Dec 2026 10:00,,Squat (Barbell),,,0,normal,100,5,,,8",
      "Leg Day,21 Dec 2026 09:00,21 Dec 2026 10:00,,Squat (Barbell),,,1,normal,105,5,,,9",
    ].join("\n");

    const res = parseWorkoutCsv(csv);

    expect(res.ok).toBe(true);
    expect(res.format).toBe("hevy");
    expect(res.sessions).toHaveLength(1);
    expect(res.sessions[0].exercises[0].name).toBe("Squat (Barbell)");
    expect(res.sessions[0].exercises[0].sets).toHaveLength(2);
  });

  it("parses a FitNotes CSV export into grouped workout sessions", () => {
    const csv = [
      "Date,Exercise,Category,Weight (kgs),Reps,Distance,Distance Unit,Time",
      "2026-12-22,Deadlift,Back,140,5,,,",
      "2026-12-22,Pull Up,Back,0,12,,,",
    ].join("\n");

    const res = parseWorkoutCsv(csv);

    expect(res.ok).toBe(true);
    expect(res.format).toBe("fitnotes");
    expect(res.sessions).toHaveLength(1);
    expect(res.sessions[0].exercises).toHaveLength(2);
    expect(res.sessions[0].exercises[0].sets[0]).toMatchObject({ weight: 140, reps: 5, unit: "kg" });
  });

  it("returns a clear validation error for empty or malformed CSVs", () => {
    const empty = parseWorkoutCsv("   ");
    expect(empty.ok).toBe(false);
    expect(empty.error).toBeTruthy();

    const unknown = parseWorkoutCsv("colA,colB\n1,2");
    expect(unknown.ok).toBe(false);
    expect(unknown.format).toBe("unknown");
    expect(unknown.error).toContain("Unsupported CSV");
  });
});
