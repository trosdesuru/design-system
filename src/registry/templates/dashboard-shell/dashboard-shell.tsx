"use client";

import * as React from "react";
import { cn } from "@/registry/lib/cn";
import {
  SidebarProvider,
  SidebarTrigger,
  type SidebarLabels,
} from "@/registry/organisms/sidebar/sidebar";

export interface DashboardShellProps {
  sidebar: React.ReactNode;
  topbar?: React.ReactNode;
  defaultCollapsed?: boolean;
  sidebarLabels?: SidebarLabels;
  className?: string;
  children: React.ReactNode;
}

export function DashboardShell({
  sidebar,
  topbar,
  defaultCollapsed = false,
  sidebarLabels,
  className,
  children,
}: Readonly<DashboardShellProps>) {
  return (
    <SidebarProvider defaultCollapsed={defaultCollapsed} labels={sidebarLabels}>
      <div
        data-slot="dashboard-shell"
        className="flex min-h-screen bg-canvas text-ink-primary"
      >
        {sidebar}

        <div className="flex min-w-0 flex-1 flex-col">
          <header
            data-slot="dashboard-topbar"
            className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-border-default bg-canvas/85 px-4 backdrop-blur-sm lg:px-8"
          >
            <SidebarTrigger />
            <div className="flex flex-1 items-center justify-between gap-4">
              {topbar}
            </div>
          </header>

          <main
            data-slot="dashboard-main"
            className={cn(
              "mx-auto w-full max-w-7xl flex-1 p-4 md:p-8",
              className,
            )}
          >
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
