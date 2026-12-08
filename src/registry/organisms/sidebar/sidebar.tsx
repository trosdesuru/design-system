"use client";

import * as React from "react";
import {
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconMenu2,
} from "@tabler/icons-react";
import { Button } from "@/registry/atoms/button/button";
import { cn } from "@/registry/lib/cn";
import { useSidebar } from "./sidebar-context";

export {
  SidebarProvider,
  useSidebar,
  type SidebarLabels,
  type SidebarProviderProps,
} from "./sidebar-context";
export { SidebarItem, type SidebarItemProps } from "./sidebar-item";
export {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
} from "./sidebar-sections";

export function Sidebar({
  className,
  children,
  "aria-label": ariaLabel,
  ...props
}: Readonly<React.HTMLAttributes<HTMLElement>>) {
  const { isCollapsed, isMobileOpen, setIsMobileOpen, labels } = useSidebar();

  return (
    <>
      {isMobileOpen && (
        <button
          type="button"
          tabIndex={-1}
          aria-label={labels.closeNavigationLabel}
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-40 bg-ink-primary/50 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        data-slot="sidebar"
        data-collapsed={isCollapsed}
        data-mobile-open={isMobileOpen}
        aria-label={ariaLabel ?? labels.navigationLabel}
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex shrink-0 flex-col overflow-hidden border-r border-border-default bg-surface text-ink-primary transition-all duration-200",
          "lg:static lg:z-30 lg:h-full lg:translate-x-0",
          isMobileOpen ? "translate-x-0" : "-translate-x-full",
          isCollapsed ? "lg:w-16" : "w-64 max-w-[calc(100vw-3rem)]",
          className,
        )}
        {...props}
      >
        {children}
      </aside>
    </>
  );
}

export function SidebarTrigger({
  className,
}: Readonly<{ className?: string }>) {
  const { isCollapsed, setIsCollapsed, setIsMobileOpen, labels } = useSidebar();

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label={labels.openSidebarLabel}
        onClick={() => setIsMobileOpen(true)}
        className={cn("lg:hidden", className)}
      >
        <IconMenu2 className="size-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        aria-label={
          isCollapsed ? labels.expandSidebarLabel : labels.collapseSidebarLabel
        }
        onClick={() => setIsCollapsed((prev) => !prev)}
        className={cn("hidden lg:inline-flex", className)}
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
