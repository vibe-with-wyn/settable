"use client";

import { useState } from "react";
import { Check, ChevronDown, Minus, MoreHorizontal, Plus, Trash2 } from "lucide-react";
import { useI18n } from "locales/client";

import { cn } from "@/shared/lib/utils";
import { AVAILABLE_WORKOUT_SET_TYPES, MAX_WORKOUT_SET_COLUMNS } from "@/shared/constants/workout-set-types";
import { WorkoutSet, WorkoutSetType, WorkoutSetUnit } from "@/features/workout-session/types/workout-set";
import { getWorkoutSetTypeLabels } from "@/features/workout-session/lib/workout-set-labels";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface WorkoutSetRowProps {
  set: WorkoutSet;
  setIndex: number;
  onChange: (setIndex: number, data: Partial<WorkoutSet>) => void;
  onFinish: () => void;
  onRemove: () => void;
}

/**
 * Effortless gym-floor active set row:
 * - Select-on-focus inputs + inline -/+ steppers (+/-1 rep, +/-2.5 kg or +/-5 lbs)
 * - Pressing Enter in any field checks off the set immediately
 * - Column type switch tucked inside clickable column labels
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

  const setIntValue = (columnIndex: number, nextVal: number) => {
    const newValuesInt = Array.isArray(set.valuesInt) ? [...set.valuesInt] : [];
    newValuesInt[columnIndex] = Math.max(0, nextVal);
    onChange(setIndex, { valuesInt: newValuesInt });
  };

  const handleValueIntChange = (columnIndex: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setIntValue(columnIndex, e.target.value ? parseInt(e.target.value, 10) : 0);
  };

  const handleValueWeightChange = (columnIndex: number) => (value: number) => {
    const newValuesInt = Array.isArray(set.valuesInt) ? [...set.valuesInt] : [];
    newValuesInt[columnIndex] = Math.max(0, Math.round(value * 10) / 10);
    onChange(setIndex, { valuesInt: newValuesInt });
  };

  const handleValueSecChange = (columnIndex: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValuesSec = Array.isArray(set.valuesSec) ? [...set.valuesSec] : [];
    newValuesSec[columnIndex] = e.target.value ? Math.max(0, Math.min(59, parseInt(e.target.value, 10))) : 0;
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

  const handleToggleComplete = () => {
    if (set.completed) {
      onChange(setIndex, { completed: false });
    } else {
      onFinish();
    }
  };

  const handleEnterFinish = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !set.completed) {
      e.preventDefault();
      onFinish();
    }
  };

  const renderInputForType = (type: WorkoutSetType, columnIndex: number) => {
    const valuesInt = set.valuesInt || [];
    const valuesSec = set.valuesSec || [];
    const units = set.units || [];
    const activeUnit = (units[columnIndex] ?? "kg") as WorkoutSetUnit;
    const weightStep = activeUnit === "lbs" ? 5 : 2.5;

    const bareInputClasses =
      "h-11 w-full min-w-0 rounded-xl border border-black/[0.1] bg-white px-3 text-center font-display text-base font-bold tabular-nums text-[#111518] placeholder:text-[#8E98A3] transition-colors focus:border-[#1B7A5E] focus:outline-none focus:ring-2 focus:ring-[#1B7A5E]/20 disabled:opacity-60 dark:border-white/[0.09] dark:bg-black/60 dark:text-white dark:placeholder:text-[#5C6670] dark:focus:border-[#22A07B] dark:focus:bg-[#0B0D0F] dark:focus:ring-[#22A07B]/20";

    const stepperShellClasses =
      "flex h-11 w-full items-center overflow-hidden rounded-xl border border-black/[0.1] bg-white transition-colors focus-within:border-[#1B7A5E] focus-within:ring-2 focus-within:ring-[#1B7A5E]/20 dark:border-white/[0.09] dark:bg-black/60 dark:focus-within:border-[#22A07B] dark:focus-within:bg-[#0B0D0F] dark:focus-within:ring-[#22A07B]/20";

    const nudgeBtnClasses =
      "flex h-full w-8 shrink-0 items-center justify-center text-[#5C6670] transition-colors hover:bg-black/[0.04] hover:text-[#111518] disabled:pointer-events-none disabled:opacity-35 dark:text-[#8E98A3] dark:hover:bg-white/[0.07] dark:hover:text-white";

    switch (type) {
      case "TIME":
        return (
          <div className="flex w-full gap-1.5">
            <input
              aria-label="Minutes"
              className={bareInputClasses}
              disabled={set.completed}
              inputMode="numeric"
              min={0}
              onChange={handleValueIntChange(columnIndex)}
              onFocus={(e) => e.currentTarget.select()}
              onKeyDown={handleEnterFinish}
              placeholder="min"
              type="number"
              value={valuesInt[columnIndex] ?? ""}
            />
            <input
              aria-label="Seconds"
              className={bareInputClasses}
              disabled={set.completed}
              inputMode="numeric"
              max={59}
              min={0}
              onChange={handleValueSecChange(columnIndex)}
              onFocus={(e) => e.currentTarget.select()}
              onKeyDown={handleEnterFinish}
              placeholder="sec"
              type="number"
              value={valuesSec[columnIndex] ?? ""}
            />
          </div>
        );
      case "WEIGHT": {
        const currentWeight = valuesInt[columnIndex] ?? 0;
        return (
          <div className="flex w-full items-center gap-1.5">
            <div className={stepperShellClasses}>
              <button
                aria-label={`Decrease weight by ${weightStep} ${activeUnit}`}
                className={nudgeBtnClasses}
                disabled={set.completed || currentWeight <= 0}
                onClick={() => handleValueWeightChange(columnIndex)(currentWeight - weightStep)}
                type="button"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <WeightInput
                className="h-full min-w-0 flex-1 bg-transparent px-1 text-center font-display text-base font-bold tabular-nums text-[#111518] placeholder:text-[#8E98A3] focus:outline-none disabled:opacity-60 dark:text-white dark:placeholder:text-[#5C6670]"
                disabled={set.completed}
                onEnter={handleEnterFinish}
                onValueChange={handleValueWeightChange(columnIndex)}
                value={valuesInt[columnIndex]}
              />
              <button
                aria-label={`Increase weight by ${weightStep} ${activeUnit}`}
                className={nudgeBtnClasses}
                disabled={set.completed}
                onClick={() => handleValueWeightChange(columnIndex)(currentWeight + weightStep)}
                type="button"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="inline-flex h-11 shrink-0 items-center rounded-xl border border-black/[0.08] bg-[#F2F4F7]/70 p-1 dark:border-white/[0.09] dark:bg-black/60">
              {(["kg", "lbs"] as WorkoutSetUnit[]).map((u) => (
                <button
                  aria-pressed={activeUnit === u}
                  className={cn(
                    "h-full rounded-lg px-2 text-[11px] font-semibold transition-colors",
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
      }
      case "REPS": {
        const currentReps = valuesInt[columnIndex] ?? 0;
        return (
          <div className={stepperShellClasses}>
            <button
              aria-label="Decrease reps by 1"
              className={nudgeBtnClasses}
              disabled={set.completed || currentReps <= 0}
              onClick={() => setIntValue(columnIndex, currentReps - 1)}
              type="button"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <input
              aria-label="Reps"
              className="h-full min-w-0 flex-1 bg-transparent px-1 text-center font-display text-base font-bold tabular-nums text-[#111518] placeholder:text-[#8E98A3] focus:outline-none disabled:opacity-60 dark:text-white dark:placeholder:text-[#5C6670] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              disabled={set.completed}
              inputMode="numeric"
              min={0}
              onChange={handleValueIntChange(columnIndex)}
              onFocus={(e) => e.currentTarget.select()}
              onKeyDown={handleEnterFinish}
              placeholder="0"
              type="number"
              value={valuesInt[columnIndex] ?? ""}
            />
            <button
              aria-label="Increase reps by 1"
              className={nudgeBtnClasses}
              disabled={set.completed}
              onClick={() => setIntValue(columnIndex, currentReps + 1)}
              type="button"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      }
      case "BODYWEIGHT":
        return (
          <div className="flex h-11 w-full items-center justify-center rounded-xl border border-black/[0.06] bg-[#F2F4F7]/70 text-xs font-semibold text-[#1B7A5E] dark:border-white/[0.08] dark:bg-black/60 dark:text-[#22A07B]">
            {typeLabels.BODYWEIGHT}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-2xl border p-3.5 transition-colors duration-150 sm:flex-row sm:items-end sm:gap-3.5 sm:p-4",
        set.completed
          ? "border-[#1B7A5E]/30 bg-[#1B7A5E]/[0.06] dark:border-[#22A07B]/35 dark:bg-[#22A07B]/[0.09]"
          : "border-black/[0.06] bg-[#F2F4F7]/35 dark:border-white/[0.07] dark:bg-black/35",
      )}
    >
      {/* Left: Set Number + Mobile Row Actions */}
      <div className="flex items-center justify-between sm:block sm:self-center">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-xs font-bold tabular-nums transition-colors",
              set.completed
                ? "bg-[#1B7A5E] text-white dark:bg-[#22A07B] dark:text-[#05130e]"
                : "border border-black/[0.1] bg-white text-[#111518] dark:border-white/[0.12] dark:bg-[#121417] dark:text-white",
            )}
          >
            {setIndex + 1}
          </span>
          <span className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3] sm:hidden">Set {setIndex + 1}</span>
        </div>

        <div className="sm:hidden">
          <SetRowMenu
            canAddColumn={types.length < MAX_WORKOUT_SET_COLUMNS && !set.completed}
            completed={set.completed}
            onAddColumn={addColumn}
            onRemove={onRemove}
          />
        </div>
      </div>

      {/* Middle: Clean Metric Columns (never crushes on 3 columns — wraps cleanly into 2-up grid) */}
      <div
        className={cn(
          "grid min-w-0 flex-1 gap-2.5",
          types.length >= 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1",
        )}
      >
        {types.map((type, columnIndex) => {
          const availableTypes = AVAILABLE_WORKOUT_SET_TYPES.filter((option) => !types.includes(option) || option === type);

          return (
            <div className="min-w-0 space-y-1" key={columnIndex}>
              {set.completed ? (
                <span className="block px-0.5 text-[11px] font-medium text-[#5C6670] dark:text-[#8E98A3]">
                  {typeLabels[type]}
                </span>
              ) : (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      className="inline-flex items-center gap-1 rounded-md px-1 py-0.5 text-[11px] font-semibold text-[#5C6670] transition-colors hover:bg-black/[0.05] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:bg-white/[0.07] dark:hover:text-white"
                      type="button"
                    >
                      <span>{typeLabels[type]}</span>
                      <ChevronDown className="h-3 w-3 opacity-70" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="min-w-[140px]">
                    {availableTypes.map((opt) => (
                      <DropdownMenuItem
                        className={cn(opt === type && "font-semibold text-[#1B7A5E] dark:text-[#22A07B]")}
                        key={opt}
                        onSelect={() => handleTypeSelect(columnIndex, opt)}
                      >
                        {typeLabels[opt]}
                      </DropdownMenuItem>
                    ))}
                    {types.length > 1 && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-rose-600 focus:text-rose-600 dark:text-rose-400 dark:focus:text-rose-400"
                          onSelect={() => removeColumn(columnIndex)}
                        >
                          Remove {typeLabels[type]}
                        </DropdownMenuItem>
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

              {renderInputForType(type, columnIndex)}
            </div>
          );
        })}
      </div>

      {/* Right: Complete Check Toggle + Desktop Row Menu */}
      <div className="flex items-center gap-1.5">
        <button
          aria-label={set.completed ? t("commons.edit") : t("workout_builder.session.finish_set")}
          aria-pressed={set.completed}
          className={cn(
            "flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl font-semibold transition-colors sm:w-11 sm:flex-none",
            set.completed
              ? "bg-[#1B7A5E] text-white hover:bg-[#15634C] dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B]"
              : "border border-black/[0.1] bg-white text-[#111518] hover:border-[#1B7A5E] hover:text-[#1B7A5E] dark:border-white/[0.12] dark:bg-[#121417] dark:text-[#E6ECF1] dark:hover:border-[#22A07B] dark:hover:text-[#22A07B]",
          )}
          onClick={handleToggleComplete}
          title={set.completed ? t("commons.edit") : t("workout_builder.session.finish_set")}
          type="button"
        >
          <Check className="h-4 w-4" strokeWidth={2.5} />
          <span className="text-xs sm:hidden">
            {set.completed ? t("commons.edit") : t("workout_builder.session.finish_set")}
          </span>
        </button>

        <div className="hidden sm:block">
          <SetRowMenu
            canAddColumn={types.length < MAX_WORKOUT_SET_COLUMNS && !set.completed}
            completed={set.completed}
            onAddColumn={addColumn}
            onRemove={onRemove}
          />
        </div>
      </div>
    </div>
  );
}

function SetRowMenu({
  canAddColumn,
  completed,
  onAddColumn,
  onRemove,
}: {
  canAddColumn: boolean;
  completed: boolean;
  onAddColumn: () => void;
  onRemove: () => void;
}) {
  const t = useI18n();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          aria-label="Set options"
          className="flex h-9 w-9 items-center justify-center rounded-xl text-[#5C6670] transition-colors hover:bg-black/[0.05] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:bg-white/[0.08] dark:hover:text-white"
          type="button"
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[160px]">
        {canAddColumn && (
          <DropdownMenuItem onSelect={onAddColumn}>
            <Plus className="mr-2 h-3.5 w-3.5" />
            {t("workout_builder.session.add_column")}
          </DropdownMenuItem>
        )}
        <DropdownMenuItem
          className="text-rose-600 focus:text-rose-600 dark:text-rose-400 dark:focus:text-rose-400"
          disabled={completed}
          onSelect={onRemove}
        >
          <Trash2 className="mr-2 h-3.5 w-3.5" />
          Remove set
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const DECIMAL_DRAFT = /^\d*([.,]\d*)?$/;

function WeightInput({
  value,
  disabled,
  className,
  onValueChange,
  onEnter,
}: {
  value: number | undefined;
  disabled: boolean;
  className: string;
  onValueChange: (value: number) => void;
  onEnter: (e: React.KeyboardEvent<HTMLInputElement>) => void;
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
      onFocus={(e) => e.currentTarget.select()}
      onKeyDown={onEnter}
      placeholder="0"
      type="text"
      value={shown}
    />
  );
}
