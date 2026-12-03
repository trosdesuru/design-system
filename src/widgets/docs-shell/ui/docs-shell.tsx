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
  CATEGORY_LABELS,
  getComponentsByCategory,
  type ComponentCategory,
} from "@/entities/component";
import { ThemeToggle } from "@/features/theme-switcher/ui/theme-toggle";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarItem,
  SidebarTrigger,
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

export function DocsShell({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const grouped = React.useMemo(() => getComponentsByCategory(), []);

  return (
    <DashboardShell
      sidebar={
        <Sidebar>
          <SidebarHeader>
            <Link
              href="/"
              className="flex items-center gap-2 font-semibold tracking-tight text-ink-primary"
            >
              <span className="inline-flex size-6 items-center justify-center rounded-control bg-accent-primary font-mono text-xs text-accent-primary-fg">
                DS
              </span>
              <span>trosdesuru</span>
            </Link>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Fundamentos</SidebarGroupLabel>
              <SidebarItem
                asChild
                icon={<IconHome className="size-4" />}
                active={pathname === "/"}
              >
                <Link href="/">Introducción</Link>
              </SidebarItem>
              <SidebarItem
                asChild
                icon={<IconPalette className="size-4" />}
                active={pathname === "/tokens"}
              >
                <Link href="/tokens">Design Tokens</Link>
              </SidebarItem>
            </SidebarGroup>

            {ORDERED_CATEGORIES.map((category) => (
              <SidebarGroup key={category}>
                <SidebarGroupLabel>
                  {CATEGORY_LABELS[category]}
                </SidebarGroupLabel>
                {grouped[category].map((item) => {
                  const href = `/components/${item.slug}`;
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
            <ThemeToggle />
          </SidebarFooter>
        </Sidebar>
      }
      topbar={
        <div className="flex w-full items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <SidebarTrigger />
            <span className="font-mono text-xs text-ink-muted">
              @mi-ds · Registry v0.1
            </span>
          </div>
          <span className="hidden text-xs text-ink-secondary sm:inline">
            Tailwind CSS v4 · React 19 · Next.js 16
          </span>
        </div>
      }
    >
      <div className="mx-auto max-w-4xl">{children}</div>
    </DashboardShell>
  );
}
