"use client";

import { useForm } from "react-hook-form";
import Link from "next/link";
import { useI18n } from "locales/client";
import { zodResolver } from "@hookform/resolvers/zod";

import { useForgotPassword } from "../model/useForgotPassword";

import { paths } from "@/shared/constants/paths";
import { forgotPasswordSchema, ForgotPasswordSchema } from "@/features/auth/forgot-password/forgot-password.schema";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Alert, AlertDescription } from "@/components/ui/alert";

const AUTH_INPUT_CLASS =
  "h-11 min-h-[44px] rounded-xl border-black/[0.1] bg-white px-3.5 text-[15px] text-[#111518] shadow-[0_1px_2px_rgba(16,24,40,0.03)] placeholder:text-[#8E98A3] focus-visible:border-[#1B7A5E] focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/20 dark:border-white/[0.12] dark:bg-[#121519] dark:text-[#F5F7F9] dark:shadow-none dark:placeholder:text-[#66707B] dark:focus-visible:border-[#22A07B] dark:focus-visible:bg-[#15191F] dark:focus-visible:ring-[#22A07B]/25 sm:text-[14px]";


export const ForgotPasswordForm = () => {
  const t = useI18n();
  const { forgotPassword, isLoading, isEmailSent } = useForgotPassword();

  const form = useForm<ForgotPasswordSchema>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordSchema) => {
    await forgotPassword(data.email, (msg) => {
      form.setError("email", {
        type: "manual",
        message: msg,
      });
    });
  };

  if (isEmailSent) {
    return (
      <Alert className="w-full h-full" variant="success">
        <AlertDescription>{t("success.password_forgot_success")}</AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[368px]">
      <div className="mb-5 space-y-1">
        <h1 className="font-display text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#111518] dark:text-white">
          {t("password_forgot_title")}
        </h1>
        <p className="text-[14px] leading-snug text-[#5C6670] dark:text-[#8E98A3]">{t("password_forgot_subtitle")}</p>
      </div>

      <Form className="space-y-3.5" form={form} onSubmit={onSubmit}>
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
                  autoComplete="email"
                  className={AUTH_INPUT_CLASS}
                  enterKeyHint="done"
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

        <button
          className="mt-1 flex h-11 min-h-[44px] w-full items-center justify-center rounded-full bg-[#1B7A5E] text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[#15634C] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A5E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F4F7] disabled:opacity-50 dark:bg-[#22A07B] dark:text-[#05130e] dark:hover:bg-[#1D8C6B] dark:focus-visible:ring-[#22A07B] dark:focus-visible:ring-offset-black"
          disabled={isLoading}
          type="submit"
        >
          {isLoading ? t("commons.sending") : t("commons.send_me_link")}
        </button>
      </Form>

      <p className="mt-4 text-center text-[13px]">
        <Link className="font-semibold text-[#1B7A5E] hover:underline dark:text-[#22A07B]" href={`/${paths.signIn}`}>
          {t("commons.back_to_login")}
        </Link>
      </p>
    </div>
  );
};
