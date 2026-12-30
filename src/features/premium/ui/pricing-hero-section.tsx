"use client";

export function PricingHeroSection() {
  return (
    <section className="mx-auto w-full max-w-4xl pb-6 pt-6 sm:pt-10">
      <div className="space-y-2 text-left">
        <h1 className="text-3xl font-bold tracking-tight text-[#111518] dark:text-[#F3F5F7] sm:text-4xl">
          Simple pricing. The basics stay free.
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3] sm:text-base">
          Log every set, scan barcodes, track macros, and import workout CSVs for free. Optional Settable Pro features will launch
          later through Polar.sh once hosted AI logging and adaptive targets are ready.
        </p>
      </div>
    </section>
  );
}
