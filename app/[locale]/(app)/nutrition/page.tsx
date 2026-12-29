import type { Metadata } from "next";

import { NutritionDashboard } from "@/features/nutrition/ui/NutritionDashboard";

export const metadata: Metadata = {
  title: "Nutrition & Macros",
  description: "Free barcode scanning, USDA & Open Food Facts search, and AI meal logging in Settable.",
};

export default function NutritionPage() {
  return <NutritionDashboard />;
}
