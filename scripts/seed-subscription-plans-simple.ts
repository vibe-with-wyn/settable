#!/usr/bin/env ts-node

import { PrismaClient, PaymentProcessor } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * Seed Settable Pro subscription plans (USD primary, planned Polar.sh Merchant of Record).
 * Launch v1 stays 100% free while NEXT_PUBLIC_PRO_CHECKOUT_ENABLED="false".
 */
async function seedSubscriptionPlans() {
  console.log("Seeding Settable Pro subscription plans (USD)...");

  try {
    const monthlyPlan = await prisma.subscriptionPlan.upsert({
      where: { id: "premium-monthly" },
      update: {
        priceMonthly: 7.99,
        priceYearly: 0,
        currency: "USD",
        interval: "month",
        isActive: true,
        availableRegions: ["US", "UK", "EU", "CA", "AU"],
      },
      create: {
        id: "premium-monthly",
        priceMonthly: 7.99,
        priceYearly: 0,
        currency: "USD",
        interval: "month",
        isActive: true,
        availableRegions: ["US", "UK", "EU", "CA", "AU"],
      },
    });

    const yearlyPlan = await prisma.subscriptionPlan.upsert({
      where: { id: "premium-yearly" },
      update: {
        priceMonthly: 0,
        priceYearly: 49.0,
        currency: "USD",
        interval: "year",
        isActive: true,
        availableRegions: ["US", "UK", "EU", "CA", "AU"],
      },
      create: {
        id: "premium-yearly",
        priceMonthly: 0,
        priceYearly: 49.0,
        currency: "USD",
        interval: "year",
        isActive: true,
        availableRegions: ["US", "UK", "EU", "CA", "AU"],
      },
    });

    await prisma.planProviderMapping.upsert({
      where: {
        planId_provider_region: {
          planId: monthlyPlan.id,
          provider: PaymentProcessor.OTHER,
          region: "US",
        },
      },
      update: {},
      create: {
        planId: monthlyPlan.id,
        provider: PaymentProcessor.OTHER,
        externalId: process.env.POLAR_PRODUCT_MONTHLY_ID || "polar_settable_pro_monthly",
        region: "US",
        metadata: {
          merchantOfRecord: "polar.sh",
          description: "Settable Pro monthly ($7.99/mo USD via Polar.sh)",
        },
        isActive: true,
      },
    });

    await prisma.planProviderMapping.upsert({
      where: {
        planId_provider_region: {
          planId: yearlyPlan.id,
          provider: PaymentProcessor.OTHER,
          region: "US",
        },
      },
      update: {},
      create: {
        planId: yearlyPlan.id,
        provider: PaymentProcessor.OTHER,
        externalId: process.env.POLAR_PRODUCT_YEARLY_ID || "polar_settable_pro_yearly",
        region: "US",
        metadata: {
          merchantOfRecord: "polar.sh",
          description: "Settable Pro yearly ($49/yr USD via Polar.sh)",
        },
        isActive: true,
      },
    });

    console.log("Seeded Settable Pro plans: $7.99/month and $49.00/year (USD, Polar.sh placeholder mappings).");
  } catch (error) {
    console.error("Error seeding subscription plans:", error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

seedSubscriptionPlans();
