"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Crown, Download, Lock, RefreshCw, ShieldCheck, Sparkles } from "lucide-react";
import { useI18n, useCurrentLocale } from "locales/client";
import { useMutation } from "@tanstack/react-query";

import { PricingHeroSection } from "./pricing-hero-section";
import { PricingFAQ } from "./pricing-faq";
import { FeatureComparisonTable } from "./feature-comparison-table";
import { ConversionFlowNotification } from "./conversion-flow-notification";

import type { CheckoutResult } from "@/shared/types/premium.types";

import { usePremiumRedirect } from "@/shared/lib/premium/use-premium-redirect";
import { useIsPremium } from "@/shared/lib/premium/use-premium";
import { usePendingCheckout } from "@/shared/lib/premium/use-pending-checkout";
import { usePremiumPlans } from "@/shared/hooks/use-premium-plans";
import { useSession } from "@/features/auth/lib/auth-client";
import { env } from "@/env";
import { Link } from "@/components/ui/link";
import { Button } from "@/components/ui/button";

const FREE_FEATURES = [
  "Unlimited workout logging & full history",
  "Free camera barcode scanner & macro tracking",
  "Open Food Facts & USDA food database search",
  "1-click Strong, Hevy & FitNotes CSV import + export",
  "Weight progression, 1RM & volume charts",
  "800+ exercise library & custom exercises",
  "AI meal parser with your own Gemini key (BYOK)",
];

const PRO_FEATURES = [
  "Everything in Settable Free",
  "Unlimited hosted AI plain-text & meal logging",
  "Weekly adaptive calorie & macro target adjustments",
  "Full library of structured multi-week programs",
  "Auto-progression & muscle-group volume analytics",
  "Priority email support & early feature access",
];

