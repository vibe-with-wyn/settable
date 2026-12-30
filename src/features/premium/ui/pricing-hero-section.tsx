"use client";

import { BarChart3, ScanBarcode, Smartphone, Upload } from "lucide-react";

import { SettableLogo } from "@/components/brand/SettableLogo";

const PILLARS = [
  {
    icon: BarChart3,
    title: "Unlimited logs & charts",
    subtitle: "Full history, PRs, estimated 1RM, and weekly volume",
  },
  {
    icon: ScanBarcode,
    title: "Free barcode & macros",
    subtitle: "Open Food Facts and USDA food search with no paywall",
  },
  {
    icon: Upload,
    title: "One-click CSV import",
    subtitle: "Bring your history from Strong, Hevy, or FitNotes",
  },
  {
    icon: Smartphone,
    title: "Web app (PWA)",
    subtitle: "Add to your home screen on iOS or Android from the browser",
  },
];

export function PricingHeroSection() {
  return (
    <section className="relative pb-10 pt-8 md:pb-14 md:pt-12">
      <div className="mx-auto text-center">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1B7A5E]/20 bg-[#1B7A5E]/10 px-4 py-1.5 dark:border-[#22A07B]/25 dark:bg-[#22A07B]/15">
            <SettableLogo className="h-4 w-4" size={16} />
            <span className="text-xs font-semibold text-[#1B7A5E] dark:text-[#22A07B]">
              Early Access · Free right now
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#111518] dark:text-[#F3F5F7] md:text-5xl">
            Simple pricing. The basics stay free.
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#5C6670] dark:text-[#8E98A3] md:text-lg">
            Log every set, scan barcodes, track macros, and import your old workout CSVs for free. Optional Settable Pro features
            launch later through Polar.sh once hosted AI logging and adaptive targets are ready.
          </p>

          <div className="grid grid-cols-1 gap-3 pt-2 text-left sm:grid-cols-2 md:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  className="rounded-[20px] border border-black/[0.06] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.07] dark:bg-[#15181C] dark:shadow-none"
                  key={pillar.title}
                >
                  <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B7A5E]/10 text-[#1B7A5E] dark:bg-[#22A07B]/15 dark:text-[#22A07B]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-semibold text-[#111518] dark:text-[#F3F5F7]">{pillar.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">{pillar.subtitle}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
