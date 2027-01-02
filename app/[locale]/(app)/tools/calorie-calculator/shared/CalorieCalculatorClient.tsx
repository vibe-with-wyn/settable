"use client";

import { useMemo, useState } from "react";

import { BodyFatInput } from "./components/BodyFatInput";
import {
  GenderSelector,
  WeightInput,
  HeightInput,
  AgeInput,
  UnitSelector,
  ActivityLevelSelector,
  GoalSelector,
  ResultsDisplay,
} from "./components";
import { calculateCalories, type CalorieCalculatorInputs } from "./calorie-formulas.utils";

import type { CalculatorConfig } from "./types";

import { env } from "@/env";
import { HorizontalBottomBanner } from "@/components/ads";

interface CalorieCalculatorClientProps {
  config: CalculatorConfig;
}

export function CalorieCalculatorClient({ config }: CalorieCalculatorClientProps) {
  const [gender, setGender] = useState<CalorieCalculatorInputs["gender"]>("male");
  const [unit, setUnit] = useState<CalorieCalculatorInputs["unit"]>("metric");
  const [age, setAge] = useState(25);
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(70);
  const [activityLevel, setActivityLevel] = useState<CalorieCalculatorInputs["activityLevel"]>("moderate");
  const [goal, setGoal] = useState<CalorieCalculatorInputs["goal"]>("maintain");
  const [bodyFatPercentage, setBodyFatPercentage] = useState(18);

  const handleUnitChange = (newUnit: CalorieCalculatorInputs["unit"]) => {
    if (newUnit === unit) return;
    setUnit(newUnit);
    if (newUnit === "imperial") {
      setWeight(Math.round(weight * 2.20462));
      setHeight(Math.round(height / 2.54));
    } else {
      setWeight(Math.round(weight / 2.20462));
      setHeight(Math.round(height * 2.54));
    }
  };

  // Live calculation: instant feedback with zero submit friction
  const results = useMemo(() => {
    if (age < 13 || height <= 0 || weight <= 0) return null;
    try {
      return calculateCalories(
        {
          gender,
          unit,
          age,
          height,
          weight,
          activityLevel,
          goal,
          ...(config.requiresBodyFat && { bodyFatPercentage }),
        },
        config.formula,
      );
    } catch {
      return null;
    }
  }, [gender, unit, age, height, weight, activityLevel, goal, bodyFatPercentage, config.formula, config.requiresBodyFat]);

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
      {/* Inputs */}
      <form
        className="space-y-5 rounded-[24px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:p-6 lg:col-span-7"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <GenderSelector onChange={setGender} value={gender} />
          <UnitSelector onChange={handleUnitChange} value={unit} />
        </div>

        <AgeInput onChange={setAge} value={age} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <HeightInput onChange={setHeight} unit={unit} value={height} />
          <WeightInput onChange={setWeight} unit={unit} value={weight} />
        </div>

        {config.requiresBodyFat && <BodyFatInput onChange={setBodyFatPercentage} value={bodyFatPercentage} />}

        <ActivityLevelSelector onChange={setActivityLevel} value={activityLevel} />
        <GoalSelector onChange={setGoal} value={goal} />

        {env.NEXT_PUBLIC_BOTTOM_CALORIE_CALCULATOR_AD_SLOT && (
          <HorizontalBottomBanner adSlot={env.NEXT_PUBLIC_BOTTOM_CALORIE_CALCULATOR_AD_SLOT} />
        )}
      </form>

      {/* Live Sticky Results */}
      <div className="lg:sticky lg:top-20 lg:col-span-5">
        {results && <ResultsDisplay results={results} />}
      </div>
    </div>
  );
}
