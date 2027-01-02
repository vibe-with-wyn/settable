"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { ResetPasswordFormData, resetPasswordSchema } from "@/features/auth/reset-password/schema/reset-password.schema";
import { useResetPassword } from "@/features/auth/reset-password/model/useResetPassword";
import { InputPasswordStrength } from "@/components/ui/input-password-strength";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Alert, AlertDescription } from "@/components/ui/alert";

const AUTH_INPUT_CLASS =
  "h-11 min-h-[44px] rounded-xl border-black/[0.1] bg-white px-3.5 text-[15px] text-[#111518] shadow-[0_1px_2px_rgba(16,24,40,0.03)] placeholder:text-[#8E98A3] focus-visible:border-[#1B7A5E] focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/20 dark:border-white/[0.12] dark:bg-[#121519] dark:text-[#F5F7F9] dark:shadow-none dark:placeholder:text-[#66707B] dark:focus-visible:border-[#22A07B] dark:focus-visible:bg-[#15191F] dark:focus-visible:ring-[#22A07B]/25 sm:text-[14px]";

export function ResetPasswordForm() {
  const { isLoading, hasToken, resetPassword } = useResetPassword();

  const form = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (formData: ResetPasswordFormData) => {
    await resetPassword(formData.password);
  };

  if (!hasToken) {
    return (
      <Alert variant="error">
        <AlertDescription>This reset link is invalid or has expired. Please request a new one.</AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[368px]">
      <div className="mb-5 space-y-1">
        <h1 className="font-display text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#111518] dark:text-white">
          Reset password
        </h1>
        <p className="text-[14px] leading-snug text-[#5C6670] dark:text-[#8E98A3]">Choose a new password for your account.</p>
      </div>

      <Form className="space-y-3.5" form={form} onSubmit={onSubmit}>
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="space-y-1.5">
              <FormLabel className="text-[13px] font-medium text-[#374151] dark:text-[#B4BDC6]">New password</FormLabel>
              <FormControl>
                <InputPasswordStrength {...field} />
              </FormControl>
              <FormMessage className="text-xs text-[#DC2626] dark:text-[#F87171]" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem className="space-y-1.5">
              <FormLabel className="text-[13px] font-medium text-[#374151] dark:text-[#B4BDC6]">Confirm password</FormLabel>
              <FormControl>
                <Input
                  autoComplete="new-password"
                  className={AUTH_INPUT_CLASS}
                  enterKeyHint="done"
                  placeholder="Re-enter your password"
                  required
                  type="password"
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
          {isLoading ? "Updating password..." : "Update password"}
        </button>
      </Form>
    </div>
  );
}
