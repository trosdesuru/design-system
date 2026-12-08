"use client";

import * as React from "react";
import { IconX } from "@tabler/icons-react";
import { Button } from "@/registry/atoms/button/button";
import { cn } from "@/registry/lib/cn";
import { useSidebar } from "./sidebar-context";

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
        "px-2.5 pb-1 text-xs font-semibold uppercase tracking-wider text-ink-secondary/60",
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
