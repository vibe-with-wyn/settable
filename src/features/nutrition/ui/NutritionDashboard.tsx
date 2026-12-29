"use client";

import { useEffect, useMemo, useState } from "react";
import { Barcode, Plus, Search, Sparkles, Trash2 } from "lucide-react";

import type { NormalizedFood } from "../lib/food-lookup";
import { BarcodeScannerModal } from "./BarcodeScannerModal";

type MealTypeKey = "BREAKFAST" | "LUNCH" | "DINNER" | "SNACK";

interface LoggedFoodItem extends NormalizedFood {
  mealType: MealTypeKey;
}

interface MacroTargets {
  caloriesTarget: number;
  proteinTarget: number;
  carbsTarget: number;
  fatTarget: number;
}

const DEFAULT_TARGETS: MacroTargets = {
  caloriesTarget: 2200,
  proteinTarget: 150,
  carbsTarget: 220,
  fatTarget: 70,
};

const MEAL_TABS: Array<{ key: MealTypeKey; label: string }> = [
  { key: "BREAKFAST", label: "Breakfast" },
  { key: "LUNCH", label: "Lunch" },
  { key: "DINNER", label: "Dinner" },
  { key: "SNACK", label: "Snack" },
];

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function NutritionDashboard() {
  const [date, setDate] = useState(todayKey);
  const [mealType, setMealType] = useState<MealTypeKey>("LUNCH");
  const [targets, setTargets] = useState<MacroTargets>(DEFAULT_TARGETS);
  const [items, setItems] = useState<LoggedFoodItem[]>([]);
  const [isCloudSynced, setIsCloudSynced] = useState(false);

  // Search + AI + Barcode state
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<NormalizedFood[]>([]);
  const [searching, setSearching] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [byokKey, setByokKey] = useState("");
  const [showByok, setShowByok] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [feedback, setFeedback] = useState<string>("");
  const [scannerOpen, setScannerOpen] = useState(false);

  const storageKey = `settable:nutrition:${date}`;

  // Load logs (cloud if signed in, localStorage fallback for guests)
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch(`/api/nutrition/logs?date=${encodeURIComponent(date)}`);
        if (res.ok) {
          const data = (await res.json()) as {
            authenticated: boolean;
            target: MacroTargets | null;
            logs: Array<{ mealType: MealTypeKey; items: Array<NormalizedFood> }>;
          };
          if (!active) return;
          if (data.authenticated) {
            setIsCloudSynced(true);
            if (data.target) setTargets(data.target);
            const flat: LoggedFoodItem[] = data.logs.flatMap((log) =>
              log.items.map((item) => ({ ...item, mealType: log.mealType })),
            );
            setItems(flat);
            return;
          }
        }
      } catch {
        // Offline / local fallback
      }

      if (!active) return;
      setIsCloudSynced(false);
      try {
        const raw = localStorage.getItem(storageKey);
        setItems(raw ? (JSON.parse(raw) as LoggedFoodItem[]) : []);
      } catch {
        setItems([]);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [date, storageKey]);

  const persistLocal = (next: LoggedFoodItem[]) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  };

  const totals = useMemo(() => {
    return items.reduce(
      (acc, item) => ({
        calories: acc.calories + item.calories,
        protein: acc.protein + item.protein,
        carbs: acc.carbs + item.carbs,
        fat: acc.fat + item.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 },
    );
  }, [items]);

  const addItem = async (food: NormalizedFood, targetMeal: MealTypeKey = mealType) => {
    const localEntry: LoggedFoodItem = {
      ...food,
      id: `${food.id}-${Date.now()}`,
      mealType: targetMeal,
    };

    if (isCloudSynced) {
      try {
        const res = await fetch("/api/nutrition/logs", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            date,
            mealType: targetMeal,
            name: food.name,
            brand: food.brand,
            barcode: food.barcode,
            source: food.source,
            servingQty: food.servingQty,
            servingUnit: food.servingUnit,
            calories: food.calories,
            protein: food.protein,
            carbs: food.carbs,
            fat: food.fat,
          }),
        });
        if (res.ok) {
          const created = (await res.json()) as { item?: NormalizedFood };
          if (created.item) {
            setItems((prev) => [...prev, { ...created.item!, mealType: targetMeal }]);
            return;
          }
        }
      } catch {
        // Fallback to local
      }
    }

    setItems((prev) => {
      const next = [...prev, localEntry];
      persistLocal(next);
      return next;
    });
  };

  const removeItem = async (id: string) => {
    if (isCloudSynced) {
      await fetch(`/api/nutrition/logs?itemId=${encodeURIComponent(id)}`, { method: "DELETE" }).catch(() => null);
    }
    setItems((prev) => {
      const next = prev.filter((i) => i.id !== id);
      if (!isCloudSynced) persistLocal(next);
      return next;
    });
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearching(true);
    setFeedback("");
    try {
      const res = await fetch(`/api/nutrition/search?q=${encodeURIComponent(searchQuery.trim())}`);
      const data = (await res.json()) as { ok: boolean; items?: NormalizedFood[] };
      setSearchResults(data.items ?? []);
      if (!data.items?.length) {
        setFeedback("No matching foods found. Try a simpler search term.");
      }
    } catch {
      setFeedback("Food search failed. Check your connection.");
    } finally {
      setSearching(false);
    }
  };

  const handleAiParse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;
    setAiLoading(true);
    setFeedback("");
    try {
      const res = await fetch("/api/nutrition/parse-meal", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: aiInput.trim(), apiKey: byokKey.trim() || undefined }),
      });
      const data = (await res.json()) as { ok: boolean; code?: string; error?: string; items?: NormalizedFood[] };
      if (data.ok && data.items?.length) {
        for (const item of data.items) {
          await addItem(item, mealType);
        }
        setAiInput("");
        setFeedback(`Logged ${data.items.length} item(s) to ${mealType.toLowerCase()}.`);
      } else {
        if (data.code === "MISSING_API_KEY") setShowByok(true);
        setFeedback(data.error || "Could not parse meal.");
      }
    } catch {
      setFeedback("AI meal parser failed. Try food search or barcode scan.");
    } finally {
      setAiLoading(false);
    }
  };

  const pct = (val: number, max: number) => Math.min(100, Math.round((val / Math.max(1, max)) * 100));

  return (
    <div className="mx-auto w-full max-w-3xl space-y-5 px-3 pb-24 pt-4">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#161A1D] dark:text-[#F1F3F5]">Nutrition</h1>
          <p className="text-xs text-[#5C6670] dark:text-[#94A0AB]">
            {isCloudSynced ? "Synced to Settable D1" : "Saved locally on this device · Sign in anytime to sync"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <input
            aria-label="Log date"
            className="rounded-xl border border-[#DCE2E6] dark:border-[#282E34] bg-[#FFFFFF] dark:bg-[#1A1E22] px-3 py-1.5 text-sm font-medium text-[#161A1D] dark:text-[#F1F3F5] tabular-nums"
            onChange={(e) => setDate(e.target.value)}
            type="date"
            value={date}
          />
          <button
            className="flex items-center gap-1.5 rounded-xl bg-[#1B7A5E] dark:bg-[#22A07B] px-3.5 py-2 text-sm font-semibold text-white dark:text-[#0B1411] hover:bg-[#15634C] transition-colors"
            onClick={() => setScannerOpen(true)}
            type="button"
          >
            <Barcode className="h-4 w-4" />
            Scan
          </button>
        </div>
      </div>

      {/* Daily Macro Summary Card (60/30/10) */}
      <section className="rounded-2xl border border-[#DCE2E6] dark:border-[#282E34] bg-[#FFFFFF] dark:bg-[#1A1E22] p-5">
        <div className="flex items-baseline justify-between mb-4">
          <div>
            <span className="text-3xl font-bold tabular-nums text-[#161A1D] dark:text-[#F1F3F5]">
              {Math.round(totals.calories)}
            </span>
            <span className="ml-1.5 text-sm text-[#5C6670] dark:text-[#94A0AB] tabular-nums">
              / {targets.caloriesTarget} kcal
            </span>
          </div>
          <span className="rounded-full bg-[#E6F4EF] dark:bg-[#132B24] px-3 py-1 text-xs font-semibold text-[#1B7A5E] dark:text-[#22A07B] tabular-nums">
            {Math.max(0, Math.round(targets.caloriesTarget - totals.calories))} left
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Protein", val: totals.protein, max: targets.proteinTarget, bar: "bg-[#1B7A5E] dark:bg-[#22A07B]" },
            { label: "Carbs", val: totals.carbs, max: targets.carbsTarget, bar: "bg-[#2F6FED] dark:bg-[#5B92FF]" },
            { label: "Fat", val: totals.fat, max: targets.fatTarget, bar: "bg-[#D98A2B] dark:bg-[#F0A94E]" },
          ].map((m) => (
            <div className="rounded-xl bg-[#EDF0F2] dark:bg-[#111315] p-3" key={m.label}>
              <div className="flex justify-between text-xs text-[#5C6670] dark:text-[#94A0AB]">
                <span>{m.label}</span>
                <span className="font-semibold text-[#161A1D] dark:text-[#F1F3F5] tabular-nums">
                  {Math.round(m.val)}/{m.max}g
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DCE2E6] dark:bg-[#282E34]">
                <div className={`h-full rounded-full ${m.bar}`} style={{ width: `${pct(m.val, m.max)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Meal Selector + Quick AI & Search Controls */}
      <section className="rounded-2xl border border-[#DCE2E6] dark:border-[#282E34] bg-[#FFFFFF] dark:bg-[#1A1E22] p-5 space-y-4">
        <div className="flex gap-1.5 rounded-xl bg-[#EDF0F2] dark:bg-[#111315] p-1">
          {MEAL_TABS.map((tab) => (
            <button
              className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                mealType === tab.key
                  ? "bg-[#FFFFFF] dark:bg-[#1A1E22] text-[#1B7A5E] dark:text-[#22A07B] shadow-sm"
                  : "text-[#5C6670] dark:text-[#94A0AB]"
              }`}
              key={tab.key}
              onClick={() => setMealType(tab.key)}
              type="button"
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Plain-text AI Quick Log */}
        <form className="space-y-2" onSubmit={handleAiParse}>
          <div className="flex gap-2">
            <input
              className="flex-1 rounded-xl border border-[#DCE2E6] dark:border-[#282E34] bg-[#F8F9FA] dark:bg-[#111315] px-3.5 py-2.5 text-sm text-[#161A1D] dark:text-[#F1F3F5] focus:border-[#1B7A5E] focus:outline-none"
              onChange={(e) => setAiInput(e.target.value)}
              placeholder='Quick AI log: "2 scrambled eggs, 1 toast, black coffee"'
              type="text"
              value={aiInput}
            />
            <button
              className="flex items-center gap-1.5 rounded-xl bg-[#1B7A5E] dark:bg-[#22A07B] px-4 py-2.5 text-sm font-semibold text-white dark:text-[#0B1411] hover:bg-[#15634C] disabled:opacity-50"
              disabled={aiLoading || !aiInput.trim()}
              type="submit"
            >
              <Sparkles className="h-4 w-4" />
              {aiLoading ? "Parsing..." : "Log"}
            </button>
          </div>
          {showByok && (
            <input
              className="w-full rounded-xl border border-[#DCE2E6] dark:border-[#282E34] bg-[#F8F9FA] dark:bg-[#111315] px-3.5 py-2 text-xs text-[#161A1D] dark:text-[#F1F3F5]"
              onChange={(e) => setByokKey(e.target.value)}
              placeholder="Optional: paste your free Gemini API key (never stored on server)"
              type="password"
              value={byokKey}
            />
          )}
        </form>

        {/* Free USDA + Open Food Facts Search */}
        <form className="flex gap-2" onSubmit={handleSearch}>
          <input
            className="flex-1 rounded-xl border border-[#DCE2E6] dark:border-[#282E34] bg-[#F8F9FA] dark:bg-[#111315] px-3.5 py-2.5 text-sm text-[#161A1D] dark:text-[#F1F3F5] focus:border-[#1B7A5E] focus:outline-none"
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search free USDA & Open Food Facts database..."
            type="text"
            value={searchQuery}
          />
          <button
            className="flex items-center gap-1.5 rounded-xl border border-[#DCE2E6] dark:border-[#282E34] bg-[#EDF0F2] dark:bg-[#111315] px-4 py-2.5 text-sm font-semibold text-[#161A1D] dark:text-[#F1F3F5] hover:border-[#1B7A5E]"
            disabled={searching}
            type="submit"
          >
            <Search className="h-4 w-4" />
            {searching ? "..." : "Search"}
          </button>
        </form>

        {feedback && <p className="text-xs text-[#5C6670] dark:text-[#94A0AB]">{feedback}</p>}

        {searchResults.length > 0 && (
          <ul className="divide-y divide-[#EDF0F2] dark:divide-[#282E34] rounded-xl border border-[#DCE2E6] dark:border-[#282E34]">
            {searchResults.slice(0, 6).map((food) => (
              <li className="flex items-center justify-between gap-3 px-3.5 py-2.5" key={food.id}>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#161A1D] dark:text-[#F1F3F5]">{food.name}</p>
                  <p className="text-xs text-[#5C6670] dark:text-[#94A0AB] tabular-nums">
                    {food.calories} kcal · P {food.protein}g · C {food.carbs}g · F {food.fat}g ({food.servingQty} {food.servingUnit})
                  </p>
                </div>
                <button
                  className="flex shrink-0 items-center gap-1 rounded-lg bg-[#E6F4EF] dark:bg-[#132B24] px-2.5 py-1.5 text-xs font-semibold text-[#1B7A5E] dark:text-[#22A07B]"
                  onClick={() => {
                    void addItem(food, mealType);
                    setSearchResults([]);
                    setSearchQuery("");
                  }}
                  type="button"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Logged Items for Selected Day */}
      <section className="rounded-2xl border border-[#DCE2E6] dark:border-[#282E34] bg-[#FFFFFF] dark:bg-[#1A1E22] p-5">
        <h2 className="mb-3 text-sm font-semibold text-[#5C6670] dark:text-[#94A0AB]">Logged Meals ({items.length})</h2>
        {items.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#5C6670] dark:text-[#94A0AB]">
            No meals logged for {date} yet. Scan a barcode, search a food, or type what you ate above.
          </p>
        ) : (
          <ul className="divide-y divide-[#EDF0F2] dark:divide-[#282E34]">
            {items.map((item) => (
              <li className="flex items-center justify-between gap-3 py-2.5" key={item.id}>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#EDF0F2] dark:bg-[#111315] px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[#5C6670] dark:text-[#94A0AB]">
                      {item.mealType}
                    </span>
                    <p className="truncate text-sm font-medium text-[#161A1D] dark:text-[#F1F3F5]">{item.name}</p>
                  </div>
                  <p className="mt-0.5 text-xs text-[#5C6670] dark:text-[#94A0AB] tabular-nums">
                    {item.calories} kcal · P {item.protein}g · C {item.carbs}g · F {item.fat}g
                  </p>
                </div>
                <button
                  aria-label={`Remove ${item.name}`}
                  className="rounded-lg p-1.5 text-[#5C6670] hover:bg-[#EDF0F2] dark:hover:bg-[#282E34] hover:text-red-500"
                  onClick={() => void removeItem(item.id)}
                  type="button"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <BarcodeScannerModal
        onClose={() => setScannerOpen(false)}
        onFoodFound={(food) => {
          void addItem(food, mealType);
          setFeedback(`Added "${food.name}" via barcode.`);
        }}
        open={scannerOpen}
      />
    </div>
  );
}
