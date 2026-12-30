"use client";

import { Check, Minus } from "lucide-react";

interface FeatureRow {
  name: string;
  free: boolean | string;
  pro: boolean | string;
}

interface FeatureCategory {
  name: string;
  features: FeatureRow[];
}

const CATEGORIES: FeatureCategory[] = [
  {
    name: "Training & Workout Logs",
    features: [
      { name: "Exercise library (800+ exercises)", free: true, pro: true },
      { name: "Unlimited workout history & custom exercises", free: true, pro: true },
      { name: "Weight progression, 1RM & volume charts", free: true, pro: true },
      { name: "1-click Strong, Hevy & FitNotes CSV import", free: true, pro: true },
      { name: "Full data export anytime", free: true, pro: true },
    ],
  },
  {
    name: "Nutrition & Macro Tracking",
    features: [
      { name: "Camera barcode scanner (Open Food Facts)", free: true, pro: true },
      { name: "Whole-food search (USDA FoodData Central)", free: true, pro: true },
      { name: "Daily calorie & macro tracking", free: true, pro: true },
      { name: "AI plain-text meal logging", free: "Bring your own key", pro: "Unlimited hosted" },
      { name: "Weekly adaptive calorie & macro targets", free: false, pro: true },
    ],
  },
  {
    name: "Programs & Coaching Intelligence",
    features: [
      { name: "Structured multi-week training programs", free: "Starter", pro: "Full library" },
      { name: "Auto-progression & muscle balance insights", free: false, pro: true },
      { name: "Ad-free web & installable PWA experience", free: true, pro: true },
      { name: "Priority email support", free: false, pro: true },
    ],
  },
];

function renderValue(value: boolean | string, emphasize = false) {
  if (value === true) {
    return <Check className="mx-auto h-4 w-4 text-[#1B7A5E] dark:text-[#22A07B]" />;
  }
  if (value === false) {
    return <Minus className="mx-auto h-4 w-4 text-[#9AA4AE] dark:text-[#5C6670]" />;
  }
  return (
    <span
      className={`text-xs font-semibold ${
        emphasize ? "text-[#1B7A5E] dark:text-[#22A07B]" : "text-[#161A1D] dark:text-[#F1F3F5]"
      }`}
    >
      {value}
    </span>
  );
}

export function FeatureComparisonTable() {
  return (
    <section className="py-12">
      <div className="mx-auto">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-[#111518] dark:text-[#F3F5F7] md:text-3xl">Free vs. Pro Breakdown</h2>
          <p className="mt-2 text-sm text-[#5C6670] dark:text-[#8E98A3] md:text-base">
            Core logging, barcode scanning, progress charts, and CSV migration stay free forever.
          </p>
        </div>

        <div className="mx-auto max-w-4xl overflow-hidden rounded-[24px] border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.07] dark:bg-[#15181C] dark:shadow-none">
          <div className="grid grid-cols-3 border-b border-black/[0.06] bg-[#F2F4F7]/70 px-4 py-4 dark:border-white/[0.07] dark:bg-[#1E2329]/60 sm:px-6">
            <div className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">Feature</div>
            <div className="text-center">
              <div className="text-sm font-bold text-[#111518] dark:text-[#F3F5F7]">Free</div>
              <div className="text-xs text-[#5C6670] dark:text-[#8E98A3] tabular-nums">$0 forever</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-bold text-[#1B7A5E] dark:text-[#22A07B]">Pro</div>
              <div className="text-xs text-[#5C6670] dark:text-[#8E98A3] tabular-nums">$7.99/mo · $49/yr</div>
            </div>
          </div>

          <div className="divide-y divide-black/[0.06] dark:divide-white/[0.07]">
            {CATEGORIES.map((category) => (
              <div className="px-4 py-5 sm:px-6" key={category.name}>
                <h3 className="mb-3 text-sm font-bold text-[#111518] dark:text-[#F3F5F7]">{category.name}</h3>
                <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
                  {category.features.map((feature) => (
                    <div className="grid grid-cols-3 items-center gap-3 py-2.5" key={feature.name}>
                      <div className="text-xs text-[#111518] dark:text-[#F3F5F7] sm:text-sm">{feature.name}</div>
                      <div className="text-center">{renderValue(feature.free)}</div>
                      <div className="text-center">{renderValue(feature.pro, true)}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
