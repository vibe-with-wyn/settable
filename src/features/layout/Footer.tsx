import { Mail } from "lucide-react";
import { getI18n } from "locales/server";
import { TFunction } from "locales/client";

import { cn } from "@/shared/lib/utils";
import { paths } from "@/shared/constants/paths";
import { WorkoutSessionTimer } from "@/features/workout-session/ui/workout-session-timer";
import { Link } from "@/components/ui/link";

const SOCIAL_LINKS = [
  {
    href: "mailto:hello@settable.app",
    icon: Mail,
    label: "Email",
  },
];

const NAVIGATION = (t: TFunction) => [
  { name: t("commons.about"), href: "/about" },
  { name: "Pricing", href: "/premium" },
  { name: t("commons.privacy"), href: paths.privacy, hideOnMobile: true },
];

export const Footer = async () => {
  const t = await getI18n();
  return (
    <footer className="relative mt-auto w-full border-t border-black/[0.06] dark:border-white/[0.07]">
      <WorkoutSessionTimer />
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          {SOCIAL_LINKS.map(({ href, icon: Icon, label }) => (
            <a
              aria-label={label}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#5C6670] transition-colors hover:bg-black/[0.04] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:bg-white/[0.06] dark:hover:text-[#F3F5F7]"
              href={href}
              key={label}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <span className="text-xs text-[#5C6670] dark:text-[#8E98A3]">Settable · MIT licensed core</span>
        </div>

        <div className="flex items-center gap-4 text-xs text-[#5C6670] dark:text-[#8E98A3]">
          {NAVIGATION(t).map(({ name, href, hideOnMobile }) => (
            <Link
              className={cn(
                "transition-colors hover:text-[#1B7A5E] dark:hover:text-[#22A07B] !no-underline",
                hideOnMobile && "hidden sm:inline",
              )}
              href={href}
              key={name}
              size="sm"
              variant="footer"
            >
              {name}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};
