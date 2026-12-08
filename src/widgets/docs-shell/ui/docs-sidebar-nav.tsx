"use client";

import * as React from "react";
import Link from "next/link";
import {
  IconBook,
  IconBox,
  IconComponents,
  IconHome,
  IconLayoutDashboard,
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconPalette,
  IconPuzzle,
} from "@tabler/icons-react";
import {
  getComponentsByCategory,
  type ComponentCategory,
} from "@/entities/component";
import { Button } from "@/registry/atoms/button/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarItem,
  useSidebar,
} from "@/registry/organisms/sidebar/sidebar";
import { SITE_CONFIG } from "@/shared/config/env";
import { getDictionary, localizePath, type Locale } from "@/shared/i18n";

const CATEGORY_ICONS: Record<ComponentCategory, React.ReactNode> = {
  atoms: <IconBox className="size-4" />,
  molecules: <IconPuzzle className="size-4" />,
  organisms: <IconComponents className="size-4" />,
  templates: <IconLayoutDashboard className="size-4" />,
};

const ORDERED_CATEGORIES: readonly ComponentCategory[] = [
  "atoms",
  "molecules",
  "organisms",
  "templates",
];

function DocsSidebarHeader({ locale }: Readonly<{ locale: Locale }>) {
  const { isCollapsed, setIsCollapsed, labels } = useSidebar();
  const label = locale === "en" ? "Navigation" : "Navegación";

  return (
    <>
      {!isCollapsed && (
        <span className="truncate text-xs font-semibold uppercase tracking-wider text-ink-muted">
          {label}
        </span>
      )}
      <Button
        variant="ghost"
        size="icon"
        aria-label={
          isCollapsed ? labels.expandSidebarLabel : labels.collapseSidebarLabel
        }
        onClick={() => setIsCollapsed((prev) => !prev)}
        className="hidden lg:inline-flex"
      >
        {isCollapsed ? (
          <IconLayoutSidebarLeftExpand className="size-4" />
        ) : (
          <IconLayoutSidebarLeftCollapse className="size-4" />
        )}
      </Button>
    </>
  );
}

function DocsBrandFooter({ href }: Readonly<{ href: string }>) {
  const { isCollapsed } = useSidebar();

  return (
    <Link
      href={href}
      className="flex items-center justify-center rounded-control py-0.5 font-mono text-[11px] text-ink-muted transition-colors hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring lg:justify-start"
    >
      {isCollapsed ? "v0.1" : SITE_CONFIG.domain}
    </Link>
  );
}

export interface DocsSidebarNavProps {
  locale: Locale;
  pathname: string;
}

export function DocsSidebarNav({
  locale,
  pathname,
}: Readonly<DocsSidebarNavProps>) {
  const grouped = React.useMemo(() => getComponentsByCategory(), []);
  const dict = getDictionary(locale);
  const homeHref = localizePath(locale, "/");
  const introHref = localizePath(locale, "/introduction");
  const tokensHref = localizePath(locale, "/tokens");

  return (
    <Sidebar>
      <SidebarHeader className="h-12 px-3">
        <DocsSidebarHeader locale={locale} />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{dict.shell.navFundamentals}</SidebarGroupLabel>
          <SidebarItem
            asChild
            icon={<IconHome className="size-4" />}
            active={pathname === homeHref}
          >
            <Link href={homeHref}>{dict.shell.navHome}</Link>
          </SidebarItem>
          <SidebarItem
            asChild
            icon={<IconBook className="size-4" />}
            active={pathname === introHref}
          >
            <Link href={introHref}>{dict.shell.navIntro}</Link>
          </SidebarItem>
          <SidebarItem
            asChild
            icon={<IconPalette className="size-4" />}
            active={pathname === tokensHref}
          >
            <Link href={tokensHref}>{dict.shell.navTokens}</Link>
          </SidebarItem>
        </SidebarGroup>

        {ORDERED_CATEGORIES.map((category) => (
          <SidebarGroup key={category}>
            <SidebarGroupLabel>{dict.categories[category]}</SidebarGroupLabel>
            {grouped[category].map((item) => {
              const href = localizePath(locale, `/components/${item.slug}`);
              return (
                <SidebarItem
                  key={item.slug}
                  asChild
                  icon={CATEGORY_ICONS[category]}
                  active={pathname === href}
                >
                  <Link href={href}>{item.name}</Link>
                </SidebarItem>
              );
            })}
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <DocsBrandFooter href={homeHref} />
      </SidebarFooter>
    </Sidebar>
  );
}
