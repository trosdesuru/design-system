"use client";

import { SidebarTrigger } from "@/registry/organisms/sidebar/sidebar";
import { type Locale } from "@/shared/i18n";
import { AppNavbar } from "./app-navbar";

export interface LandingNavbarProps {
  locale: Locale;
}

export function LandingNavbar({ locale }: Readonly<LandingNavbarProps>) {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-40 flex w-full items-center bg-transparent px-4 pt-3 pb-2 sm:px-6">
      <AppNavbar
        locale={locale}
        leadingSlot={<SidebarTrigger className="lg:hidden" />}
      />
    </header>
  );
}
