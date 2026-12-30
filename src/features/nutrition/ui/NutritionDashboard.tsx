"use client";

import { useEffect, useMemo, useState } from "react";
import { Barcode, ChevronLeft, ChevronRight, Plus, Search, Sparkles, Trash2 } from "lucide-react";

import type { NormalizedFood } from "../lib/food-lookup";
import { BarcodeScannerModal } from "./BarcodeScannerModal";
import { Skeleton } from "@/components/ui/skeleton";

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

function shiftDateKey(isoDate: string, deltaDays: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, (d || 1) + deltaDays));
  return dt.toISOString().slice(0, 10);
}

function formatFriendlyDate(isoDate: string): string {
  const today = todayKey();
  if (isoDate === today) return "Today";
  if (isoDate === shiftDateKey(today, -1)) return "Yesterday";
  if (isoDate === shiftDateKey(today, 1)) return "Tomorrow";
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, (m || 1) - 1, d || 1)),
  );
}

export function NutritionDashboard() {
  const [date, setDate] = useState(todayKey);
  const [mealType, setMealType] = useState<MealTypeKey>("LUNCH");
  const [targets, setTargets] = useState<MacroTargets>(DEFAULT_TARGETS);
  const [items, setItems] = useState<LoggedFoodItem[]>([]);
  const [isLoadingLogs, setIsLoadingLogs] = useState(true);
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
      setIsLoadingLogs(true);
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
            setIsLoadingLogs(false);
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
      } finally {
        if (active) setIsLoadingLogs(false);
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
    <div className="mx-auto w-full max-w-3xl space-y-5 py-6 sm:py-8">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111518] dark:text-[#F3F5F7] sm:text-3xl">Nutrition</h1>
          <p className="mt-0.5 text-xs text-[#5C6670] dark:text-[#8E98A3]">
            {isCloudSynced ? "Synced to your account" : "Saved on this device · Sign in anytime to sync"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Custom Apple HIG Date Stepper (zero native <input type="date">) */}
          <div className="inline-flex min-h-[42px] items-center gap-1 rounded-full border border-black/[0.08] bg-white p-1 dark:border-white/[0.09] dark:bg-[#121417]">
            <button
              aria-label="Previous day"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#5C6670] transition-colors hover:bg-black/[0.05] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:bg-white/[0.08] dark:hover:text-white"
              onClick={() => setDate((prev) => shiftDateKey(prev, -1))}
              type="button"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              aria-label="Jump to today"
              className="min-w-[84px] rounded-full px-2.5 py-1 text-center text-xs font-semibold tabular-nums text-[#111518] transition-colors hover:bg-black/[0.04] dark:text-white dark:hover:bg-white/[0.06]"
              onClick={() => setDate(todayKey())}
              type="button"
            >
              {formatFriendlyDate(date)}
            </button>
            <button
              aria-label="Next day"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#5C6670] transition-colors hover:bg-black/[0.05] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:bg-white/[0.08] dark:hover:text-white"
              onClick={() => setDate((prev) => shiftDateKey(prev, 1))}
              type="button"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <button
            className="flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#1B7A5E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#15634C] active:scale-[0.98] dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B]"
            onClick={() => setScannerOpen(true)}
            type="button"
          >
            <Barcode className="h-4 w-4" />
            Scan
          </button>
        </div>
      </div>

      {/* Daily Macro Summary Card (SmartGym OLED / Apple Health) */}
      <section className="rounded-[24px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
        <div className="mb-4 flex items-baseline justify-between gap-2">
          <div>
            <span className="font-display text-4xl font-bold tabular-nums text-[#111518] dark:text-white">
              {Math.round(totals.calories)}
            </span>
            <span className="ml-1.5 text-sm tabular-nums text-[#5C6670] dark:text-[#8E98A3]">
              / {targets.caloriesTarget} kcal
            </span>
          </div>
          <span className="rounded-full bg-[#1B7A5E]/12 px-3 py-1 text-xs font-semibold tabular-nums text-[#1B7A5E] dark:bg-[#22A07B]/18 dark:text-[#22A07B]">
            {Math.max(0, Math.round(targets.caloriesTarget - totals.calories))} left
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          {[
            { label: "Protein", val: totals.protein, max: targets.proteinTarget, bar: "bg-[#1B7A5E] dark:bg-[#22A07B]" },
            { label: "Carbs", val: totals.carbs, max: targets.carbsTarget, bar: "bg-[#3B82F6] dark:bg-[#60A5FA]" },
            { label: "Fat", val: totals.fat, max: targets.fatTarget, bar: "bg-[#D98A2B] dark:bg-[#F0A94E]" },
          ].map((m) => (
            <div className="rounded-2xl bg-[#F2F4F7] p-3 dark:bg-[#0B0D0F]" key={m.label}>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="text-[11px] font-medium text-[#5C6670] dark:text-[#8E98A3]">{m.label}</span>
                <span className="text-xs font-semibold tabular-nums text-[#111518] dark:text-[#F3F5F7]">
                  {Math.round(m.val)}/{m.max}g
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.08]">
                <div
                  className={`h-full w-full origin-left rounded-full transition-transform duration-300 ease-out ${m.bar}`}
                  style={{ transform: `scaleX(${pct(m.val, m.max) / 100})` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Meal Selector + Quick AI & Search Controls */}
      <section className="space-y-4 rounded-[22px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.07] dark:bg-[#15181C] dark:shadow-none">
        <div className="flex gap-1 rounded-xl bg-[#F2F4F7] p-1 dark:bg-[#0B0D0F]">
          {MEAL_TABS.map((tab) => (
            <button
              className={`min-h-[36px] flex-1 rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                mealType === tab.key
                  ? "bg-white text-[#1B7A5E] shadow-sm dark:bg-[#1E2329] dark:text-[#22A07B]"
                  : "text-[#5C6670] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-[#F3F5F7]"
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
              className="min-h-[44px] flex-1 rounded-xl border border-black/[0.08] bg-[#F2F4F7] px-3.5 py-2.5 text-sm text-[#111518] placeholder:text-[#8E98A3] focus:border-[#1B7A5E] focus:outline-none dark:border-white/[0.08] dark:bg-[#0B0D0F] dark:text-[#F3F5F7] dark:focus:border-[#22A07B]"
              onChange={(e) => setAiInput(e.target.value)}
              placeholder='Quick AI log: "2 scrambled eggs, 1 toast, black coffee"'
              type="text"
              value={aiInput}
            />
            <button
              className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-[#1B7A5E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15634C] disabled:bg-[#1B7A5E]/35 disabled:text-white/80 dark:bg-[#22A07B] dark:text-[#06140f] dark:hover:bg-[#1D8C6B] dark:disabled:bg-[#22A07B]/25 dark:disabled:text-[#F3F5F7]/65"
              disabled={aiLoading || !aiInput.trim()}
              type="submit"
            >
              <Sparkles className="h-4 w-4" />
              {aiLoading ? "Parsing..." : "Log"}
            </button>
          </div>
          {showByok && (
            <input
              className="min-h-[40px] w-full rounded-xl border border-black/[0.08] bg-[#F2F4F7] px-3.5 py-2 text-xs text-[#111518] dark:border-white/[0.08] dark:bg-[#0B0D0F] dark:text-[#F3F5F7]"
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
            className="min-h-[44px] flex-1 rounded-xl border border-black/[0.08] bg-[#F2F4F7] px-3.5 py-2.5 text-sm text-[#111518] placeholder:text-[#8E98A3] focus:border-[#1B7A5E] focus:outline-none dark:border-white/[0.08] dark:bg-[#0B0D0F] dark:text-[#F3F5F7] dark:focus:border-[#22A07B]"
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search free USDA & Open Food Facts database..."
            type="text"
            value={searchQuery}
          />
          <button
            className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-black/[0.08] bg-[#F2F4F7] px-4 py-2.5 text-sm font-semibold text-[#111518] transition-colors hover:border-[#1B7A5E]/50 dark:border-white/[0.08] dark:bg-[#1E2329] dark:text-[#F3F5F7] dark:hover:border-[#22A07B]/50"
            disabled={searching}
            type="submit"
          >
            <Search className="h-4 w-4" />
            {searching ? "..." : "Search"}
          </button>
        </form>

        {feedback && <p className="text-xs text-[#5C6670] dark:text-[#94A0AB]">{feedback}</p>}

        {searching && (
          <div
            aria-busy="true"
            className="divide-y divide-black/[0.06] overflow-hidden rounded-xl border border-black/[0.06] dark:divide-white/[0.07] dark:border-white/[0.08]"
          >
            {[0, 1, 2].map((i) => (
              <div className="flex items-center justify-between gap-3 px-3.5 py-3" key={i}>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <Skeleton className="h-4 w-44 max-w-full" rounded="rounded-md" />
                  <Skeleton className="h-3 w-36" rounded="rounded-md" />
                </div>
                <Skeleton className="h-7 w-14 shrink-0" rounded="rounded-lg" />
              </div>
            ))}
          </div>
        )}

        {!searching && searchResults.length > 0 && (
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
      <section className="rounded-[22px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.07] dark:bg-[#15181C] dark:shadow-none">
        <h2 className="mb-3 text-sm font-semibold text-[#5C6670] dark:text-[#8E98A3]">Logged Meals ({items.length})</h2>
        {isLoadingLogs ? (
          <div aria-busy="true" className="divide-y divide-black/[0.06] dark:divide-white/[0.07]">
            {[0, 1, 2].map((i) => (
              <div className="flex items-center justify-between gap-3 py-3" key={i}>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-4 w-14" rounded="rounded" />
                    <Skeleton className="h-4 w-40 max-w-full" rounded="rounded-md" />
                  </div>
                  <Skeleton className="h-3 w-36" rounded="rounded-md" />
                </div>
                <Skeleton className="h-8 w-8 shrink-0" rounded="rounded-lg" />
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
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
