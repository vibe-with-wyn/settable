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
  { name: t("commons.privacy"), href: paths.privacy, hideOnMobile: true },
];

export const Footer = async () => {
  const t = await getI18n();
  return (
    <footer className="relative border-t border-[#DCE2E6] dark:border-[#282E34] bg-[#F8F9FA] dark:bg-[#111315] px-2 sm:px-6 py-2">
      <WorkoutSessionTimer />
      <div className="flex sm:flex-row justify-between items-center gap-4">
        {/* Brand & Contact */}
        <div className="flex items-center gap-2">
          {SOCIAL_LINKS.map(({ href, icon: Icon, label }) => (
            <a
              aria-label={label}
              className="btn btn-ghost btn-sm btn-circle text-[#5C6670] dark:text-[#94A0AB] hover:bg-[#EDF0F2] dark:hover:bg-[#1A1E22]"
              href={href}
              key={label}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <span className="text-xs text-[#5C6670] dark:text-[#94A0AB] hidden sm:inline">
            Settable · MIT licensed core
          </span>
        </div>

        {/* Navigation Links */}
        <div className="flex sm:flex-row gap-1 sm:gap-3 text-center text-[#5C6670] dark:text-[#94A0AB]">
          {NAVIGATION(t).map(({ name, href, hideOnMobile }) => (
            <Link
              className={cn(
                "hover:underline hover:text-[#1B7A5E] dark:hover:text-[#22A07B] text-xs sm:text-sm",
                hideOnMobile && "hidden sm:block",
              )}
              href={href}
              key={name}
              size="sm"
              variant="footer"
              {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
            >
              {name}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};
