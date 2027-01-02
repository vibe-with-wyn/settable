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
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";

const AUTH_INPUT_CLASS =
  "h-11 min-h-[44px] rounded-xl border-black/[0.1] bg-white px-3.5 text-[15px] text-[#111518] shadow-[0_1px_2px_rgba(16,24,40,0.03)] placeholder:text-[#8E98A3] focus-visible:border-[#1B7A5E] focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/20 dark:border-white/[0.12] dark:bg-[#121519] dark:text-[#F5F7F9] dark:shadow-none dark:placeholder:text-[#66707B] dark:focus-visible:border-[#22A07B] dark:focus-visible:bg-[#15191F] dark:focus-visible:ring-[#22A07B]/25 sm:text-[14px]";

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
    <div className="mx-auto w-full max-w-[368px]">
      {isResetSuccess && (
        <Alert className="mb-4" variant="success">
          <AlertDescription>{t("commons.password_reset_success")}</AlertDescription>
        </Alert>
      )}

      <div className="mb-5 space-y-1">
        <h1 className="font-display text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#111518] dark:text-white">
          {t("commons.login_to_your_account_title")}
        </h1>
        <p className="text-[14px] leading-snug text-[#5C6670] dark:text-[#8E98A3]">
          {t("commons.login_to_your_account_subtitle")}
        </p>
      </div>

      <form className={cn("space-y-3.5", className)} onSubmit={handleSubmit(onSubmit)} {...props}>
        <div className="space-y-1.5">
          <Label className="block text-[13px] font-medium text-[#374151] dark:text-[#B4BDC6]" htmlFor="email">
            {t("commons.email")}
          </Label>
          <Input
            aria-invalid={!!errors.email}
            autoComplete="username"
            className={AUTH_INPUT_CLASS}
            enterKeyHint="next"
            id="email"
            placeholder="you@example.com"
            required
            spellCheck={false}
            type="email"
            {...register("email")}
          />
          {errors.email && <p className="text-xs text-[#DC2626] dark:text-[#F87171]">{errors.email.message}</p>}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <Label className="text-[13px] font-medium text-[#374151] dark:text-[#B4BDC6]" htmlFor="password">
              {t("commons.password")}
            </Label>
            <Link
              className="text-[12px] font-medium text-[#1B7A5E] transition-colors hover:underline dark:text-[#22A07B]"
              href={`/${paths.forgotPassword}`}
            >
              {t("commons.password_forgot")}
            </Link>
          </div>
          <Input
            aria-invalid={!!errors.password}
            autoComplete="current-password"
            className={AUTH_INPUT_CLASS}
            enterKeyHint="done"
            id="password"
            placeholder="Enter your password"
            required
            type="password"
            {...register("password")}
          />
          {errors.password && <p className="text-xs text-[#DC2626] dark:text-[#F87171]">{errors.password.message}</p>}
        </div>

        <button
          className="mt-1 flex h-11 min-h-[44px] w-full items-center justify-center rounded-full bg-[#1B7A5E] text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[#15634C] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A5E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F4F7] disabled:opacity-50 dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B] dark:focus-visible:ring-[#22A07B] dark:focus-visible:ring-offset-black"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? t("commons.connecting") : t("commons.login")}
        </button>
      </form>

      <div className="my-4 flex items-center gap-3">
        <div className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.09]" />
        <span className="text-xs font-medium text-[#8E98A3]">{t("commons.or").toLowerCase()}</span>
        <div className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.09]" />
      </div>

      <ProviderButton action="signin" className="w-full" providerId="google" variant="outline" />

      <p className="mt-4 text-center text-[13px] text-[#5C6670] dark:text-[#8E98A3]">
        {t("commons.dont_have_account")}{" "}
        <Link
          className="font-semibold text-[#1B7A5E] hover:underline dark:text-[#22A07B]"
          href={`/${paths.signUp}${redirectUrl ? `?redirect=${encodeURIComponent(redirectUrl)}` : ""}`}
        >
          {t("commons.signup")}
        </Link>
      </p>
    </div>
  );
}
