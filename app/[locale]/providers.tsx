"use client";

import { useState, type PropsWithChildren } from "react";
import dynamic from "next/dynamic";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { I18nProviderClient } from "locales/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { AnalyticsProvider } from "@/shared/lib/analytics/client";
import { DialogRenderer } from "@/features/dialogs-provider/DialogProvider";
import { useAutoLocale } from "@/entities/user/model/use-auto-locale";
import { ToastSonner } from "@/components/ui/ToastSonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ui/theme-provider";

const ReactQueryDevtools =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("@tanstack/react-query-devtools").then((m) => m.ReactQueryDevtools), { ssr: false })
    : () => null;

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        gcTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
        retry: 1,
      },
    },
  });
}

function LocaleDetector() {
  useAutoLocale();
  return null;
}

export const Providers = ({ children, locale }: PropsWithChildren<{ locale: string }>) => {
  const [queryClient] = useState(makeQueryClient);

  return (
    <>
      <AnalyticsProvider />
      <NuqsAdapter>
        <QueryClientProvider client={queryClient}>
          <I18nProviderClient locale={locale}>
            <ThemeProvider attribute="class" defaultTheme="system" disableTransitionOnChange enableSystem>
              <TooltipProvider delayDuration={180} skipDelayDuration={250}>
                <LocaleDetector />
                <Toaster />
                <ToastSonner />
                <DialogRenderer />
                <ReactQueryDevtools initialIsOpen={false} />
                {children}
              </TooltipProvider>
            </ThemeProvider>
          </I18nProviderClient>
        </QueryClientProvider>
      </NuqsAdapter>
    </>
  );
};
