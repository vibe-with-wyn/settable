"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useI18n } from "locales/client";

import { signUpSchema } from "../schema/signup.schema";

import type { SignUpSchema } from "../schema/signup.schema";

import { paths } from "@/shared/constants/paths";
import { ProviderButton } from "@/features/auth/ui/ProviderButton";
import { useSignUp } from "@/features/auth/signup/model/useSignUp";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, useZodForm } from "@/components/ui/form";

const AUTH_INPUT_CLASS =
  "h-11 min-h-[44px] rounded-xl border-black/[0.1] bg-white px-3.5 text-[15px] text-[#111518] shadow-[0_1px_2px_rgba(16,24,40,0.03)] placeholder:text-[#8E98A3] focus-visible:border-[#1B7A5E] focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/20 dark:border-white/[0.12] dark:bg-[#121519] dark:text-[#F5F7F9] dark:shadow-none dark:placeholder:text-[#66707B] dark:focus-visible:border-[#22A07B] dark:focus-visible:bg-[#15191F] dark:focus-visible:ring-[#22A07B]/25 sm:text-[14px]";

export const SignUpForm = () => {
  const t = useI18n();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect");

  const form = useZodForm({
    schema: signUpSchema,
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      acceptPrivacy: false,
    },
  });
  const { signUp, isLoading } = useSignUp();

  async function onSubmit(values: SignUpSchema) {
    return signUp(values);
  }

  return (
    <div className="mx-auto w-full max-w-[368px]">
      <div className="mb-3.5 space-y-0.5">
        <h1 className="font-display text-[24px] font-bold leading-tight tracking-[-0.02em] text-[#111518] dark:text-white">
          {t("register_title")}
        </h1>
        <p className="text-[13px] leading-snug text-[#5C6670] dark:text-[#8E98A3]">
          Sync workouts, macros, and CSV imports across devices.
        </p>
      </div>

      <Form
        className="space-y-2.5"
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
              <FormItem className="space-y-1.5">
                <FormLabel className="text-[13px] font-medium text-[#374151] dark:text-[#B4BDC6]">
                  {t("commons.first_name")}
                </FormLabel>
                <FormControl>
                  <Input
                    autoComplete="given-name"
                    className={AUTH_INPUT_CLASS}
                    enterKeyHint="next"
                    placeholder="Alex"
                    required
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs text-[#DC2626] dark:text-[#F87171]" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <FormLabel className="text-[13px] font-medium text-[#374151] dark:text-[#B4BDC6]">
                  {t("commons.last_name")}
                </FormLabel>
                <FormControl>
                  <Input
                    autoComplete="family-name"
                    className={AUTH_INPUT_CLASS}
                    enterKeyHint="next"
                    placeholder="Morgan"
                    required
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs text-[#DC2626] dark:text-[#F87171]" />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="space-y-1.5">
              <FormLabel className="text-[13px] font-medium text-[#374151] dark:text-[#B4BDC6]">
                {t("commons.email")}
              </FormLabel>
              <FormControl>
                <Input
                  autoComplete="username"
                  className={AUTH_INPUT_CLASS}
                  enterKeyHint="next"
                  placeholder="you@example.com"
                  required
                  spellCheck={false}
                  type="email"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-xs text-[#DC2626] dark:text-[#F87171]" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="space-y-1.5">
              <FormLabel className="text-[13px] font-medium text-[#374151] dark:text-[#B4BDC6]">
                {t("commons.password")}
              </FormLabel>
              <FormControl>
                <Input
                  autoComplete="new-password"
                  className={AUTH_INPUT_CLASS}
                  enterKeyHint="done"
                  minLength={8}
                  placeholder="At least 8 characters"
                  required
                  type="password"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-xs text-[#DC2626] dark:text-[#F87171]" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="acceptPrivacy"
          render={({ field, fieldState }) => (
            <FormItem className="space-y-1 pt-0.5">
              <div className="flex items-start gap-2.5">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    className="mt-[1px]"
                    invalid={!!fieldState.error}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="cursor-pointer select-none text-[12.5px] font-normal leading-[1.4] text-[#5C6670] dark:text-[#8E98A3]">
                  {t("register_terms")}{" "}
                  <Link
                    className="font-medium text-[#111518] underline-offset-4 hover:underline dark:text-[#F5F7F9]"
                    href={paths.privacy}
                    onClick={(event) => event.stopPropagation()}
                  >
                    {t("register_privacy")}
                  </Link>
                  .
                </FormLabel>
              </div>
              <FormMessage className="pl-[28px] text-xs text-[#DC2626] dark:text-[#F87171]" />
            </FormItem>
          )}
        />

        <button
          className="mt-1 flex h-11 min-h-[44px] w-full items-center justify-center rounded-full bg-[#1B7A5E] text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[#15634C] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A5E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F4F7] disabled:opacity-50 dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B] dark:focus-visible:ring-[#22A07B] dark:focus-visible:ring-offset-black"
          disabled={isLoading || form.formState.isSubmitting}
          type="submit"
        >
          {isLoading || form.formState.isSubmitting ? t("commons.connecting") : t("register_title")}
        </button>
      </Form>

      <div className="my-3 flex items-center gap-3">
        <div className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.09]" />
        <span className="text-xs font-medium text-[#8E98A3]">{t("commons.or").toLowerCase()}</span>
        <div className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.09]" />
      </div>

      <ProviderButton action="signup" className="w-full" providerId="google" variant="outline" />

      <p className="mt-3 text-center text-[13px] text-[#5C6670] dark:text-[#8E98A3]">
        {t("commons.already_have_account")}{" "}
        <Link
          className="font-semibold text-[#1B7A5E] hover:underline dark:text-[#22A07B]"
          href={`/${paths.signIn}${redirectUrl ? `?redirect=${encodeURIComponent(redirectUrl)}` : ""}`}
        >
          {t("commons.login")}
        </Link>
      </p>
    </div>
  );
};
