"use client";

import { useSearchParams } from "next/navigation";
import { useI18n } from "locales/client";
import { useMutation } from "@tanstack/react-query";

import type { ReactNode } from "react";

import { cn } from "@/shared/lib/utils";
import { getServerUrl } from "@/shared/lib/server-url";
import { authClient } from "@/features/auth/lib/auth-client";
import { Loader } from "@/components/ui/loader";
import { Button, ButtonProps } from "@/components/ui/button";
import { GoogleSvg } from "@/components/svg/GoogleSvg";


const ProviderData: Record<string, { icon: ReactNode; name: string }> = {
  google: {
    icon: <GoogleSvg size={16} />,
    name: "Google",
  },
};

type ProviderButtonProps = {
  providerId: string;
  variant: ButtonProps["variant"];
  action: "signin" | "signup";
  className?: string;
};

export const ProviderButton = (props: ProviderButtonProps) => {
  const t = useI18n();

  const searchParams = useSearchParams();

  const authMutation = useMutation({
    mutationFn: async () => {
      const redirectUrl = searchParams.get("redirect");
      const callbackUrl = searchParams.get("callbackUrl");
      const defaultAction = props.action === "signup" ? "signup" : "signin";
      const defaultCallback = `${getServerUrl()}/?${defaultAction}=true`;
      
      await authClient.signIn.social({
        provider: "google",
        callbackURL: redirectUrl || callbackUrl || defaultCallback,
      });
    },
  });

  const data = ProviderData[props.providerId];

  const traduction =
    props.action === "signin" ? t("commons.signin_with", { provider: data.name }) : t("commons.signup_with", { provider: data.name });

  return (
    <Button
      className={cn(
        "h-11 min-h-[44px] rounded-full border border-black/[0.1] bg-white px-4 text-sm font-medium text-[#111518] shadow-[0_1px_2px_rgba(16,24,40,0.03)] hover:bg-black/[0.03] dark:border-white/[0.12] dark:bg-[#121519] dark:text-[#F5F7F9] dark:shadow-none dark:hover:bg-[#1A1E24]",
        props.className,
      )}
      disabled={authMutation.isPending}
      onClick={() => {
        authMutation.mutate();
      }}
      type="button"
      variant={props.variant === "outline" ? "ghost" : props.variant}
    >
      {authMutation.isPending ? <Loader size={16} /> : data.icon}
      <span className="ml-2 text-sm font-medium">{traduction}</span>
    </Button>
  );
};
