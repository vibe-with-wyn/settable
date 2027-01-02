import { create } from "zustand";
import { ExerciseAttributeNameEnum, ExerciseAttributeValueEnum } from "@prisma/client";

import { workoutSessionLocal } from "@/shared/lib/workout-session/workout-session.local";
import { WorkoutSession } from "@/shared/lib/workout-session/types/workout-session";
import { convertWeight, type WeightUnit } from "@/shared/lib/weight-conversion";
import { WorkoutSessionExercise, WorkoutSet, WorkoutSetType, WorkoutSetUnit } from "@/features/workout-session/types/workout-set";
import { useWorkoutBuilderStore } from "@/features/workout-builder/model/workout-builder.store";
import { ExerciseWithAttributes } from "@/entities/exercise/types/exercise.types";
import { getExerciseAttributesValueOf } from "@/entities/exercise/shared/muscles";

const REST_TIMER_STORAGE_KEY = "settable:restTimer";
const AUTO_REST_STORAGE_KEY = "settable:autoRest";
const VOLUME_UNIT_STORAGE_KEY = "volumeUnit";

function readSavedWeightUnit(): WorkoutSetUnit {
  if (typeof window === "undefined") return "kg";
  const saved = localStorage.getItem(VOLUME_UNIT_STORAGE_KEY);
  return saved === "lbs" ? "lbs" : "kg";
}

function readSavedAutoRest(): boolean {
  if (typeof window === "undefined") return true;
  const saved = localStorage.getItem(AUTO_REST_STORAGE_KEY);
  if (saved === null) return true;
  return saved === "true";
}

interface PersistedRestTimer {
  startedAt: number | null;
  accumulatedMs: number;
  isRunning: boolean;
}

