import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { getI18n } from "locales/server";

import type { LayoutParams } from "@/shared/types/next";

import { paths } from "@/shared/constants/paths";
import { auth } from "@/features/auth/lib/better-auth";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";


export default async function AuthLayout(props: LayoutParams<{}>) {
  const t = await getI18n();

  const headerStore = await headers();
  const searchParams = Object.fromEntries(new URLSearchParams(headerStore.get("searchParams") || ""));
  const translatedError = t(`next_auth_errors.${searchParams.error}` as keyof typeof t);

  const user = await auth.api.getSession({ headers: headerStore });

  if (user) {
    redirect(`/${paths.root}`);
  }

  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center py-3 sm:py-4">
      <div className="w-full max-w-[368px]">
        {searchParams.error && (
          <Alert className="mb-4" variant="error">
            <AlertTitle>{translatedError}</AlertTitle>
            <AlertDescription>{t("signin_error_subtitle")}</AlertDescription>
          </Alert>
        )}
        {props.children}
      </div>
    </div>
  );
}
