"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useI18n } from "locales/client";

import { signUpSchema } from "../schema/signup.schema";

import type { SignUpSchema } from "../schema/signup.schema";

import { paths } from "@/shared/constants/paths";
import { ProviderButton } from "@/features/auth/ui/ProviderButton";
import { useSignUp } from "@/features/auth/signup/model/useSignUp";
import { SettableLogo } from "@/components/brand/SettableLogo";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, useZodForm } from "@/components/ui/form";

export const SignUpForm = () => {
  const t = useI18n();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect");

  const form = useZodForm({ schema: signUpSchema });
  const { signUp } = useSignUp();

  async function onSubmit(values: SignUpSchema) {
    if (values.password !== values.verifyPassword) {
      form.setError("verifyPassword", {
        message: "Password does not match",
      });
      return;
    }

    return signUp(values);
  }

  const inputClass =
    "min-h-[44px] rounded-xl border-black/[0.09] bg-[#F2F4F7] text-[#111518] focus-visible:ring-[#1B7A5E] dark:border-white/[0.1] dark:bg-black dark:text-white dark:focus-visible:ring-[#22A07B]";

  return (
    <div className="mx-auto w-full max-w-md py-8 sm:py-12">
      <div className="space-y-6 rounded-[28px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:p-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1B7A5E]/12 dark:bg-[#22A07B]/18">
            <SettableLogo className="h-7 w-7" size={28} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111518] dark:text-white">Create your account</h1>
          <p className="text-sm text-[#5C6670] dark:text-[#8E98A3]">Sync workouts, macros, and CSV imports across devices.</p>
        </div>

        <Form
          className="space-y-4"
          form={form}
          onSubmit={async (values) => {
            return onSubmit(values);
          }}
        >
          <div className="grid grid-cols-2 gap-3">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">{t("commons.first_name")}</FormLabel>
                  <FormControl>
                    <Input className={inputClass} placeholder="Alex" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">{t("commons.last_name")}</FormLabel>
                  <FormControl>
                    <Input className={inputClass} placeholder="Morgan" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">{t("commons.email")}</FormLabel>
                <FormControl>
                  <Input className={inputClass} placeholder="you@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">{t("commons.password")}</FormLabel>
                <FormControl>
                  <Input className={inputClass} type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="verifyPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]">{t("commons.verify_password")}</FormLabel>
                <FormControl>
                  <Input className={inputClass} type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <button
            className="mt-1 min-h-[46px] w-full rounded-full bg-[#1B7A5E] text-sm font-semibold text-white transition-colors hover:bg-[#15634C] dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B]"
            type="submit"
          >
            {t("commons.submit")}
          </button>
        </Form>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.09]" />
          <span className="text-xs font-medium uppercase text-[#8E98A3]">{t("commons.or")}</span>
          <div className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.09]" />
        </div>

        <ProviderButton action="signup" className="min-h-[44px] w-full rounded-full" providerId="google" variant="outline" />

        <div className="text-center text-sm text-[#5C6670] dark:text-[#8E98A3]">
          {t("commons.already_have_account")}{" "}
          <Link
            className="font-semibold text-[#1B7A5E] hover:underline dark:text-[#22A07B]"
            href={`/${paths.signIn}${redirectUrl ? `?redirect=${encodeURIComponent(redirectUrl)}` : ""}`}
          >
            {t("commons.login")}
          </Link>
        </div>
      </div>
    </div>
  );
};
