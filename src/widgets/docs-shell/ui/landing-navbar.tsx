"use client";

import { type Locale } from "@/shared/i18n";
import { AppNavbar } from "./app-navbar";

export interface LandingNavbarProps {
  locale: Locale;
}

export function LandingNavbar({ locale }: Readonly<LandingNavbarProps>) {
  return (
    <header className="z-40 flex w-full shrink-0 items-center px-4 pt-3 pb-2 sm:px-6">
      <AppNavbar locale={locale} />
    </header>
  );
}
