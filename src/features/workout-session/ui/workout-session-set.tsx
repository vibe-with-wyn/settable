"use client";

import { useState } from "react";
import { Check, Minus, Plus, Trash2 } from "lucide-react";
import { useI18n } from "locales/client";

import { cn } from "@/shared/lib/utils";
import { AVAILABLE_WORKOUT_SET_TYPES, MAX_WORKOUT_SET_COLUMNS } from "@/shared/constants/workout-set-types";
import { WorkoutSet, WorkoutSetType, WorkoutSetUnit } from "@/features/workout-session/types/workout-set";
import { getWorkoutSetTypeLabels } from "@/features/workout-session/lib/workout-set-labels";

interface WorkoutSetRowProps {
  set: WorkoutSet;
  setIndex: number;
  onChange: (setIndex: number, data: Partial<WorkoutSet>) => void;
  onFinish: () => void;
  onRemove: () => void;
}

/**
 * SmartGym-inspired active set row:
 * - Circular numbered set badge that lights up in Pine Emerald when completed
 * - Zero native <select> elements — custom segmented kg/lbs toggles & custom metric pills
 * - 44px+ gym-floor touch targets & tabular-nums
 */
export function WorkoutSessionSet({ set, setIndex, onChange, onFinish, onRemove }: WorkoutSetRowProps) {
  const t = useI18n();
  const types = set.types || [];
  const typeLabels = getWorkoutSetTypeLabels(t);

  const handleTypeSelect = (columnIndex: number, nextType: WorkoutSetType) => {
    const newTypes = [...types];
    newTypes[columnIndex] = nextType;
    onChange(setIndex, { types: newTypes });
  };

  const handleValueIntChange = (columnIndex: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValuesInt = Array.isArray(set.valuesInt) ? [...set.valuesInt] : [];
    newValuesInt[columnIndex] = e.target.value ? parseInt(e.target.value, 10) : 0;
    onChange(setIndex, { valuesInt: newValuesInt });
  };

  const handleValueWeightChange = (columnIndex: number) => (value: number) => {
    const newValuesInt = Array.isArray(set.valuesInt) ? [...set.valuesInt] : [];
    newValuesInt[columnIndex] = value;
    onChange(setIndex, { valuesInt: newValuesInt });
  };

  const handleValueSecChange = (columnIndex: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValuesSec = Array.isArray(set.valuesSec) ? [...set.valuesSec] : [];
    newValuesSec[columnIndex] = e.target.value ? parseInt(e.target.value, 10) : 0;
    onChange(setIndex, { valuesSec: newValuesSec });
  };

  const handleUnitSelect = (columnIndex: number, unit: WorkoutSetUnit) => {
    const newUnits = Array.isArray(set.units) ? [...set.units] : [];
    newUnits[columnIndex] = unit;
    onChange(setIndex, { units: newUnits });
  };

  const addColumn = () => {
    if (types.length < MAX_WORKOUT_SET_COLUMNS) {
      const firstAvailableType = AVAILABLE_WORKOUT_SET_TYPES.find((opt) => !types.includes(opt));
      if (firstAvailableType) {
        onChange(setIndex, { types: [...types, firstAvailableType] });
      }
    }
  };

  const removeColumn = (columnIndex: number) => {
    onChange(setIndex, {
      types: types.filter((_, idx) => idx !== columnIndex),
      valuesInt: Array.isArray(set.valuesInt) ? set.valuesInt.filter((_, idx) => idx !== columnIndex) : [],
      valuesSec: Array.isArray(set.valuesSec) ? set.valuesSec.filter((_, idx) => idx !== columnIndex) : [],
      units: Array.isArray(set.units) ? set.units.filter((_, idx) => idx !== columnIndex) : [],
    });
  };

  const renderInputForType = (type: WorkoutSetType, columnIndex: number) => {
    const valuesInt = set.valuesInt || [];
    const valuesSec = set.valuesSec || [];
    const units = set.units || [];
    const activeUnit = (units[columnIndex] ?? "kg") as WorkoutSetUnit;

    const inputClasses =
      "min-h-[44px] w-full min-w-0 rounded-xl border border-black/[0.08] bg-[#F2F4F7] px-2.5 text-center text-base font-bold tabular-nums text-[#111518] focus:border-[#1B7A5E] focus:outline-none disabled:opacity-60 dark:border-white/[0.09] dark:bg-black dark:text-white dark:focus:border-[#22A07B]";

    switch (type) {
      case "TIME":
        return (
          <div className="flex w-full gap-1.5">
            <input
              aria-label="Minutes"
              className={inputClasses}
              disabled={set.completed}
              min={0}
              onChange={handleValueIntChange(columnIndex)}
              pattern="[0-9]*"
              placeholder="min"
              type="number"
              value={valuesInt[columnIndex] ?? ""}
            />
            <input
              aria-label="Seconds"
              className={inputClasses}
              disabled={set.completed}
              max={59}
              min={0}
              onChange={handleValueSecChange(columnIndex)}
              pattern="[0-9]*"
              placeholder="sec"
              type="number"
              value={valuesSec[columnIndex] ?? ""}
            />
          </div>
        );
      case "WEIGHT":
        return (
          <div className="flex w-full items-center gap-1.5">
            <WeightInput
              className={inputClasses}
              disabled={set.completed}
              onValueChange={handleValueWeightChange(columnIndex)}
              value={valuesInt[columnIndex]}
            />
            {/* Custom segmented unit switch (replaces native <select>) */}
            <div className="inline-flex min-h-[44px] shrink-0 items-center rounded-xl border border-black/[0.08] bg-[#F2F4F7] p-1 dark:border-white/[0.09] dark:bg-black">
              {(["kg", "lbs"] as WorkoutSetUnit[]).map((u) => (
                <button
                  className={cn(
                    "min-h-[34px] rounded-lg px-2.5 text-xs font-semibold transition-colors",
                    activeUnit === u
                      ? "bg-white text-[#111518] shadow-sm dark:bg-[#1E2329] dark:text-white"
                      : "text-[#5C6670] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-white",
                  )}
                  disabled={set.completed}
                  key={u}
                  onClick={() => handleUnitSelect(columnIndex, u)}
                  type="button"
                >
                  {u}
                </button>
              ))}
            </div>
          </div>
        );
      case "REPS":
        return (
          <input
            aria-label="Reps"
            className={inputClasses}
            disabled={set.completed}
            min={0}
            onChange={handleValueIntChange(columnIndex)}
            pattern="[0-9]*"
            placeholder="0"
            type="number"
            value={valuesInt[columnIndex] ?? ""}
          />
        );
      case "BODYWEIGHT":
        return (
          <div className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-black/[0.06] bg-[#F2F4F7] text-sm font-semibold text-[#1B7A5E] dark:border-white/[0.08] dark:bg-black dark:text-[#22A07B]">
            Bodyweight
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className={cn(
        "relative mb-3 flex w-full flex-col gap-3 rounded-[20px] border p-4 transition-colors duration-200",
        set.completed
          ? "border-[#1B7A5E]/35 bg-[#1B7A5E]/[0.06] dark:border-[#22A07B]/40 dark:bg-[#22A07B]/[0.1]"
          : "border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none",
      )}
    >
      {/* Top Row: SmartGym Circular Set Number Badge + Remove */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold tabular-nums transition-colors",
              set.completed
                ? "bg-[#1B7A5E] text-white dark:bg-[#22A07B] dark:text-[#05130e]"
                : "border border-black/[0.14] bg-[#F2F4F7] text-[#111518] dark:border-white/[0.16] dark:bg-black dark:text-white",
            )}
          >
            {set.completed ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : setIndex + 1}
          </span>
          <span className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">
            Set {setIndex + 1} {set.completed ? "· Completed" : ""}
          </span>
        </div>

        <button
          aria-label="Remove set"
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#8E98A3] transition-colors hover:bg-red-500/10 hover:text-red-500 disabled:opacity-30"
          disabled={set.completed}
          onClick={onRemove}
          type="button"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Metric Columns (custom pill type switcher — zero native <select>) */}
      <div className={cn("grid w-full gap-3", types.length > 1 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1")}>
        {types.map((type, columnIndex) => {
          const availableTypes = AVAILABLE_WORKOUT_SET_TYPES.filter((option) => !types.includes(option) || option === type);

          return (
            <div className="flex min-w-0 flex-col gap-1.5" key={columnIndex}>
              <div className="flex items-center justify-between gap-1.5">
                <div className="flex flex-wrap items-center gap-1">
                  {availableTypes.map((opt) => (
                    <button
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors",
                        opt === type
                          ? "bg-[#1B7A5E]/12 text-[#1B7A5E] dark:bg-[#22A07B]/20 dark:text-[#22A07B]"
                          : "text-[#5C6670] hover:bg-black/[0.04] dark:text-[#8E98A3] dark:hover:bg-white/[0.07]",
                      )}
                      disabled={set.completed}
                      key={opt}
                      onClick={() => handleTypeSelect(columnIndex, opt)}
                      type="button"
                    >
                      {typeLabels[opt]}
                    </button>
                  ))}
                </div>

                {types.length > 1 && !set.completed && (
                  <button
                    aria-label="Remove metric"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#8E98A3] transition-colors hover:bg-red-500/10 hover:text-red-500"
                    onClick={() => removeColumn(columnIndex)}
                    type="button"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              {renderInputForType(type, columnIndex)}
            </div>
          );
        })}
      </div>

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {types.length < MAX_WORKOUT_SET_COLUMNS && !set.completed && (
          <button
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-black/[0.08] bg-[#F2F4F7] px-4 text-xs font-semibold text-[#111518] transition-colors hover:border-[#1B7A5E]/40 dark:border-white/[0.09] dark:bg-black dark:text-white dark:hover:border-[#22A07B]/40"
            onClick={addColumn}
            type="button"
          >
            <Plus className="h-3.5 w-3.5" />
            {t("workout_builder.session.add_column")}
          </button>
        )}

        {set.completed ? (
          <button
            className="min-h-[42px] flex-1 rounded-full border border-black/[0.09] bg-white px-4 text-sm font-semibold text-[#111518] transition-colors hover:bg-[#F2F4F7] dark:border-white/[0.1] dark:bg-[#1A1D22] dark:text-white dark:hover:bg-[#22262C]"
            onClick={() => onChange(setIndex, { completed: false })}
            type="button"
          >
            {t("commons.edit")}
          </button>
        ) : (
          <button
            className="min-h-[42px] flex-1 rounded-full bg-[#1B7A5E] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#15634C] active:scale-[0.98] dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B]"
            onClick={onFinish}
            type="button"
          >
            {t("workout_builder.session.finish_set")}
          </button>
        )}
      </div>
    </div>
  );
}

const DECIMAL_DRAFT = /^\d*([.,]\d*)?$/;

function WeightInput({
  value,
  disabled,
  className,
  onValueChange,
}: {
  value: number | undefined;
  disabled: boolean;
  className: string;
  onValueChange: (value: number) => void;
}) {
  const [draft, setDraft] = useState(value ? String(value) : "");
  const draftValue = Number.parseFloat(draft.replace(",", ".")) || 0;
  const shown = draftValue === (value ?? 0) ? draft : value ? String(value) : "";

  return (
    <input
      aria-label="Weight"
      className={className}
      disabled={disabled}
      inputMode="decimal"
      onChange={(e) => {
        const next = e.target.value;
        if (!DECIMAL_DRAFT.test(next)) return;
        setDraft(next);
        onValueChange(Number.parseFloat(next.replace(",", ".")) || 0);
      }}
      placeholder="0"
      type="text"
      value={shown}
    />
  );
}
