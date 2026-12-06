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
  mainClassName?: string;
  className?: string;
  children: React.ReactNode;
}

export function DashboardShell({
  sidebar,
  topbar,
  defaultCollapsed = false,
  sidebarLabels,
  mainClassName,
  className,
  children,
}: Readonly<DashboardShellProps>) {
  return (
    <SidebarProvider defaultCollapsed={defaultCollapsed} labels={sidebarLabels}>
      <div
        data-slot="dashboard-shell"
        className={cn(
          "flex h-dvh w-full overflow-hidden bg-canvas text-ink-primary",
          className,
        )}
      >
        {sidebar}
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <header
            data-slot="dashboard-topbar"
            className="flex h-14 shrink-0 items-center gap-3 border-b border-border-default bg-surface/95 px-4 backdrop-blur-xs sm:px-6"
          >
            <SidebarTrigger />
            {topbar ? (
              <div className="flex min-w-0 flex-1 items-center justify-between gap-4">
                {topbar}
              </div>
            ) : null}
          </header>
          <main
            id="main-content"
            data-slot="dashboard-main"
            tabIndex={-1}
            className={cn(
              "min-h-0 flex-1 overflow-y-auto overscroll-y-contain px-4 py-6 focus:outline-none sm:px-8 sm:py-8",
              mainClassName,
            )}
          >
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
