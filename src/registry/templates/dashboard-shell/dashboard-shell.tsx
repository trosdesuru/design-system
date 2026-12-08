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
  hideSidebarTrigger?: boolean;
  sidebarLabels?: SidebarLabels;
  mainClassName?: string;
  className?: string;
  children: React.ReactNode;
}

export function DashboardShell({
  sidebar,
  topbar,
  defaultCollapsed = false,
  hideSidebarTrigger = false,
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
          "relative flex h-dvh w-full flex-col overflow-hidden bg-canvas text-ink-primary",
          className,
        )}
      >
        <header
          data-slot="dashboard-topbar"
          className="pointer-events-none absolute inset-x-0 top-0 z-40 flex w-full items-center gap-3 bg-transparent px-4 pt-3 pb-2 sm:px-6"
        >
          {!hideSidebarTrigger && (
            <SidebarTrigger className="pointer-events-auto" />
          )}
          {topbar ? (
            <div className="pointer-events-auto flex min-w-0 flex-1 items-center justify-between gap-4">
              {topbar}
            </div>
          ) : null}
        </header>

        <div className="flex min-h-0 flex-1 overflow-hidden">
          {sidebar}
          <main
            id="main-content"
            data-slot="dashboard-main"
            tabIndex={-1}
            className={cn(
              "min-h-0 flex-1 overflow-y-auto overscroll-y-contain px-4 pt-20 pb-6 focus:outline-none sm:px-8 sm:pt-22 sm:pb-8",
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
