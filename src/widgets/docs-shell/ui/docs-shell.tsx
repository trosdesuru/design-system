"use client";

import { CommandSearchDialog } from "@/features/command-search";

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
import { StackIconStrip } from "@/shared/ui/stack-icons/stack-icons";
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
            <DocsBrandFooter href={homeHref} />
          </SidebarFooter>
        </Sidebar>
      }
      topbar={
        <div className="flex w-full min-w-0 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="truncate rounded-control border border-border-default bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-secondary">
              {dict.shell.registryTag}
            </span>
            <CommandSearchDialog locale={locale} copy={dict.search} />
            <StackIconStrip
              ariaLabel={dict.shell.stackAriaLabel}
              compact
              className="hidden md:flex"
            />
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <LocaleToggle locale={locale} />
            <span aria-hidden="true" className="h-4 w-px bg-border-default" />
            <ThemeToggle locale={locale} />
          </div>
        </div>
      }
    >
      <div className="mx-auto flex min-h-full max-w-4xl flex-col justify-between gap-12">
        <div>{children}</div>

        <footer
          data-slot="docs-footer"
          className="border-t border-border-default pt-6 pb-2"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SITE_CONFIG.brandLogoPath}
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                  className="size-5 shrink-0 rounded-xs"
                />
                <span className="text-sm font-semibold tracking-tight text-ink-primary">
                  {SITE_CONFIG.name}
                </span>
                <span className="font-mono text-xs text-ink-muted">
                  · {SITE_CONFIG.domain}
                </span>
              </div>
              <p className="text-xs text-ink-secondary">
                {dict.shell.footerTagline}
              </p>
            </div>

            <div className="flex flex-col items-start gap-1.5 sm:items-end">
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                {dict.shell.footerBuiltWith}
              </span>
              <StackIconStrip ariaLabel={dict.shell.stackAriaLabel} />
            </div>
          </div>
        </footer>
      </div>
    </DashboardShell>
  );
}
