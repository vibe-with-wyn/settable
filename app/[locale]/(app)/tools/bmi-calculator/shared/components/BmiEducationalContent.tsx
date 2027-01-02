"use client";

import { AlertTriangleIcon } from "lucide-react";
import { useI18n } from "locales/client";

import { FormulaCard, createFraction, createSuperscript } from "./MathEquation";

import { env } from "@/env";
import { InArticle } from "@/components/ads";

export function BmiEducationalContent() {
  const t = useI18n();

  return (
    <div className="space-y-10">
      {/* BMI Introduction */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-2xl">
          {t("bmi-calculator.educational.introduction_title")}
        </h2>
        <div className="space-y-3 text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3] sm:text-base">
          <p>{t("bmi-calculator.educational.introduction_text")}</p>
          <p>{t("bmi-calculator.educational.introduction_usage")}</p>
        </div>
      </section>

      {/* BMI Tables */}
      <section className="space-y-8">
        <div className="space-y-4">
          {env.NEXT_PUBLIC_IN_ARTICLE_BMI_1_AD_SLOT && <InArticle adSlot={env.NEXT_PUBLIC_IN_ARTICLE_BMI_1_AD_SLOT} />}
          <h2 className="font-display text-xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-2xl">
            {t("bmi-calculator.educational.adult_table_title")}
          </h2>
          <p className="text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
            {t("bmi-calculator.educational.adult_table_description")}
          </p>

          {/* WHO Adult BMI Table */}
          <div
            aria-label={t("bmi-calculator.educational.adult_table_title")}
            className="overflow-x-auto rounded-2xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#121417]"
            role="region"
            tabIndex={0}
          >
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-black/[0.06] bg-[#F2F4F7]/70 text-xs font-semibold text-[#5C6670] dark:border-white/[0.08] dark:bg-black/40 dark:text-[#8E98A3]">
                  <th className="px-4 py-3 font-semibold" scope="col">
                    {t("bmi-calculator.educational.classification")}
                  </th>
                  <th className="px-4 py-3 text-right font-semibold" scope="col">
                    {t("bmi-calculator.educational.bmi_range")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
                <tr>
                  <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.category_severe_thinness")}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">&lt; 16</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.category_moderate_thinness")}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">16 - 17</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.category_mild_thinness")}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">17 - 18.5</td>
                </tr>
                <tr className="bg-[#1B7A5E]/[0.07] dark:bg-[#22A07B]/[0.1]">
                  <td className="px-4 py-3 font-semibold text-[#1B7A5E] dark:text-[#22A07B]">{t("bmi-calculator.category_normal")}</td>
                  <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums text-[#1B7A5E] dark:text-[#22A07B]">
                    18.5 - 25
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.category_overweight")}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">25 - 30</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.category_obese_class_1")}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">30 - 35</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.category_obese_class_2")}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">35 - 40</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.category_obese_class_3")}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">&gt; 40</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Children BMI Table */}
        <div className="space-y-4">
          <h2 className="font-display text-xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-2xl">
            {t("bmi-calculator.educational.children_table_title")}
          </h2>
          <p className="text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
            {t("bmi-calculator.educational.children_table_description")}
          </p>

          <div
            aria-label={t("bmi-calculator.educational.children_table_title")}
            className="overflow-x-auto rounded-2xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#121417]"
            role="region"
            tabIndex={0}
          >
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-black/[0.06] bg-[#F2F4F7]/70 text-xs font-semibold text-[#5C6670] dark:border-white/[0.08] dark:bg-black/40 dark:text-[#8E98A3]">
                  <th className="px-4 py-3 font-semibold" scope="col">
                    {t("bmi-calculator.educational.category")}
                  </th>
                  <th className="px-4 py-3 text-right font-semibold" scope="col">
                    {t("bmi-calculator.educational.percentile_range")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
                <tr>
                  <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.educational.underweight")}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">&lt; 5%</td>
                </tr>
                <tr className="bg-[#1B7A5E]/[0.07] dark:bg-[#22A07B]/[0.1]">
                  <td className="px-4 py-3 font-semibold text-[#1B7A5E] dark:text-[#22A07B]">
                    {t("bmi-calculator.educational.healthy_weight")}
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums text-[#1B7A5E] dark:text-[#22A07B]">
                    5% - 85%
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">
                    {t("bmi-calculator.educational.at_risk_overweight")}
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">85% - 95%</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.educational.overweight")}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">&gt; 95%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Health Risks */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-black/[0.06] bg-white p-5 sm:p-6 dark:border-white/[0.08] dark:bg-[#121417]">
          <h2 className="font-display text-lg font-bold tracking-tight text-[#111518] dark:text-white">
            {t("bmi-calculator.educational.overweight_risks_title")}
          </h2>
          <p className="text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
            {t("bmi-calculator.educational.overweight_risks_intro")}
          </p>

          <div className="space-y-4 text-sm text-[#5C6670] dark:text-[#8E98A3]">
            <div>
              <h3 className="mb-1.5 text-xs font-semibold text-[#111518] dark:text-white">
                {t("bmi-calculator.educational.cardiovascular_risks")}
              </h3>
              <ul className="list-disc space-y-1 pl-4">
                <li>{t("bmi-calculator.educational.high_blood_pressure")}</li>
                <li>{t("bmi-calculator.educational.cholesterol_issues")}</li>
                <li>{t("bmi-calculator.educational.coronary_heart_disease")}</li>
                <li>{t("bmi-calculator.educational.stroke")}</li>
              </ul>
            </div>

            <div>
              <h3 className="mb-1.5 text-xs font-semibold text-[#111518] dark:text-white">
                {t("bmi-calculator.educational.metabolic_risks")}
              </h3>
              <ul className="list-disc space-y-1 pl-4">
                <li>{t("bmi-calculator.educational.type_2_diabetes")}</li>
                <li>{t("bmi-calculator.educational.gallbladder_disease")}</li>
                <li>{t("bmi-calculator.educational.sleep_apnea")}</li>
                <li>{t("bmi-calculator.educational.osteoarthritis")}</li>
              </ul>
            </div>

            <div>
              <h3 className="mb-1.5 text-xs font-semibold text-[#111518] dark:text-white">
                {t("bmi-calculator.educational.other_risks")}
              </h3>
              <ul className="list-disc space-y-1 pl-4">
                <li>{t("bmi-calculator.educational.certain_cancers")}</li>
                <li>{t("bmi-calculator.educational.mental_health_issues")}</li>
                <li>{t("bmi-calculator.educational.reduced_quality_life")}</li>
                <li>{t("bmi-calculator.educational.increased_mortality")}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-black/[0.06] bg-white p-5 sm:p-6 dark:border-white/[0.08] dark:bg-[#121417]">
          <h2 className="font-display text-lg font-bold tracking-tight text-[#111518] dark:text-white">
            {t("bmi-calculator.educational.underweight_risks_title")}
          </h2>
          <p className="text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
            {t("bmi-calculator.educational.underweight_risks_intro")}
          </p>

          <ul className="list-disc space-y-1.5 pl-4 text-sm text-[#5C6670] dark:text-[#8E98A3]">
            <li>{t("bmi-calculator.educational.malnutrition")}</li>
            <li>{t("bmi-calculator.educational.osteoporosis")}</li>
            <li>{t("bmi-calculator.educational.immune_function_decrease")}</li>
            <li>{t("bmi-calculator.educational.growth_development_issues")}</li>
            <li>{t("bmi-calculator.educational.reproductive_issues")}</li>
            <li>{t("bmi-calculator.educational.surgery_complications")}</li>
            <li>{t("bmi-calculator.educational.increased_mortality_underweight")}</li>
          </ul>
        </div>
      </section>

      {/* BMI Limitations */}
      <section className="space-y-4 rounded-2xl border border-black/[0.06] bg-white p-5 sm:p-6 dark:border-white/[0.08] dark:bg-[#121417]">
        <h2 className="font-display text-lg font-bold tracking-tight text-[#111518] dark:text-white sm:text-xl">
          {t("bmi-calculator.limitations_title")}
        </h2>
        <p className="text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">{t("bmi-calculator.limitations_text")}</p>

        <div className="grid gap-6 pt-2 md:grid-cols-2">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#111518] dark:text-white">
              {t("bmi-calculator.educational.adults_limitations")}
            </h3>
            <ul className="list-disc space-y-1.5 pl-4 text-sm text-[#5C6670] dark:text-[#8E98A3]">
              <li>{t("bmi-calculator.educational.older_adults_fat")}</li>
              <li>{t("bmi-calculator.educational.women_fat_difference")}</li>
              <li>{t("bmi-calculator.educational.athletes_muscle_mass")}</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#111518] dark:text-white">
              {t("bmi-calculator.educational.children_limitations")}
            </h3>
            <ul className="list-disc space-y-1.5 pl-4 text-sm text-[#5C6670] dark:text-[#8E98A3]">
              <li>{t("bmi-calculator.educational.height_maturation_influence")}</li>
              <li>{t("bmi-calculator.educational.fat_free_mass_difference")}</li>
              <li>{t("bmi-calculator.educational.population_accuracy")}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* BMI Formulas */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-2xl">
          {t("bmi-calculator.educational.formulas_title")}
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          <FormulaCard
            description="Standard international formula using kilograms and meters"
            equation={`BMI = ${createFraction("weight (kg)", createSuperscript("height", "2") + " (m)")}`}
            example={`${createFraction("70", createSuperscript("1.75", "2"))} = 22.9`}
            title={t("bmi-calculator.educational.metric_formula")}
          />

          <FormulaCard
            description="US customary units formula with conversion factor"
            equation={`BMI = 703 × ${createFraction("weight (lbs)", createSuperscript("height", "2") + " (in)")}`}
            example={`703 × ${createFraction("154", createSuperscript("69", "2"))} = 22.9`}
            title={t("bmi-calculator.educational.imperial_formula")}
          />
        </div>
      </section>

      {env.NEXT_PUBLIC_IN_ARTICLE_BMI_2_AD_SLOT && <InArticle adSlot={env.NEXT_PUBLIC_IN_ARTICLE_BMI_2_AD_SLOT} />}

      {/* BMI Prime Section */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-2xl">
          {t("bmi-calculator.about_bmi_prime")}
        </h2>
        <p className="text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">{t("bmi-calculator.bmi_prime_explanation")}</p>

        <FormulaCard
          description={t("bmi-calculator.educational.bmi_prime_description")}
          equation={`BMI Prime = ${createFraction("BMI", "25")}`}
          title={t("bmi-calculator.educational.bmi_prime_formula")}
        />

        <div
          aria-label={t("bmi-calculator.about_bmi_prime")}
          className="overflow-x-auto rounded-2xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#121417]"
          role="region"
          tabIndex={0}
        >
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-black/[0.06] bg-[#F2F4F7]/70 text-xs font-semibold text-[#5C6670] dark:border-white/[0.08] dark:bg-black/40 dark:text-[#8E98A3]">
                <th className="px-4 py-3 font-semibold" scope="col">
                  Classification
                </th>
                <th className="px-4 py-3 text-right font-semibold" scope="col">
                  BMI
                </th>
                <th className="px-4 py-3 text-right font-semibold" scope="col">
                  BMI Prime
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
              <tr>
                <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.category_severe_thinness")}</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">&lt; 16</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">&lt; 0.64</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.category_moderate_thinness")}</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">16 - 17</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">0.64 - 0.68</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.category_mild_thinness")}</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">17 - 18.5</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">0.68 - 0.74</td>
              </tr>
              <tr className="bg-[#1B7A5E]/[0.07] dark:bg-[#22A07B]/[0.1]">
                <td className="px-4 py-3 font-semibold text-[#1B7A5E] dark:text-[#22A07B]">{t("bmi-calculator.category_normal")}</td>
                <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums text-[#1B7A5E] dark:text-[#22A07B]">
                  18.5 - 25
                </td>
                <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums text-[#1B7A5E] dark:text-[#22A07B]">
                  0.74 - 1.0
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.category_overweight")}</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">25 - 30</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">1.0 - 1.2</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.category_obese_class_1")}</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">30 - 35</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">1.2 - 1.4</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.category_obese_class_2")}</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">35 - 40</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">1.4 - 1.6</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[#111518] dark:text-white">{t("bmi-calculator.category_obese_class_3")}</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">&gt; 40</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[#5C6670] dark:text-[#8E98A3]">&gt; 1.6</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Ponderal Index */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold tracking-tight text-[#111518] dark:text-white sm:text-2xl">
          {t("bmi-calculator.educational.ponderal_index_title")}
        </h2>
        <p className="text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">
          {t("bmi-calculator.educational.ponderal_index_explanation")}
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <FormulaCard
            description={t("bmi-calculator.educational.ponderal_index_metric_description")}
            equation={`PI = ${createFraction("weight (kg)", createSuperscript("height", "3") + " (m)")}`}
            title={t("bmi-calculator.educational.metric_formula")}
          />

          <FormulaCard
            description={t("bmi-calculator.educational.ponderal_index_imperial_description")}
            equation={`PI = ${createFraction(createSuperscript("height", "3") + " (in)", "∛weight (lbs)")}`}
            title={t("bmi-calculator.educational.imperial_formula")}
          />
        </div>
      </section>

      {/* Disclaimer */}
      <section className="rounded-2xl border border-black/[0.06] bg-[#F2F4F7]/70 p-5 dark:border-white/[0.08] dark:bg-[#121417]">
        <div className="flex items-start gap-3">
          <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-[#111518] dark:text-white">
              {t("bmi-calculator.educational.medical_disclaimer_title")}
            </h4>
            <p className="text-xs leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">{t("bmi-calculator.disclaimer")}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
