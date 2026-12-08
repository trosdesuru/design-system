"use client";

import * as React from "react";
import { cn } from "@/registry/lib/cn";
import { useSidebar } from "./sidebar-context";

export interface SidebarItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode;
  active?: boolean;
  badge?: React.ReactNode;
  asChild?: boolean;
}

interface SidebarChildElementProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  "data-slot"?: string;
  "data-active"?: boolean;
  "aria-current"?: React.AriaAttributes["aria-current"];
}

function SidebarItemContent({
  icon,
  badge,
  isCollapsed,
  children,
}: Readonly<{
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  isCollapsed: boolean;
  children: React.ReactNode;
}>) {
  return (
    <>
      {icon && (
        <span
          data-slot="sidebar-item-icon"
          aria-hidden="true"
          className="size-4 shrink-0"
        >
          {icon}
        </span>
      )}
      <span
        data-slot="sidebar-item-label"
        className={cn("flex-1 truncate text-left", isCollapsed && "lg:sr-only")}
      >
        {children}
      </span>
      {badge && !isCollapsed && (
        <span data-slot="sidebar-item-badge" className="shrink-0">
          {badge}
        </span>
      )}
    </>
  );
}

export function SidebarItem({
  icon,
  active = false,
  badge,
  asChild = false,
  className,
  children,
  ...props
}: Readonly<SidebarItemProps>) {
  const { isCollapsed, setIsMobileOpen } = useSidebar();

  const itemClasses = cn(
    "group flex w-full cursor-pointer items-center gap-3 rounded-control px-2.5 py-2 text-xs font-medium transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
    active
      ? "bg-accent-primary/90 text-accent-primary-fg/80"
      : "text-ink-primary/70 hover:bg-subtle hover:text-ink-primary",
    isCollapsed && "lg:justify-center lg:px-0",
    className,
  );

  if (asChild && React.isValidElement<SidebarChildElementProps>(children)) {
    const childOnClick = children.props.onClick;
    const itemOnClick = props.onClick as
      | React.MouseEventHandler<HTMLElement>
      | undefined;
    const childText =
      typeof children.props.children === "string"
        ? children.props.children
        : undefined;

    return React.cloneElement(children, {
      "data-slot": "sidebar-item",
      "data-active": active,
      "aria-current":
        children.props["aria-current"] ??
        props["aria-current"] ??
        (active ? "page" : undefined),
      title:
        children.props.title ??
        props.title ??
        (isCollapsed ? childText : undefined),
      className: cn(itemClasses, children.props.className),
      onClick: (event: React.MouseEvent<HTMLElement>) => {
        childOnClick?.(event);
        itemOnClick?.(event);
        if (!event.defaultPrevented) {
          setIsMobileOpen(false);
        }
      },
      children: (
        <SidebarItemContent icon={icon} badge={badge} isCollapsed={isCollapsed}>
          {children.props.children}
        </SidebarItemContent>
      ),
    });
  }

  const labelText = typeof children === "string" ? children : undefined;

  return (
    <button
      type="button"
      data-slot="sidebar-item"
      data-active={active}
      aria-current={props["aria-current"] ?? (active ? "page" : undefined)}
      title={props.title ?? (isCollapsed ? labelText : undefined)}
      onClick={(event) => {
        setIsMobileOpen(false);
        props.onClick?.(event);
      }}
      className={itemClasses}
      {...props}
    >
      <SidebarItemContent icon={icon} badge={badge} isCollapsed={isCollapsed}>
        {children}
      </SidebarItemContent>
    </button>
  );
}
