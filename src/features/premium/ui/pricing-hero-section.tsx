"use client";

import { BarChart3, ScanBarcode, Smartphone, Upload } from "lucide-react";

import { SettableLogo } from "@/components/brand/SettableLogo";

const PILLARS = [
  {
    icon: BarChart3,
    title: "Unlimited Logs & Stats",
    subtitle: "Full history, PRs, 1RM & volume charts free",
  },
  {
    icon: ScanBarcode,
    title: "Free Barcode & Macros",
    subtitle: "Open Food Facts & USDA lookup, zero paywall",
  },
  {
    icon: Upload,
    title: "1-Click CSV Migration",
    subtitle: "Import from Strong, Hevy, or FitNotes anytime",
  },
  {
    icon: Smartphone,
    title: "Web-First PWA",
    subtitle: "Install on iOS or Android straight from your browser",
  },
];

export function PricingHeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#DCE2E6] bg-[#F8F9FA] pb-12 pt-10 dark:border-[#282E34] dark:bg-[#111315] md:pb-16 md:pt-14">
      <div className="container mx-auto px-4 text-center">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1B7A5E]/25 bg-[#1B7A5E]/10 px-4 py-1.5 dark:border-[#22A07B]/30 dark:bg-[#22A07B]/15">
            <SettableLogo className="h-4 w-4" size={16} />
            <span className="text-xs font-semibold uppercase tracking-wide text-[#1B7A5E] dark:text-[#22A07B]">
              Early Access · 100% Free to Start
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#161A1D] dark:text-[#F1F3F5] md:text-5xl">
            Simple pricing. No paywalls on the basics.
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#5C6670] dark:text-[#9AA4AE] md:text-lg">
            Log every set, scan barcodes, track macros, and import your workout history for free. Optional Settable Pro features
            launch later via Polar.sh once we roll out hosted AI logging and adaptive targets.
          </p>

          <div className="grid grid-cols-1 gap-3 pt-2 text-left sm:grid-cols-2 md:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  className="rounded-2xl border border-[#DCE2E6] bg-white p-4 dark:border-[#282E34] dark:bg-[#1A1E22]"
                  key={pillar.title}
                >
                  <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B7A5E]/10 text-[#1B7A5E] dark:bg-[#22A07B]/15 dark:text-[#22A07B]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-semibold text-[#161A1D] dark:text-[#F1F3F5]">{pillar.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C6670] dark:text-[#9AA4AE]">{pillar.subtitle}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
