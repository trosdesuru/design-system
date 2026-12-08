"use client";

import { SidebarTrigger } from "@/registry/organisms/sidebar/sidebar";
import { type Locale } from "@/shared/i18n";
import { AppNavbar } from "./app-navbar";

export interface DocsTopbarProps {
  locale: Locale;
}

export function DocsTopbar({ locale }: Readonly<DocsTopbarProps>) {
  return (
    <AppNavbar
      locale={locale}
      leadingSlot={<SidebarTrigger className="lg:hidden" />}
    />
  );
}
