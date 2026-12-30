"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "Is Settable really free right now?",
    answer:
      "Yes. During v1 Early Access, every feature in Settable — workouts, progress charts, camera barcode scanning, macro tracking, and CSV import — is 100% free with no credit card required.",
  },
  {
    question: "Will barcode scanning or workout history ever be locked behind a paywall?",
    answer:
      "No. Unlimited workout logging, full history, basic progress charts, barcode scanning, Open Food Facts / USDA search, and Strong/Hevy/FitNotes CSV import and export stay free permanently.",
  },
  {
    question: "What will Settable Pro include when it launches?",
    answer:
      "Settable Pro is planned at $7.99/month or $49/year (USD) and focuses on ongoing AI and coaching tools: unlimited hosted AI meal logging, weekly adaptive calorie and macro targets, full structured training programs, and deeper muscle-volume analytics.",
  },
  {
    question: "How will Pro billing work on the web?",
    answer:
      "When Pro opens, checkout and subscription management will run securely through Polar.sh (Merchant of Record), supporting major cards with automatic US sales tax and EU/UK VAT handling and one-click cancellation.",
  },
  {
    question: "Can I import my workouts from Strong, Hevy, or FitNotes?",
    answer:
      "Yes, it is already built in. Open the menu in the top-right corner, click Import CSV, and drop your Strong, Hevy, or FitNotes export file to bring your history straight into Settable.",
  },
  {
    question: "Do I need an App Store download to use Settable at the gym?",
    answer:
      "No. Settable is built as a web-first Progressive Web App (PWA). Open it in Safari on iPhone or Chrome on Android and choose Add to Home Screen for a full-screen app experience.",
  },
];

export function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-12">
      <div className="mx-auto">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-[#111518] dark:text-[#F3F5F7] md:text-3xl">Questions & Answers</h2>
          <p className="mt-2 text-sm text-[#5C6670] dark:text-[#8E98A3] md:text-base">
            Straight answers on pricing, free features, and how Settable works.
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-3">
          {FAQ_ITEMS.map((item, index) => (
            <div
              className="overflow-hidden rounded-[20px] border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.07] dark:bg-[#15181C] dark:shadow-none"
              key={item.question}
            >
              <button
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                type="button"
              >
                <span className="text-sm font-semibold text-[#111518] dark:text-[#F3F5F7] sm:text-base">{item.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-[#1B7A5E] dark:text-[#22A07B]" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-[#5C6670] dark:text-[#8E98A3]" />
                )}
              </button>

              {openIndex === index && (
                <div className="border-t border-black/[0.06] px-5 pb-4 pt-3 text-sm leading-relaxed text-[#5C6670] dark:border-white/[0.07] dark:text-[#8E98A3]">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