export function PremiumUpgradeCard() {
  const t = useI18n();
  const locale = useCurrentLocale();
  const router = useRouter();
  const isPremium = useIsPremium();
  const { data: session, isPending: isAuthLoading } = useSession();
  const isAuthenticated = !!session?.user;
  const proCheckoutEnabled = env.NEXT_PUBLIC_PRO_CHECKOUT_ENABLED === true;

  const { storePendingCheckout, getPendingCheckout, clearPendingCheckout } = usePendingCheckout();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isYearly, setIsYearly] = useState(true);
  const [earlyAccessNotice, setEarlyAccessNotice] = useState(false);

  const { data: plansData, isLoading: plansLoading } = usePremiumPlans();

  usePremiumRedirect();

  const checkoutMutation = useMutation({
    mutationFn: async (planId: string): Promise<CheckoutResult> => {
      const response = await fetch("/api/premium/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId }),
      });

      if (!response.ok) throw new Error("Failed to create checkout");
      return response.json();
    },
    onSuccess: (result) => {
      if (result.success && result.checkoutUrl) {
        window.location.href = result.checkoutUrl;
      }
    },
    onError: (error) => {
      console.error("Checkout error:", error);
      alert(t("premium.checkout_error"));
    },
  });

  const handleCheckout = (planId: string) => {
    setSelectedPlan(planId);
    checkoutMutation.mutate(planId);
  };

  useEffect(() => {
    if (proCheckoutEnabled && isAuthenticated && !isAuthLoading) {
      const pendingCheckout = getPendingCheckout();
      if (pendingCheckout) {
        clearPendingCheckout();
        handleCheckout(pendingCheckout.planId);
      }
    }
  }, [proCheckoutEnabled, isAuthenticated, isAuthLoading, getPendingCheckout, clearPendingCheckout]);

  const handleUpgrade = (planId: string) => {
    if (!proCheckoutEnabled) {
      setEarlyAccessNotice(true);
      return;
    }

    if (!isAuthenticated) {
      storePendingCheckout(planId);
      const returnUrl = `/${locale}/premium`;
      router.push(`/auth/signin?redirect=${encodeURIComponent(returnUrl)}`);
      return;
    }

    handleCheckout(planId);
  };

  const monthlyPlan = plansData?.plans.find((p) => p.internalId.startsWith("premium-monthly"));
  const yearlyPlan = plansData?.plans.find((p) => p.internalId.startsWith("premium-yearly"));

  const monthlyPrice = monthlyPlan?.currency === "USD" ? monthlyPlan.priceMonthly || 7.99 : 7.99;
  const yearlyPrice = yearlyPlan?.currency === "USD" ? yearlyPlan.priceYearly || 49 : 49;
  const currency = "USD";

  const currentPrice = isYearly ? yearlyPrice : monthlyPrice;
  const currentPeriod = isYearly ? t("premium.pricing.year") : t("premium.pricing.month");
  const currentPlanId = isYearly ? yearlyPlan?.id || "settable-pro-yearly" : monthlyPlan?.id || "settable-pro-monthly";

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  if (isPremium) {
    return (
      <div className="mx-auto my-8 max-w-2xl rounded-3xl border border-[#1B7A5E]/30 bg-white p-8 dark:border-[#22A07B]/30 dark:bg-[#1A1E22]">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1B7A5E] text-white dark:bg-[#22A07B]">
            <Crown className="h-7 w-7" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[#161A1D] dark:text-[#F1F3F5]">Settable Pro Active</h3>
            <p className="text-sm font-medium text-[#1B7A5E] dark:text-[#22A07B]">
              All Pro features are unlocked on your account.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <ConversionFlowNotification />

      <PricingHeroSection />

      {!proCheckoutEnabled && (
        <div className="mx-auto max-w-3xl rounded-2xl border border-black/[0.06] bg-white px-4 py-3 text-center text-sm text-[#111518] shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.07] dark:bg-[#15181C] dark:text-[#F3F5F7] dark:shadow-none">
          <span className="font-semibold text-[#1B7A5E] dark:text-[#22A07B]">v1 Early Access:</span> All current Settable
          workouts, stats, barcode macro tracking, and CSV imports are <strong>100% free</strong> — no card required.
        </div>
      )}

      <section className="py-10 md:py-12" data-section="plans">
        <div className="mx-auto">
          {/* Monthly / Yearly Toggle */}
          <div className="mb-10 flex items-center justify-center">
            <div className="inline-flex items-center rounded-full border border-black/[0.07] bg-[#E8ECEF] p-1 dark:border-white/[0.08] dark:bg-[#15181C]">
              <button
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  !isYearly
                    ? "bg-white text-[#111518] shadow-sm dark:bg-[#1E2329] dark:text-[#F3F5F7]"
                    : "text-[#5C6670] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-[#F3F5F7]"
                }`}
                onClick={() => setIsYearly(false)}
                type="button"
              >
                {t("premium.pricing.monthly")}
              </button>
              <button
                className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  isYearly
                    ? "bg-white text-[#111518] shadow-sm dark:bg-[#1E2329] dark:text-[#F3F5F7]"
                    : "text-[#5C6670] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-[#F3F5F7]"
                }`}
                onClick={() => setIsYearly(true)}
                type="button"
              >
                {t("premium.pricing.yearly")}
                <span className="ml-2 rounded-full bg-[#1B7A5E] px-2 py-0.5 text-[11px] font-bold text-white dark:bg-[#22A07B] dark:text-[#0B1210]">
                  Save 49%
                </span>
              </button>
            </div>
          </div>

          {/* Two Plans Grid */}
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {/* FREE PLAN */}
            <div className="flex flex-col justify-between rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.07] dark:bg-[#15181C] dark:shadow-none md:p-8">
              <div>
                <div className="mb-4 inline-flex items-center rounded-full bg-[#EDF0F2] px-3 py-1 text-xs font-semibold text-[#161A1D] dark:bg-[#111315] dark:text-[#F1F3F5]">
                  Core Forever Free
                </div>

                <h3 className="text-2xl font-bold text-[#161A1D] dark:text-[#F1F3F5]">Settable Free</h3>
                <div className="mt-3 flex items-baseline gap-1 tabular-nums">
                  <span className="font-display text-5xl font-bold text-[#161A1D] dark:text-[#F1F3F5]">$0</span>
                  <span className="text-sm text-[#5C6670] dark:text-[#9AA4AE]">/ forever</span>
                </div>
                <p className="mt-2 text-sm text-[#5C6670] dark:text-[#9AA4AE]">
                  Everything you need to lift, log macros, and keep ownership of your training data.
                </p>

                <ul className="mt-6 space-y-3">
                  {FREE_FEATURES.map((item) => (
                    <li className="flex items-start gap-2.5 text-sm text-[#161A1D] dark:text-[#F1F3F5]" key={item}>
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B7A5E] dark:text-[#22A07B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  className="flex h-12 w-full items-center justify-center rounded-xl border border-[#1B7A5E] bg-transparent text-sm font-semibold text-[#1B7A5E] transition-colors hover:bg-[#1B7A5E]/10 dark:border-[#22A07B] dark:text-[#22A07B] dark:hover:bg-[#22A07B]/15 !no-underline"
                  href="/"
                >
                  Start Using Settable Free
                </Link>
                <p className="mt-2 text-center text-xs text-[#5C6670] dark:text-[#9AA4AE]">
                  No credit card required · Full data export anytime
                </p>
              </div>
            </div>

            {/* PRO PLAN */}
            <div className="relative flex flex-col justify-between rounded-[24px] border-2 border-[#1B7A5E] bg-white p-6 shadow-sm dark:border-[#22A07B] dark:bg-[#15181C] md:p-8">
              <div>
                <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[#1B7A5E] px-3 py-1 text-xs font-semibold text-white dark:bg-[#22A07B] dark:text-[#0B1210]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {proCheckoutEnabled ? "Best Value" : "Launching Soon · Planned Pricing"}
                </div>

                <h3 className="text-2xl font-bold text-[#161A1D] dark:text-[#F1F3F5]">Settable Pro</h3>
                <div className="mt-3 flex items-baseline gap-1 tabular-nums">
                  <span className="font-display text-5xl font-bold text-[#161A1D] dark:text-[#F1F3F5]">
                    {plansLoading && proCheckoutEnabled ? "..." : formatPrice(currentPrice)}
                  </span>
                  <span className="text-sm text-[#5C6670] dark:text-[#9AA4AE]">/{currentPeriod}</span>
                </div>
                {isYearly ? (
                  <p className="mt-1 text-xs font-semibold text-[#1B7A5E] dark:text-[#22A07B] tabular-nums">
                    {formatPrice(yearlyPrice / 12)}/month billed annually · Save 49% vs monthly
                  </p>
                ) : (
                  <p className="mt-1 text-xs text-[#5C6670] dark:text-[#9AA4AE]">
                    Or {formatPrice(yearlyPrice)}/year (save 49%)
                  </p>
                )}
                <p className="mt-2 text-sm text-[#5C6670] dark:text-[#9AA4AE]">
                  Hosted AI meal logging, adaptive macro targets, structured programs, and deeper training analytics.
                </p>

                <ul className="mt-6 space-y-3">
                  {PRO_FEATURES.map((item) => (
                    <li className="flex items-start gap-2.5 text-sm text-[#161A1D] dark:text-[#F1F3F5]" key={item}>
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B7A5E] dark:text-[#22A07B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  className="h-12 w-full rounded-xl bg-[#1B7A5E] text-sm font-semibold text-white hover:bg-[#15634C] dark:bg-[#22A07B] dark:text-[#0B1210] dark:hover:bg-[#1D8C6B]"
                  disabled={checkoutMutation.isPending && selectedPlan === currentPlanId}
                  onClick={() => handleUpgrade(currentPlanId)}
                >
                  {checkoutMutation.isPending && selectedPlan === currentPlanId ? (
                    <span>{t("premium.actions.processing")}</span>
                  ) : proCheckoutEnabled ? (
                    <span className="inline-flex items-center gap-2">
                      Upgrade to Pro · {formatPrice(currentPrice)}/{currentPeriod}
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  ) : (
                    <span>Pro Launches Soon · Free in Early Access</span>
                  )}
                </Button>

                {earlyAccessNotice && !proCheckoutEnabled ? (
                  <div className="mt-3 rounded-xl border border-[#1B7A5E]/30 bg-[#1B7A5E]/10 p-3 text-left text-xs text-[#161A1D] dark:border-[#22A07B]/30 dark:bg-[#22A07B]/15 dark:text-[#F1F3F5]">
                    You don&apos;t need to pay anything yet. Every feature live in Settable v1 — including workouts, progress
                    charts, barcode macro tracking, and CSV import — is free during Early Access. Pro web checkout will be
                    powered by Polar.sh when Pro features ship.
                    <div className="mt-2">
                      <Link className="font-semibold text-[#1B7A5E] underline dark:text-[#22A07B]" href="/nutrition">
                        Open Nutrition Tracker →
                      </Link>
                    </div>
                  </div>
                ) : (
                  <p className="mt-2 text-center text-xs text-[#5C6670] dark:text-[#9AA4AE]">
                    {proCheckoutEnabled
                      ? "Secure web checkout via Polar.sh · Cancel in 1 click"
                      : "Web checkout powered by Polar.sh (USD + automatic local tax)"}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Trust Bar */}
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 rounded-[20px] border border-black/[0.06] bg-white p-5 text-sm text-[#5C6670] shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.07] dark:bg-[#15181C] dark:text-[#8E98A3] dark:shadow-none sm:grid-cols-2 md:grid-cols-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#1B7A5E] dark:text-[#22A07B]" />
              <span>Zero ads on any tier</span>
            </div>
            <div className="flex items-center gap-2">
              <Download className="h-4 w-4 shrink-0 text-[#1B7A5E] dark:text-[#22A07B]" />
              <span>Free CSV import & export</span>
            </div>
            <div className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4 shrink-0 text-[#1B7A5E] dark:text-[#22A07B]" />
              <span>1-click cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 shrink-0 text-[#1B7A5E] dark:text-[#22A07B]" />
              <span>Web checkout via Polar.sh</span>
            </div>
          </div>
        </div>
      </section>

      <FeatureComparisonTable />

      <PricingFAQ />
    </>
  );
}
