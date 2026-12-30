import type { ReactNode } from "react";

import { SeasonalLayer } from "@/features/seasonal";
import { Header } from "@/features/layout/Header";
import { Footer } from "@/features/layout/Footer";
import { BottomNavigation } from "@/features/layout/BottomNavigation";
import { env } from "@/env";

interface RootLayoutProps {
  params: Promise<{ locale: string }>;
  children: ReactNode;
}

// Borderless Apple HIG full-bleed web shell:
// Edge-to-edge canvas (#F2F4F7 light / #0B0D0F dark) with zero outer card borders,
// sticky translucent top navigation bar, responsive centered content flow, and a
// mobile-only frosted-glass bottom tab bar.
export default async function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="min-h-dvh w-full flex flex-col bg-settable-canvas text-[#111518] dark:text-[#F3F5F7]">
      <Header />
      <main className="flex-1 flex flex-col w-full min-w-0">
        <div className="mx-auto w-full max-w-5xl flex-1 flex flex-col px-4 sm:px-6 lg:px-8">{children}</div>
      </main>
      <Footer />
      {/* Clears the fixed BottomNavigation dock on both mobile and desktop */}
      <div aria-hidden className="h-20 shrink-0 md:h-24" />
      <BottomNavigation />
      {env.NEXT_PUBLIC_SEASONAL_THEME === true && <SeasonalLayer />}
    </div>
  );
}
