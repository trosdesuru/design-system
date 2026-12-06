"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconBox,
  IconComponents,
  IconHome,
  IconLayoutDashboard,
  IconPalette,
  IconPuzzle,
} from "@tabler/icons-react";
import {
  getComponentsByCategory,
  type ComponentCategory,
} from "@/entities/component";
import { LocaleToggle } from "@/features/locale-switcher/ui/locale-toggle";
import { ThemeToggle } from "@/features/theme-switcher/ui/theme-toggle";
import { SITE_CONFIG } from "@/shared/config/env";
import {
  DEFAULT_LOCALE,
  getDictionary,
  localizePath,
  type Locale,
} from "@/shared/i18n";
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
import { DashboardShell } from "@/registry/templates/dashboard-shell/dashboard-shell";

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

function DocsBrandHeader({ href }: Readonly<{ href: string }>) {
  const { isCollapsed } = useSidebar();

  return (
    <Link
      href={href}
      aria-label={SITE_CONFIG.name}
      className="flex items-center gap-2.5 rounded-control font-semibold tracking-tight text-ink-primary transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={SITE_CONFIG.brandLogoPath}
        alt=""
        width={28}
        height={28}
        aria-hidden="true"
        className="size-7 shrink-0 rounded-control"
      />
      {!isCollapsed && (
        <span className="truncate text-sm font-semibold text-ink-primary">
          {SITE_CONFIG.name}
        </span>
      )}
    </Link>
  );
}

export interface DocsShellProps {
  locale?: Locale;
  children: React.ReactNode;
}

export function DocsShell({
  locale = DEFAULT_LOCALE,
  children,
}: Readonly<DocsShellProps>) {
  const pathname = usePathname();
  const grouped = React.useMemo(() => getComponentsByCategory(), []);
  const dict = getDictionary(locale);

  const homeHref = localizePath(locale, "/");
  const tokensHref = localizePath(locale, "/tokens");

  return (
    <DashboardShell
      sidebarLabels={dict.shell.sidebarLabels}
      sidebar={
        <Sidebar>
          <SidebarHeader>
            <DocsBrandHeader href={homeHref} />
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>
                {dict.shell.navFundamentals}
              </SidebarGroupLabel>
              <SidebarItem
                asChild
                icon={<IconHome className="size-4" />}
                active={pathname === homeHref}
              >
                <Link href={homeHref}>{dict.shell.navIntro}</Link>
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
                <SidebarGroupLabel>
                  {dict.categories[category]}
                </SidebarGroupLabel>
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
            <ThemeToggle locale={locale} />
          </SidebarFooter>
        </Sidebar>
      }
      topbar={
        <div className="flex w-full items-center justify-between gap-4">
          <span className="font-mono text-xs text-ink-muted">
            {dict.shell.registryTag}
          </span>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-ink-secondary md:inline">
              {dict.shell.stackTag}
            </span>
            <LocaleToggle locale={locale} />
          </div>
        </div>
      }
    >
      <div className="mx-auto max-w-4xl">{children}</div>
    </DashboardShell>
  );
}
