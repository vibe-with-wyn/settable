"use client";

import { useMemo, useState } from "react";
import { useI18n } from "locales/client";
import {
  BmiData,
  UnitSystem,
  calculateBmi,
  convertHeight,
  convertWeight,
} from "app/[locale]/(app)/tools/bmi-calculator/bmi-calculator.utils";

import { BmiWeightInput } from "./components/BmiWeightInput";
import { BmiUnitSelector } from "./components/BmiUnitSelector";
import { BmiResultsDisplay } from "./components/BmiResultsDisplay";
import { BmiHeightInput } from "./components/BmiHeightInput";

export function BmiCalculatorClient() {
  const t = useI18n();
  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [height, setHeight] = useState<number>(170);
  const [weight, setWeight] = useState<number>(70);

  const handleUnitChange = (nextUnit: UnitSystem) => {
    if (nextUnit === unit) return;
    setHeight((prev) => Math.round(convertHeight(prev, unit, nextUnit)));
    setWeight((prev) => Math.round(convertWeight(prev, unit, nextUnit) * 10) / 10);
    setUnit(nextUnit);
  };

  const result = useMemo(() => {
    if (height <= 0 || weight <= 0) return null;
    const bmiData: BmiData = { height, weight, unit };
    return calculateBmi(bmiData, t);
  }, [height, weight, unit, t]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Input Form */}
      <form
        className="rounded-2xl border border-black/[0.06] bg-white p-5 sm:p-6 dark:border-white/[0.08] dark:bg-[#121417] lg:sticky lg:top-24 lg:col-span-5"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="space-y-5">
          <BmiUnitSelector onChange={handleUnitChange} value={unit} />
          <BmiHeightInput onChange={setHeight} unit={unit} value={height} />
          <BmiWeightInput onChange={setWeight} unit={unit} value={weight} />
        </div>
      </form>

      {/* Live Results */}
      <div className="rounded-2xl border border-black/[0.06] bg-white p-5 sm:p-6 dark:border-white/[0.08] dark:bg-[#121417] lg:col-span-7">
        {result ? (
          <BmiResultsDisplay result={result} unit={unit} />
        ) : (
          <p className="py-12 text-center text-sm text-[#5C6670] dark:text-[#8E98A3]">
            Enter a valid height and weight to see your BMI.
          </p>
        )}
      </div>
    </div>
  );
}
