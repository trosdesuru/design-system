"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { SidebarTrigger } from "@/registry/organisms/sidebar/sidebar";
import { DashboardShell } from "@/registry/templates/dashboard-shell/dashboard-shell";
import { DEFAULT_LOCALE, getDictionary, type Locale } from "@/shared/i18n";
import { DocsFooter } from "./docs-footer";
import { DocsSidebarNav } from "./docs-sidebar-nav";
import { DocsTopbar } from "./docs-topbar";

export interface DocsShellProps {
  locale?: Locale;
  children: React.ReactNode;
}

export function DocsShell({
  locale = DEFAULT_LOCALE,
  children,
}: Readonly<DocsShellProps>) {
  const pathname = usePathname() ?? `/${locale}`;
  const dict = getDictionary(locale);

  return (
    <DashboardShell
      hideSidebarTrigger
      sidebarLabels={dict.shell.sidebarLabels}
      sidebar={<DocsSidebarNav locale={locale} pathname={pathname} />}
      topbar={<DocsTopbar locale={locale} />}
    >
      <div className="mx-auto flex min-h-full w-full min-w-0 max-w-4xl flex-col justify-between gap-10 sm:gap-12">
        <div className="min-w-0">
          <div className="mb-4 flex items-center gap-2 lg:hidden">
            <SidebarTrigger />
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              {dict.shell.navFundamentals}
            </span>
          </div>
          {children}
        </div>
        <DocsFooter locale={locale} />
      </div>
    </DashboardShell>
  );
}
