import Link from "next/link";
import { Cloud } from "lucide-react";
import { useI18n } from "locales/client";

import { cn } from "@/shared/lib/utils";
import { paths } from "@/shared/constants/paths";

interface LocalAlertProps {
  className?: string;
}

export const LocalAlert = ({ className }: LocalAlertProps) => {
  const t = useI18n();

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-[#1B7A5E]/20 bg-[#1B7A5E]/[0.07] px-4 py-3.5 text-sm text-[#111518] dark:border-[#22A07B]/25 dark:bg-[#22A07B]/[0.1] dark:text-white",
        className,
      )}
    >
      <div className="flex items-center gap-2.5">
        <Cloud className="h-4 w-4 shrink-0 text-[#1B7A5E] dark:text-[#22A07B]" />
        <span className="text-xs sm:text-sm">
          {t("profile.alert.title")} Sign in or create an account to sync across devices.
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Link
          className="rounded-full bg-[#1B7A5E] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#15634C] dark:bg-[#22A07B] dark:text-[#05130e] !no-underline"
          href={paths.signUp}
        >
          {t("profile.alert.create_account")}
        </Link>
        <Link
          className="rounded-full border border-black/[0.1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111518] transition-colors hover:bg-[#F2F4F7] dark:border-white/[0.12] dark:bg-[#121417] dark:text-white dark:hover:bg-[#1E2329] !no-underline"
          href={paths.signIn}
        >
          {t("profile.alert.log_in")}
        </Link>
      </div>
    </div>
  );
};
