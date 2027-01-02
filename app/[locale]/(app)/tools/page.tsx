import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ChevronRight, Syringe } from "lucide-react";
import { getI18n } from "locales/server";

import {
  ActivityIcon,
  CalculatorIcon,
  GymIcon,
  HeartIcon,
  ScanBarcodeIcon,
} from "@/components/icons/iconoir";

interface CalculatorTool {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  spec: string;
}

const CALCULATORS: CalculatorTool[] = [
  {
    id: "calorie-calculator",
    icon: CalculatorIcon,
    href: "/tools/calorie-calculator",
    spec: "5 formulas",
  },
  {
    id: "heart-rate-calculator",
    icon: ActivityIcon,
    href: "/tools/heart-rate-zones",
    spec: "Zones 1 to 5",
  },
  {
    id: "bmi-calculator",
    icon: HeartIcon,
    href: "/tools/bmi-calculator",
    spec: "WHO scale",
  },
  {
    id: "peptide-calculator",
    icon: Syringe,
    href: "/tools/peptide-calculator",
    spec: "U-100 syringe",
  },
];

const WORKSPACE_SHORTCUTS = [
  {
    id: "macro-tracker",
    icon: ScanBarcodeIcon,
    href: "/nutrition",
    title: "Macro & Barcode Tracker",
    description: "Scan packaged foods, search USDA and Open Food Facts, and log daily calories.",
  },
  {
    id: "strength-charts",
    icon: GymIcon,
    href: "/statistics",
    title: "1RM & Volume Charts",
    description: "Weight progression, estimated one-rep max, and weekly volume from your logged sets.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const t = await getI18n();

  return {
    title: t("tools.meta.title"),
    description: t("tools.meta.description"),
    keywords: t("tools.meta.keywords"),
  };
}

export default async function ToolsPage({ params }: { params: Promise<{ locale: string }> }) {
  const [t, { locale }] = await Promise.all([getI18n(), params]);

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 py-6 sm:py-10">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-3xl">
          {t("tools.title")}
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
          {t("tools.subtitle")}
        </p>
      </header>

      {/* Calculators: precision grouped list with hairline dividers */}
      <section aria-labelledby="calculators-heading">
        <h2 className="mb-3 text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]" id="calculators-heading">
          Calculators
        </h2>
        <div className="overflow-hidden rounded-[24px] border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none">
          <ul className="divide-y divide-black/[0.06] dark:divide-white/[0.07]">
            {CALCULATORS.map((tool) => {
              const Icon = tool.icon;
              const title = t(`tools.${tool.id}.title` as keyof typeof t);
              const description = t(`tools.${tool.id}.description` as keyof typeof t);

              return (
                <li key={tool.id}>
                  <Link
                    className="group flex items-center gap-4 px-5 py-4 transition-colors duration-150 hover:bg-[#F2F4F7]/70 dark:hover:bg-white/[0.03] sm:px-6 sm:py-5 !no-underline"
                    href={`/${locale}${tool.href}`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F2F4F7] text-[#111518] transition-colors duration-150 group-hover:bg-[#1B7A5E]/12 group-hover:text-[#1B7A5E] dark:bg-[#1B1F25] dark:text-[#F5F7F9] dark:group-hover:bg-[#22A07B]/18 dark:group-hover:text-[#22A07B]">
                      <Icon className="h-5 w-5" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold tracking-tight text-[#111518] dark:text-white">{title}</h3>
                        <span className="rounded-full bg-[#F2F4F7] px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-[#5C6670] dark:bg-black/70 dark:text-[#8E98A3]">
                          {tool.spec}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
                        {description}
                      </p>
                    </div>

                    <ChevronRight className="h-4 w-4 shrink-0 text-[#8E98A3] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#1B7A5E] dark:group-hover:text-[#22A07B]" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Workspace shortcuts */}
      <section aria-labelledby="shortcuts-heading">
        <h2 className="mb-3 text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]" id="shortcuts-heading">
          Connected trackers
        </h2>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {WORKSPACE_SHORTCUTS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                className="group flex items-start gap-3.5 rounded-[22px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-colors duration-150 hover:border-[#1B7A5E]/35 dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none dark:hover:border-[#22A07B]/40 !no-underline"
                href={`/${locale}${item.href}`}
                key={item.id}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B7A5E]/10 text-[#1B7A5E] dark:bg-[#22A07B]/15 dark:text-[#22A07B]">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#111518] dark:text-white">{item.title}</h3>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#8E98A3] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#1B7A5E] dark:group-hover:text-[#22A07B]" />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">{item.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
