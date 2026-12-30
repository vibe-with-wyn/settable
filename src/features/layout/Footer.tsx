import Link from "next/link";
import { getI18n } from "locales/server";
import { TFunction } from "locales/client";

import { cn } from "@/shared/lib/utils";
import { appVersion } from "@/shared/lib/version";
import { paths } from "@/shared/constants/paths";
import { WorkoutSessionTimer } from "@/features/workout-session/ui/workout-session-timer";
import { MailIcon } from "@/components/icons/iconoir";

const NAVIGATION = (t: TFunction, locale: string) => [
  { name: t("commons.about"), href: `/${locale}/about` },
  { name: "Pricing", href: `/${locale}/premium` },
  { name: t("commons.privacy"), href: `/${locale}${paths.privacy}`, hideOnMobile: true },
];

export const Footer = async ({ locale = "en" }: { locale?: string }) => {
  const t = await getI18n();
  return (
    <footer className="relative mt-auto w-full pb-24 pt-6 md:pb-24 md:pt-8">
      <WorkoutSessionTimer />
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 border-t border-black/[0.06] px-4 pt-5 text-xs text-[#6B7682] dark:border-white/[0.07] dark:text-[#78828E] sm:px-0">
        <div className="flex items-center gap-2.5">
          <a
            aria-label="Email Settable"
            className="flex h-7 w-7 items-center justify-center rounded-full text-[#6B7682] transition-colors hover:bg-black/[0.05] hover:text-[#111518] dark:text-[#78828E] dark:hover:bg-white/[0.07] dark:hover:text-[#F3F5F7]"
            href="mailto:hello@settable.app"
          >
            <MailIcon className="h-3.5 w-3.5" />
          </a>
          <span>Settable</span>
          <span className="tabular-nums opacity-65">v{appVersion}</span>
        </div>

        <nav aria-label="Footer navigation" className="flex items-center gap-5">
          {NAVIGATION(t, locale).map(({ name, href, hideOnMobile }) => (
            <Link
              className={cn(
                "font-medium text-[#6B7682] transition-colors hover:text-[#111518] dark:text-[#78828E] dark:hover:text-[#F3F5F7] !no-underline",
                hideOnMobile && "hidden sm:inline",
              )}
              href={href}
              key={name}
            >
              {name}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
};
