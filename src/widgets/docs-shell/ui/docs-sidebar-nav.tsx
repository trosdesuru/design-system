"use client";

import * as React from "react";
import Link from "next/link";
import {
  getComponentsByCategory,
  type ComponentCategory,
} from "@/entities/component";
import { cn } from "@/registry/lib/cn";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarItem,
} from "@/registry/organisms/sidebar/sidebar";
import { SITE_CONFIG } from "@/shared/config/env";
import { getDictionary, localizePath, type Locale } from "@/shared/i18n";

const ORDERED_CATEGORIES: readonly ComponentCategory[] = [
  "atoms",
  "molecules",
  "organisms",
  "templates",
];

export interface DocsSidebarNavProps {
  locale: Locale;
  pathname: string;
  mobileOnly?: boolean;
}

export function DocsSidebarNav({
  locale,
  pathname,
  mobileOnly = false,
}: Readonly<DocsSidebarNavProps>) {
  const grouped = React.useMemo(() => getComponentsByCategory(), []);
  const dict = getDictionary(locale);
  const homeHref = localizePath(locale, "/");
  const introHref = localizePath(locale, "/introduction");
  const tokensHref = localizePath(locale, "/tokens");

  return (
    <Sidebar
      className={cn(
        "bg-canvas",
        mobileOnly
          ? "lg:hidden"
          : "lg:mt-19 lg:ml-6 lg:max-h-[calc(100dvh-4.75rem)] lg:bg-transparent",
      )}
    >
      <SidebarHeader className="h-12 px-3 lg:hidden" />

      <SidebarContent className="no-scrollbar px-2 pt-2 pb-4">
        <SidebarGroup>
          <SidebarGroupLabel>{dict.shell.navFundamentals}</SidebarGroupLabel>

          <SidebarItem asChild active={pathname === introHref}>
            <Link href={introHref}>{dict.shell.navIntro}</Link>
          </SidebarItem>
          <SidebarItem asChild active={pathname === tokensHref}>
            <Link href={tokensHref}>{dict.shell.navTokens}</Link>
          </SidebarItem>
        </SidebarGroup>

        {ORDERED_CATEGORIES.map((category) => (
          <SidebarGroup key={category}>
            <SidebarGroupLabel>{dict.categories[category]}</SidebarGroupLabel>
            {grouped[category].map((item) => {
              const href = localizePath(locale, `/components/${item.slug}`);
              return (
                <SidebarItem key={item.slug} asChild active={pathname === href}>
                  <Link href={href}>{item.name}</Link>
                </SidebarItem>
              );
            })}
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="px-2">
        <Link
          href={homeHref}
          className="flex items-center justify-start rounded-control py-0.5 font-mono text-[11px] text-ink-muted transition-colors hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          {SITE_CONFIG.domain}
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
