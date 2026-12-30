import type { ReactNode } from "react";

import { SeasonalLayer } from "@/features/seasonal";
import { RouteTransitionShell } from "@/features/layout/route-transition-shell";
import { Header } from "@/features/layout/Header";
import { Footer } from "@/features/layout/Footer";
import { BottomNavigation } from "@/features/layout/BottomNavigation";
import { env } from "@/env";

interface RootLayoutProps {
  params: Promise<{ locale: string }>;
  children: ReactNode;
}

// Borderless Apple HIG full-bleed web shell:
// Edge-to-edge canvas (#F2F4F7 light / #000000 dark) with zero outer card borders,
// sticky translucent top navigation bar, unified responsive content flow, quiet footer,
// and a bottom navigation dock with a subtle bottom fade mask.
export default async function RootLayout({ params, children }: RootLayoutProps) {
  const { locale } = await params;
  return (
    <div className="flex min-h-dvh w-full flex-col bg-settable-canvas text-[#111518] dark:text-[#F3F5F7]">
      <Header />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 sm:px-6 lg:px-8">
          <RouteTransitionShell>{children}</RouteTransitionShell>
        </div>
      </main>
      <Footer locale={locale} />
      {/* Soft edge fade behind the floating desktop dock so scrolling content never clips harshly */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[20] hidden h-20 bg-gradient-to-t from-[#F2F4F7] via-[#F2F4F7]/75 to-transparent dark:from-black dark:via-black/75 md:block"
      />
      <BottomNavigation />
      {env.NEXT_PUBLIC_SEASONAL_THEME === true && <SeasonalLayer />}
    </div>
  );
}
