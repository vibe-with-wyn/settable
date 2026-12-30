"use client";

import { useForm } from "react-hook-form";
import * as React from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useI18n } from "locales/client";
import { Label } from "@radix-ui/react-label";
import { zodResolver } from "@hookform/resolvers/zod";

import { cn } from "@/shared/lib/utils";
import { paths } from "@/shared/constants/paths";
import { ProviderButton } from "@/features/auth/ui/ProviderButton";
import { loginSchema, LoginSchema } from "@/features/auth/signin/schema/signin.schema";
import { useSignIn } from "@/features/auth/signin/model/useSignIn";
import { SettableLogo } from "@/components/brand/SettableLogo";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";

export function CredentialsLoginForm({ className, ...props }: React.ComponentPropsWithoutRef<"form">) {
  const t = useI18n();
  const searchParams = useSearchParams();
  const isResetSuccess = searchParams.get("reset") === "success";
  const redirectUrl = searchParams.get("redirect");

  const { signIn } = useSignIn();
  const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(loginSchema) });
  const { errors, isSubmitting } = formState;

  async function onSubmit(values: LoginSchema) {
    return signIn(values);
  }

  return (
    <div className="mx-auto w-full max-w-md py-8 sm:py-12">
      <div className="space-y-6 rounded-[28px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:p-8">
        {isResetSuccess && (
          <Alert variant="success">
            <AlertDescription>{t("commons.password_reset_success")}</AlertDescription>
          </Alert>
        )}

        <form className={cn("flex flex-col gap-5", className)} onSubmit={handleSubmit(onSubmit)} {...props}>
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1B7A5E]/12 dark:bg-[#22A07B]/18">
              <SettableLogo className="h-7 w-7" size={28} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#111518] dark:text-white">
              {t("commons.login_to_your_account_title")}
            </h1>
            <p className="text-balance text-sm text-[#5C6670] dark:text-[#8E98A3]">
              {t("commons.login_to_your_account_subtitle")}
            </p>
          </div>

          <div className="grid gap-4">
            <div className="grid gap-1.5">
              <Label className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]" htmlFor="email">
                Email
              </Label>
              <Input
                aria-invalid={!!errors.email}
                className="min-h-[44px] rounded-xl border-black/[0.09] bg-[#F2F4F7] text-[#111518] focus-visible:ring-[#1B7A5E] dark:border-white/[0.1] dark:bg-black dark:text-white dark:focus-visible:ring-[#22A07B]"
                id="email"
                placeholder="you@example.com"
                type="email"
                {...register("email")}
              />
              {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
            </div>

            <div className="grid gap-1.5">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-semibold text-[#5C6670] dark:text-[#8E98A3]" htmlFor="password">
                  {t("commons.password")}
                </Label>
                <Link
                  className="text-xs font-medium text-[#1B7A5E] hover:underline dark:text-[#22A07B]"
                  href={`/${paths.forgotPassword}`}
                >
                  {t("commons.password_forgot")}
                </Link>
              </div>
              <Input
                aria-invalid={!!errors.password}
                className="min-h-[44px] rounded-xl border-black/[0.09] bg-[#F2F4F7] text-[#111518] focus-visible:ring-[#1B7A5E] dark:border-white/[0.1] dark:bg-black dark:text-white dark:focus-visible:ring-[#22A07B]"
                id="password"
                type="password"
                {...register("password")}
              />
              {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
            </div>

            <button
              className="mt-1 min-h-[46px] w-full rounded-full bg-[#1B7A5E] text-sm font-semibold text-white transition-colors hover:bg-[#15634C] disabled:opacity-50 dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B]"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? t("commons.connecting") : t("commons.login")}
            </button>
          </div>
        </form>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.09]" />
          <span className="text-xs font-medium uppercase text-[#8E98A3]">{t("commons.or")}</span>
          <div className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.09]" />
        </div>

        <ProviderButton action="signin" className="min-h-[44px] w-full rounded-full" providerId="google" variant="outline" />

        <div className="text-center text-sm text-[#5C6670] dark:text-[#8E98A3]">
          {t("commons.dont_have_account")}{" "}
          <Link
            className="font-semibold text-[#1B7A5E] hover:underline dark:text-[#22A07B]"
            href={`/${paths.signUp}${redirectUrl ? `?redirect=${encodeURIComponent(redirectUrl)}` : ""}`}
          >
            {t("commons.signup")}
          </Link>
        </div>
      </div>
    </div>
  );
}