function persistRestTimer(state: PersistedRestTimer) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(REST_TIMER_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function readPersistedRestTimer(): PersistedRestTimer {
  if (typeof window === "undefined") return { startedAt: null, accumulatedMs: 0, isRunning: false };
  try {
    const raw = sessionStorage.getItem(REST_TIMER_STORAGE_KEY);
    if (!raw) return { startedAt: null, accumulatedMs: 0, isRunning: false };
    const parsed = JSON.parse(raw) as Partial<PersistedRestTimer>;
    return {
      startedAt: typeof parsed.startedAt === "number" ? parsed.startedAt : null,
      accumulatedMs: typeof parsed.accumulatedMs === "number" ? parsed.accumulatedMs : 0,
      isRunning: Boolean(parsed.isRunning),
    };
  } catch {
    return { startedAt: null, accumulatedMs: 0, isRunning: false };
  }
}

function getDefaultSetConfig(
  exercise: ExerciseWithAttributes,
  selectedEquipment: unknown[] = [],
): { types: WorkoutSetType[]; units: WorkoutSetUnit[] } {
  const savedUnit = readSavedWeightUnit();
  const equipmentAttrs = getExerciseAttributesValueOf(exercise, ExerciseAttributeNameEnum.EQUIPMENT);

  const isBodyweightOnly =
    (equipmentAttrs.length > 0 && equipmentAttrs.every((eq) => eq === ExerciseAttributeValueEnum.BODY_ONLY)) ||
    (equipmentAttrs.length === 0 &&
      selectedEquipment.length > 0 &&
      selectedEquipment.every((eq) => eq === ExerciseAttributeValueEnum.BODY_ONLY));

  if (isBodyweightOnly) {
    return { types: ["REPS", "BODYWEIGHT"], units: [] };
  }

  return { types: ["REPS", "WEIGHT"], units: ["kg", savedUnit] };
}

function countCompletedExercises(exercises: WorkoutSessionExercise[]): number {
  return exercises
    .filter((exercise) => exercise.sets.length > 0)
    .filter((exercise) => exercise.sets.every((set) => set.completed)).length;
}

export interface LastPerformanceHint {
  label: string;
  setsCount: number;
}

interface WorkoutSessionProgress {
  exerciseId: string;
  sets: {
    reps: number;
    weight?: number;
    duration?: number;
  }[];
  completed: boolean;
}

interface WorkoutSessionState {
  session: WorkoutSession | null;
  progress: Record<string, WorkoutSessionProgress>;
  elapsedTime: number;
  isTimerRunning: boolean;
  timerStartedAt: number | null;
  timerAccumulatedMs: number;
  autoStartRest: boolean;
  isWorkoutActive: boolean;
  currentExerciseIndex: number;
  currentExercise: WorkoutSessionExercise | null;

  // Progression
  exercisesCompleted: number;
  totalExercises: number;
  progressPercent: number;

  // Actions
  startWorkout: (exercises: ExerciseWithAttributes[] | WorkoutSessionExercise[], equipment: unknown[], muscles: unknown[]) => void;
  quitWorkout: () => void;
  completeWorkout: () => void;
  toggleTimer: () => void;
  resetTimer: () => void;
  startRestTimer: () => void;
  setAutoStartRest: (enabled: boolean) => void;
  getTimerElapsedSeconds: () => number;
  updateExerciseProgress: (exerciseId: string, progressData: Partial<WorkoutSessionProgress>) => void;
  addSet: () => void;
  updateSet: (exerciseIndex: number, setIndex: number, data: Partial<WorkoutSet>) => void;
  removeSet: (exerciseIndex: number, setIndex: number) => void;
  finishSet: (exerciseIndex: number, setIndex: number) => void;
  goToNextExercise: () => void;
  goToPrevExercise: () => void;
  goToExercise: (targetIndex: number) => void;
  formatElapsedTime: () => string;
  getExercisesCompleted: () => number;
  getTotalExercises: () => number;
  getTotalVolume: () => number;
  getTotalVolumeInUnit: (unit: WeightUnit) => number;
  getExerciseVolumeInUnit: (exerciseIndex: number, unit: WeightUnit) => number;
  getLastPerformanceForExercise: (exerciseId: string) => LastPerformanceHint | null;
  loadSessionFromLocal: () => void;
  addExerciseToSession: (exercise: ExerciseWithAttributes) => "added" | "duplicate";
  removeExerciseFromSession: (exerciseIndex: number) => void;
}

export const useWorkoutSessionStore = create<WorkoutSessionState>((set, get) => ({
  session: null,
  progress: {},
  elapsedTime: 0,
  isTimerRunning: false,
  timerStartedAt: null,
  timerAccumulatedMs: 0,
  autoStartRest: true,
  isWorkoutActive: false,
  currentExerciseIndex: 0,
  currentExercise: null,
  exercisesCompleted: 0,
  totalExercises: 0,
  progressPercent: 0,

  startWorkout: (exercises, equipment, muscles) => {
    const sessionExercises: WorkoutSessionExercise[] = exercises.map((ex, idx) => {
      if ("sets" in ex && ex.sets && ex.sets.length > 0) {
        return {
          ...ex,
          order: idx,
        } as WorkoutSessionExercise;
      }

      const defaultConfig = getDefaultSetConfig(ex as ExerciseWithAttributes, equipment);
      return {
        ...ex,
        order: idx,
        sets: [
          {
            id: `${ex.id}-set-1`,
            setIndex: 0,
            types: defaultConfig.types,
            valuesInt: [],
            valuesSec: [],
            units: defaultConfig.units,
            completed: false,
          },
        ],
      } as WorkoutSessionExercise;
    });

    const newSession: WorkoutSession = {
      id: Date.now().toString(),
      userId: "local",
      startedAt: new Date().toISOString(),
      exercises: sessionExercises,
      status: "active",
      muscles: muscles as WorkoutSession["muscles"],
      currentExerciseIndex: 0,
    };

    workoutSessionLocal.add(newSession);
    workoutSessionLocal.setCurrent(newSession.id);
    persistRestTimer({ startedAt: null, accumulatedMs: 0, isRunning: false });

    set({
      session: newSession,
      progress: {},
      elapsedTime: 0,
      isTimerRunning: false,
      timerStartedAt: null,
      timerAccumulatedMs: 0,
      autoStartRest: readSavedAutoRest(),
      isWorkoutActive: true,
      currentExerciseIndex: 0,
      currentExercise: sessionExercises[0] ?? null,
      exercisesCompleted: 0,
      totalExercises: sessionExercises.length,
      progressPercent: 0,
    });
  },

  quitWorkout: () => {
    const { session } = get();
    if (session) {
      workoutSessionLocal.remove(session.id);
    }
    persistRestTimer({ startedAt: null, accumulatedMs: 0, isRunning: false });
    set({
      session: null,
      progress: {},
      elapsedTime: 0,
      isTimerRunning: false,
      timerStartedAt: null,
      timerAccumulatedMs: 0,
      isWorkoutActive: false,
      currentExerciseIndex: 0,
      currentExercise: null,
      exercisesCompleted: 0,
      totalExercises: 0,
      progressPercent: 0,
    });
  },

  completeWorkout: () => {
    const { session } = get();
    persistRestTimer({ startedAt: null, accumulatedMs: 0, isRunning: false });

    if (session) {
      const endedAt = new Date().toISOString();
      const durationSec = Math.max(0, Math.round((new Date(endedAt).getTime() - new Date(session.startedAt).getTime()) / 1000));
      const completedSession: WorkoutSession = {
        ...session,
        status: "completed",
        endedAt,
        duration: durationSec,
      };
      workoutSessionLocal.update(session.id, { status: "completed", endedAt, duration: durationSec });
      set({
        session: completedSession,
        progress: {},
        elapsedTime: durationSec,
        isTimerRunning: false,
        timerStartedAt: null,
        timerAccumulatedMs: 0,
        isWorkoutActive: false,
        currentExerciseIndex: 0,
      });
    }

    useWorkoutBuilderStore.getState().setStep(1);
  },

  toggleTimer: () => {
    set((state) => {
      const now = Date.now();
      if (state.isTimerRunning) {
        const gained = state.timerStartedAt ? Math.max(0, now - state.timerStartedAt) : 0;
        const nextAccum = state.timerAccumulatedMs + gained;
        persistRestTimer({ startedAt: null, accumulatedMs: nextAccum, isRunning: false });
        if (state.session) {
          workoutSessionLocal.update(state.session.id, { isActive: false });
        }
        return {
          isTimerRunning: false,
          timerStartedAt: null,
          timerAccumulatedMs: nextAccum,
        };
      }

      persistRestTimer({ startedAt: now, accumulatedMs: state.timerAccumulatedMs, isRunning: true });
      if (state.session) {
        workoutSessionLocal.update(state.session.id, { isActive: true });
      }
      return {
        isTimerRunning: true,
        timerStartedAt: now,
      };
    });
  },

  resetTimer: () => {
    persistRestTimer({ startedAt: null, accumulatedMs: 0, isRunning: false });
    set((state) => {
      if (state.session) {
        workoutSessionLocal.update(state.session.id, { duration: 0, isActive: false });
      }
      return {
        elapsedTime: 0,
        isTimerRunning: false,
        timerStartedAt: null,
        timerAccumulatedMs: 0,
      };
    });
  },

  startRestTimer: () => {
    const now = Date.now();
    persistRestTimer({ startedAt: now, accumulatedMs: 0, isRunning: true });
    set({
      elapsedTime: 0,
      isTimerRunning: true,
      timerStartedAt: now,
      timerAccumulatedMs: 0,
    });
  },

  setAutoStartRest: (enabled) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(AUTO_REST_STORAGE_KEY, String(enabled));
    }
    set({ autoStartRest: enabled });
  },

  getTimerElapsedSeconds: () => {
    const { isTimerRunning, timerStartedAt, timerAccumulatedMs } = get();
    const liveMs = isTimerRunning && timerStartedAt ? Math.max(0, Date.now() - timerStartedAt) : 0;
    return Math.floor((timerAccumulatedMs + liveMs) / 1000);
  },

  updateExerciseProgress: (exerciseId, progressData) => {
    set((state) => ({
      progress: {
        ...state.progress,
        [exerciseId]: {
          ...state.progress[exerciseId],
          exerciseId,
          sets: [],
          completed: false,
          ...progressData,
        },
      },
    }));
  },

  addSet: () => {
    const { session, currentExerciseIndex } = get();
    if (!session) return;

    const exIdx = currentExerciseIndex;
    const currentExercise = session.exercises[exIdx];
    if (!currentExercise) return;
    const sets = currentExercise.sets;

    const savedUnit = readSavedWeightUnit();
    let typesToCopy: WorkoutSetType[] = ["REPS", "WEIGHT"];
    let unitsToCopy: WorkoutSetUnit[] = ["kg", savedUnit];
    let valuesIntToCopy: number[] = [];
    let valuesSecToCopy: number[] = [];

    if (sets.length > 0) {
      const lastSet = sets[sets.length - 1];
      if (lastSet.types && lastSet.types.length > 0) {
        typesToCopy = [...lastSet.types];
      }
      if (lastSet.units && lastSet.units.length > 0) {
        unitsToCopy = [...lastSet.units];
      } else {
        unitsToCopy = typesToCopy.map((type) => (type === "WEIGHT" ? savedUnit : "kg"));
      }
      if (Array.isArray(lastSet.valuesInt) && lastSet.valuesInt.length > 0) {
        valuesIntToCopy = [...lastSet.valuesInt];
      }
      if (Array.isArray(lastSet.valuesSec) && lastSet.valuesSec.length > 0) {
        valuesSecToCopy = [...lastSet.valuesSec];
      }
    }

    const newSet: WorkoutSet = {
      id: `${currentExercise.id}-set-${Date.now()}-${sets.length + 1}`,
      setIndex: sets.length,
      types: typesToCopy,
      valuesInt: valuesIntToCopy,
      valuesSec: valuesSecToCopy,
      units: unitsToCopy,
      completed: false,
    };

    const updatedExercises = session.exercises.map((ex, idx) => (idx === exIdx ? { ...ex, sets: [...ex.sets, newSet] } : ex));
    const completedCount = countCompletedExercises(updatedExercises);

    workoutSessionLocal.update(session.id, { exercises: updatedExercises });

    set({
      session: { ...session, exercises: updatedExercises },
      currentExercise: { ...updatedExercises[exIdx] },
      exercisesCompleted: completedCount,
      totalExercises: updatedExercises.length,
      progressPercent: updatedExercises.length > 0 ? Math.round((completedCount / updatedExercises.length) * 100) : 0,
    });
  },

  updateSet: (exerciseIndex, setIndex, data) => {
    const { session } = get();
    if (!session) return;

    const targetExercise = session.exercises[exerciseIndex];
    if (!targetExercise) return;

    const updatedSets = targetExercise.sets.map((setItem, idx) => (idx === setIndex ? { ...setItem, ...data } : setItem));
    const updatedExercises = session.exercises.map((ex, idx) => (idx === exerciseIndex ? { ...ex, sets: updatedSets } : ex));
    const completedCount = countCompletedExercises(updatedExercises);

    workoutSessionLocal.update(session.id, { exercises: updatedExercises });

    set({
      session: { ...session, exercises: updatedExercises },
      currentExercise: { ...updatedExercises[exerciseIndex] },
      exercisesCompleted: completedCount,
      totalExercises: updatedExercises.length,
      progressPercent: updatedExercises.length > 0 ? Math.round((completedCount / updatedExercises.length) * 100) : 0,
    });
  },

  removeSet: (exerciseIndex, setIndex) => {
    const { session } = get();
    if (!session) return;
    const targetExercise = session.exercises[exerciseIndex];
    if (!targetExercise) return;
    const updatedSets = targetExercise.sets.filter((_, idx) => idx !== setIndex);
    const updatedExercises = session.exercises.map((ex, idx) => (idx === exerciseIndex ? { ...ex, sets: updatedSets } : ex));
    const completedCount = countCompletedExercises(updatedExercises);

    workoutSessionLocal.update(session.id, { exercises: updatedExercises });
    set({
      session: { ...session, exercises: updatedExercises },
      currentExercise: { ...updatedExercises[exerciseIndex] },
      exercisesCompleted: completedCount,
      totalExercises: updatedExercises.length,
      progressPercent: updatedExercises.length > 0 ? Math.round((completedCount / updatedExercises.length) * 100) : 0,
    });
  },

  finishSet: (exerciseIndex, setIndex) => {
    get().updateSet(exerciseIndex, setIndex, { completed: true });

    if (get().autoStartRest) {
      get().startRestTimer();
    }
  },

  goToNextExercise: () => {
    const { session, currentExerciseIndex } = get();
    if (!session) return;
    const idx = currentExerciseIndex;
    if (idx < session.exercises.length - 1) {
      workoutSessionLocal.update(session.id, { currentExerciseIndex: idx + 1 });
      set({
        currentExerciseIndex: idx + 1,
        currentExercise: session.exercises[idx + 1],
      });
    }
  },

  goToPrevExercise: () => {
    const { session, currentExerciseIndex } = get();
    if (!session) return;
    const idx = currentExerciseIndex;
    if (idx > 0) {
      workoutSessionLocal.update(session.id, { currentExerciseIndex: idx - 1 });
      set({
        currentExerciseIndex: idx - 1,
        currentExercise: session.exercises[idx - 1],
      });
    }
  },

  goToExercise: (targetIndex) => {
    const { session } = get();
    if (!session) return;
    if (targetIndex >= 0 && targetIndex < session.exercises.length) {
      workoutSessionLocal.update(session.id, { currentExerciseIndex: targetIndex });
      set({
        currentExerciseIndex: targetIndex,
        currentExercise: session.exercises[targetIndex],
      });
    }
  },

  getExercisesCompleted: () => {
    const { session } = get();
    if (!session) return 0;
    return countCompletedExercises(session.exercises);
  },

  getTotalExercises: () => {
    const { session } = get();
    if (!session) return 0;
    return session.exercises.length;
  },

  getTotalVolume: () => {
    const { session } = get();
    if (!session) return 0;

    let totalVolume = 0;

    session.exercises.forEach((exercise) => {
      exercise.sets.forEach((setItem) => {
        if (setItem.completed && setItem.types.includes("REPS") && setItem.types.includes("WEIGHT") && setItem.valuesInt) {
          const repsIndex = setItem.types.indexOf("REPS");
          const weightIndex = setItem.types.indexOf("WEIGHT");

          const reps = setItem.valuesInt[repsIndex] || 0;
          const weight = setItem.valuesInt[weightIndex] || 0;

          const weightInKg = setItem.units && setItem.units[weightIndex] === "lbs" ? weight * 0.453592 : weight;
          totalVolume += reps * weightInKg;
        }
      });
    });

    return Math.round(totalVolume);
  },

  getTotalVolumeInUnit: (unit: WeightUnit) => {
    const { session } = get();
    if (!session) return 0;

    let totalVolume = 0;

    session.exercises.forEach((exercise) => {
      exercise.sets.forEach((setItem) => {
        if (setItem.completed && setItem.types.includes("REPS") && setItem.types.includes("WEIGHT") && setItem.valuesInt) {
          const repsIndex = setItem.types.indexOf("REPS");
          const weightIndex = setItem.types.indexOf("WEIGHT");

          const reps = setItem.valuesInt[repsIndex] || 0;
          const weight = setItem.valuesInt[weightIndex] || 0;
          const originalUnit: WeightUnit = setItem.units && setItem.units[weightIndex] === "lbs" ? "lbs" : "kg";
          const convertedWeight = convertWeight(weight, originalUnit, unit);

          totalVolume += reps * convertedWeight;
        }
      });
    });

    return Math.round(totalVolume * 10) / 10;
  },

  getExerciseVolumeInUnit: (exerciseIndex: number, unit: WeightUnit) => {
    const { session } = get();
    const exercise = session?.exercises[exerciseIndex];
    if (!exercise) return 0;

    let volume = 0;
    exercise.sets.forEach((setItem) => {
      if (setItem.completed && setItem.types.includes("REPS") && setItem.types.includes("WEIGHT") && setItem.valuesInt) {
        const repsIndex = setItem.types.indexOf("REPS");
        const weightIndex = setItem.types.indexOf("WEIGHT");
        const reps = setItem.valuesInt[repsIndex] || 0;
        const weight = setItem.valuesInt[weightIndex] || 0;
        const originalUnit: WeightUnit = setItem.units && setItem.units[weightIndex] === "lbs" ? "lbs" : "kg";
        volume += reps * convertWeight(weight, originalUnit, unit);
      }
    });

    return Math.round(volume * 10) / 10;
  },

  getLastPerformanceForExercise: (exerciseId: string) => {
    const currentId = get().session?.id;
    const allSessions = workoutSessionLocal
      .getAll()
      .filter((s) => s.id !== currentId && s.status === "completed")
      .sort((a, b) => new Date(b.endedAt || b.startedAt).getTime() - new Date(a.endedAt || a.startedAt).getTime());

    for (const prev of allSessions) {
      const match = prev.exercises.find((ex) => ex.id === exerciseId);
      if (!match) continue;
      const doneSets = match.sets.filter((s) => s.completed);
      if (doneSets.length === 0) continue;

      // Pick the best / heaviest completed set as quick reference
      const topSet = doneSets[doneSets.length - 1];
      const repsIdx = topSet.types.indexOf("REPS");
      const weightIdx = topSet.types.indexOf("WEIGHT");
      const timeIdx = topSet.types.indexOf("TIME");

      const reps = repsIdx >= 0 ? topSet.valuesInt?.[repsIdx] || 0 : 0;
      const weight = weightIdx >= 0 ? topSet.valuesInt?.[weightIdx] || 0 : 0;
      const unit: WeightUnit = weightIdx >= 0 && topSet.units?.[weightIdx] === "lbs" ? "lbs" : "kg";

      if (reps > 0 && weight > 0) {
        return { label: `${reps} x ${weight} ${unit}`, setsCount: doneSets.length };
      }
      if (reps > 0) {
        return { label: `${reps} reps`, setsCount: doneSets.length };
      }
      if (timeIdx >= 0) {
        const mins = topSet.valuesInt?.[timeIdx] || 0;
        const secs = topSet.valuesSec?.[timeIdx] || 0;
        if (mins > 0 || secs > 0) {
          return { label: mins > 0 ? `${mins}m ${secs}s` : `${secs}s`, setsCount: doneSets.length };
        }
      }
    }

    return null;
  },

  formatElapsedTime: () => {
    const secsTotal = get().getTimerElapsedSeconds();
    const hours = Math.floor(secsTotal / 3600);
    const minutes = Math.floor((secsTotal % 3600) / 60);
    const secs = secsTotal % 60;
    if (hours > 0) {
      return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
    return `${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  },

  loadSessionFromLocal: () => {
    const currentId = workoutSessionLocal.getCurrent();
    if (currentId) {
      const session = workoutSessionLocal.getById(currentId);
      if (session && session.status === "active") {
        const safeIdx = Math.min(Math.max(0, session.currentExerciseIndex ?? 0), Math.max(0, session.exercises.length - 1));
        const persistedTimer = readPersistedRestTimer();
        const completedCount = countCompletedExercises(session.exercises);
        set({
          session,
          isWorkoutActive: true,
          currentExerciseIndex: safeIdx,
          currentExercise: session.exercises[safeIdx] ?? null,
          isTimerRunning: persistedTimer.isRunning,
          timerStartedAt: persistedTimer.startedAt,
          timerAccumulatedMs: persistedTimer.accumulatedMs,
          autoStartRest: readSavedAutoRest(),
          exercisesCompleted: completedCount,
          totalExercises: session.exercises.length,
          progressPercent: session.exercises.length > 0 ? Math.round((completedCount / session.exercises.length) * 100) : 0,
        });
      }
    }
  },

  addExerciseToSession: (exercise) => {
    const { session } = get();
    if (!session) return "duplicate";

    const exerciseExists = session.exercises.some((ex) => ex.id === exercise.id);
    if (exerciseExists) {
      return "duplicate";
    }

    const defaultConfig = getDefaultSetConfig(exercise);
    const newExercise: WorkoutSessionExercise = {
      ...exercise,
      order: session.exercises.length,
      sets: [
        {
          id: `${exercise.id}-set-1`,
          setIndex: 0,
          types: defaultConfig.types,
          valuesInt: [],
          valuesSec: [],
          units: defaultConfig.units,
          completed: false,
        },
      ],
    };

    const updatedExercises = [...session.exercises, newExercise];
    const updatedSession = { ...session, exercises: updatedExercises };
    const completedCount = countCompletedExercises(updatedExercises);

    workoutSessionLocal.update(session.id, { exercises: updatedExercises });

    set({
      session: updatedSession,
      exercisesCompleted: completedCount,
      totalExercises: updatedExercises.length,
      progressPercent: updatedExercises.length > 0 ? Math.round((completedCount / updatedExercises.length) * 100) : 0,
    });

    return "added";
  },

  removeExerciseFromSession: (exerciseIndex) => {
    const { session, currentExerciseIndex } = get();
    if (!session || session.exercises.length <= 1) return;

    const updatedExercises = session.exercises
      .filter((_, idx) => idx !== exerciseIndex)
      .map((ex, idx) => ({ ...ex, order: idx }));

    const nextIdx = Math.min(currentExerciseIndex, updatedExercises.length - 1);
    const completedCount = countCompletedExercises(updatedExercises);

    workoutSessionLocal.update(session.id, {
      exercises: updatedExercises,
      currentExerciseIndex: nextIdx,
    });

    set({
      session: { ...session, exercises: updatedExercises, currentExerciseIndex: nextIdx },
      currentExerciseIndex: nextIdx,
      currentExercise: updatedExercises[nextIdx] ?? null,
      exercisesCompleted: completedCount,
      totalExercises: updatedExercises.length,
      progressPercent: updatedExercises.length > 0 ? Math.round((completedCount / updatedExercises.length) * 100) : 0,
    });
  },
}));
