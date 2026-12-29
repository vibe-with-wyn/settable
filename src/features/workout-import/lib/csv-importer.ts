import Papa from "papaparse";

export type WorkoutCsvFormat = "strong" | "hevy" | "fitnotes" | "unknown";

export interface ImportedSet {
  setIndex: number;
  weight?: number;
  reps?: number;
  durationSec?: number;
  distance?: number;
  unit: "kg" | "lbs";
  notes?: string;
}

export interface ImportedExercise {
  name: string;
  sets: ImportedSet[];
}

export interface ImportedWorkoutSession {
  title: string;
  startedAt: string;
  durationSec?: number;
  exercises: ImportedExercise[];
}

export interface WorkoutCsvParseResult {
  ok: boolean;
  format: WorkoutCsvFormat;
  sessions: ImportedWorkoutSession[];
  warnings: string[];
  error?: string;
}

function normalizeHeader(h: string): string {
  return h.trim().toLowerCase();
}

export function detectWorkoutCsvFormat(headers: string[]): WorkoutCsvFormat {
  const set = new Set(headers.map(normalizeHeader));

  if (set.has("workout name") && set.has("exercise name") && set.has("set order")) {
    return "strong";
  }
  if (set.has("exercise_title") && set.has("start_time") && set.has("set_index")) {
    return "hevy";
  }
  if (set.has("date") && set.has("exercise") && set.has("category") && (set.has("weight (kgs)") || set.has("weight (lbs)"))) {
    return "fitnotes";
  }
  return "unknown";
}

function toNumber(raw: unknown): number | undefined {
  if (raw === null || raw === undefined || raw === "") return undefined;
  const cleaned = String(raw).replace(",", ".").trim();
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : undefined;
}

function parseDurationToSeconds(raw: unknown): number | undefined {
  if (!raw) return undefined;
  const s = String(raw).trim().toLowerCase();
  let total = 0;
  const h = s.match(/(\d+)\s*h/);
  const m = s.match(/(\d+)\s*m/);
  const sec = s.match(/(\d+)\s*s/);
  if (h) total += Number(h[1]) * 3600;
  if (m) total += Number(m[1]) * 60;
  if (sec) total += Number(sec[1]);
  if (total > 0) return total;
  const numeric = Number(s);
  return Number.isFinite(numeric) && numeric > 0 ? numeric : undefined;
}

function parseDateIso(raw: string): string {
  const parsed = new Date(raw);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString();
  }
  return new Date().toISOString();
}

export function parseWorkoutCsv(csvText: string): WorkoutCsvParseResult {
  const trimmed = csvText.trim();
  if (!trimmed) {
    return {
      ok: false,
      format: "unknown",
      sessions: [],
      warnings: [],
      error: "The uploaded CSV file is empty.",
    };
  }

  const parsed = Papa.parse<Record<string, string>>(trimmed, {
    header: true,
    skipEmptyLines: true,
  });

  const headers = parsed.meta.fields ?? [];
  const format = detectWorkoutCsvFormat(headers);

  if (format === "unknown") {
    return {
      ok: false,
      format: "unknown",
      sessions: [],
      warnings: [],
      error: "Unsupported CSV format. Export your workouts from Strong, Hevy, or FitNotes and try again.",
    };
  }

  const warnings: string[] = [];
  if (parsed.errors.length > 0) {
    for (const err of parsed.errors.slice(0, 5)) {
      warnings.push(`Row ${err.row ?? "?"}: ${err.message}`);
    }
  }

  const sessionMap = new Map<string, { title: string; startedAt: string; durationSec?: number; exerciseMap: Map<string, ImportedSet[]> }>();

  parsed.data.forEach((row, idx) => {
    let sessionKey = "";
    let title = "Imported Workout";
    let startedAtRaw = "";
    let durationSec: number | undefined;
    let exerciseName = "";
    let weight: number | undefined;
    let reps: number | undefined;
    let setDurationSec: number | undefined;
    let unit: "kg" | "lbs" = "kg";
    let notes: string | undefined;

    if (format === "strong") {
      startedAtRaw = row["Date"] ?? "";
      title = row["Workout Name"]?.trim() || "Strong Workout";
      sessionKey = `${startedAtRaw}|${title}`;
      durationSec = parseDurationToSeconds(row["Duration"]);
      exerciseName = row["Exercise Name"]?.trim() || "";
      weight = toNumber(row["Weight"]);
      reps = toNumber(row["Reps"]);
      setDurationSec = toNumber(row["Seconds"]);
      notes = row["Notes"]?.trim() || undefined;
    } else if (format === "hevy") {
      startedAtRaw = row["start_time"] ?? "";
      title = row["title"]?.trim() || "Hevy Workout";
      sessionKey = `${startedAtRaw}|${title}`;
      exerciseName = row["exercise_title"]?.trim() || "";
      const hasLbs = "weight_lbs" in row && row["weight_lbs"] !== "";
      unit = hasLbs ? "lbs" : "kg";
      weight = toNumber(hasLbs ? row["weight_lbs"] : row["weight_kg"]);
      reps = toNumber(row["reps"]);
      setDurationSec = toNumber(row["duration_seconds"]);
      notes = row["exercise_notes"]?.trim() || undefined;
    } else if (format === "fitnotes") {
      startedAtRaw = row["Date"] ?? "";
      title = `FitNotes · ${startedAtRaw}`;
      sessionKey = startedAtRaw;
      exerciseName = row["Exercise"]?.trim() || "";
      const hasLbs = "Weight (lbs)" in row;
      unit = hasLbs ? "lbs" : "kg";
      weight = toNumber(hasLbs ? row["Weight (lbs)"] : row["Weight (kgs)"]);
      reps = toNumber(row["Reps"]);
      setDurationSec = parseDurationToSeconds(row["Time"]);
    }

    if (!exerciseName) {
      warnings.push(`Row ${idx + 2}: skipped row missing exercise name.`);
      return;
    }

    let sess = sessionMap.get(sessionKey);
    if (!sess) {
      sess = {
        title,
        startedAt: parseDateIso(startedAtRaw),
        durationSec,
        exerciseMap: new Map(),
      };
      sessionMap.set(sessionKey, sess);
    }

    const sets = sess.exerciseMap.get(exerciseName) ?? [];
    sets.push({
      setIndex: sets.length,
      weight,
      reps,
      durationSec: setDurationSec,
      unit,
      notes,
    });
    sess.exerciseMap.set(exerciseName, sets);
  });

  const sessions: ImportedWorkoutSession[] = Array.from(sessionMap.values()).map((s) => ({
    title: s.title,
    startedAt: s.startedAt,
    durationSec: s.durationSec,
    exercises: Array.from(s.exerciseMap.entries()).map(([name, sets]) => ({
      name,
      sets,
    })),
  }));

  if (sessions.length === 0) {
    return {
      ok: false,
      format,
      sessions: [],
      warnings,
      error: "No valid workout rows were found in the CSV file.",
    };
  }

  return {
    ok: true,
    format,
    sessions,
    warnings,
  };
}
