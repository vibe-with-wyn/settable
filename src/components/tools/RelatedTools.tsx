import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface RelatedTool {
  href: string;
  label: string;
}

export function RelatedTools({ heading, tools }: { heading: string; tools: RelatedTool[] }) {
  return (
    <nav
      aria-label={heading}
      className="mt-8 rounded-[24px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:border-white/[0.08] dark:bg-[#121417] dark:shadow-none sm:p-6"
    >
      <h2 className="mb-3.5 text-sm font-semibold text-[#5C6670] dark:text-[#8E98A3]">{heading}</h2>
      <ul className="flex flex-wrap gap-2.5">
        {tools.map((tool) => (
          <li key={tool.href}>
            <Link
              className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-black/[0.08] bg-[#F2F4F7] px-4 text-sm font-semibold text-[#111518] transition-colors duration-150 hover:border-[#1B7A5E]/40 hover:text-[#1B7A5E] dark:border-white/[0.09] dark:bg-black/65 dark:text-[#F5F7F9] dark:hover:border-[#22A07B]/45 dark:hover:text-[#22A07B] !no-underline"
              href={tool.href}
            >
              <span>{tool.label}</span>
              <ChevronRight className="h-3.5 w-3.5 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
