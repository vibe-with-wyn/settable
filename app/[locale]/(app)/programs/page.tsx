import { Metadata } from "next";
import { Locale } from "locales/types";

import { ProgramsPage } from "@/features/programs/ui/programs-page";

export const metadata: Metadata = {
  title: "Programs",
  description: "Structured workout programs designed for strength, hypertrophy, and home or gym training in Settable.",
};

export default async function ProgramsRootPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  return <ProgramsPage locale={locale} />;
}
