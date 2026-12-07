"use client";

import * as React from "react";
import {
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconMenu2,
  IconX,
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
          "lg:static lg:h-full lg:translate-x-0",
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

export function SidebarHeader({
  className,
  children,
  ...props
}: Readonly<React.HTMLAttributes<HTMLDivElement>>) {
  const { isCollapsed, setIsMobileOpen, labels } = useSidebar();

  return (
    <div
      data-slot="sidebar-header"
      className={cn(
        "flex h-14 shrink-0 items-center justify-between border-b border-border-default px-4",
        isCollapsed && "lg:justify-center lg:px-2",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "flex min-w-0 items-center gap-2.5 overflow-hidden",
          isCollapsed && "lg:justify-center",
        )}
      >
        {children}
      </div>

      <Button
        variant="ghost"
        size="icon"
        aria-label={labels.closeSidebarLabel}
        onClick={() => setIsMobileOpen(false)}
        className="shrink-0 lg:hidden"
      >
        <IconX className="size-4" />
      </Button>
    </div>
  );
}

export function SidebarContent({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      data-slot="sidebar-content"
      className={cn(
        "min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-y-contain p-3",
        className,
      )}
      {...props}
    />
  );
}

export function SidebarGroup({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      data-slot="sidebar-group"
      className={cn("space-y-1", className)}
      {...props}
    />
  );
}

export function SidebarGroupLabel({
  className,
  children,
  ...props
}: Readonly<React.HTMLAttributes<HTMLParagraphElement>>) {
  const { isCollapsed } = useSidebar();

  if (isCollapsed) {
    return <div className="my-2 hidden h-px bg-border-default lg:block" />;
  }

  return (
    <p
      data-slot="sidebar-group-label"
      className={cn(
        "px-2.5 pb-1 text-xs font-semibold uppercase tracking-wider text-ink-muted",
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
}

export function SidebarFooter({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn("shrink-0 border-t border-border-default p-3", className)}
      {...props}
    />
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
