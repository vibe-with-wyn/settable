import { Metadata } from "next";

import { PremiumUpgradeCard } from "@/features/premium/ui/premium-upgrade-card";

export const metadata: Metadata = {
  title: "Pricing — Settable",
  description:
    "Unlimited workout logging, free barcode macro tracking, and Strong/Hevy/FitNotes CSV import are free forever. Settable Pro ($7.99/mo or $49/yr) launches soon.",
  keywords: ["pricing", "settable", "fitness tracker", "free barcode scanner", "macro tracker", "workout log"],
  openGraph: {
    title: "Settable Free & Pro Pricing",
    description: "Core workout logs, progress charts, barcode scanning, and CSV import/export stay free forever.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Settable Pricing",
    description: "Train and track macros without paywalls. Settable Pro ($7.99/mo or $49/yr) launches soon.",
  },
};

export default function PremiumPage() {
  return (
    <div className="bg-[#F8F9FA] dark:bg-[#111315]">
      <div className="relative" data-section="pricing">
        <PremiumUpgradeCard />
      </div>
    </div>
  );
}
