"use client";

import * as React from "react";
import {
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconMenu2,
  IconX,
} from "@tabler/icons-react";
import { cn } from "@/registry/lib/cn";
import { Button } from "@/registry/atoms/button/button";

export interface SidebarLabels {
  navigationLabel?: string;
  closeNavigationLabel?: string;
  closeSidebarLabel?: string;
  openSidebarLabel?: string;
  expandSidebarLabel?: string;
  collapseSidebarLabel?: string;
}

const DEFAULT_SIDEBAR_LABELS: Required<SidebarLabels> = {
  navigationLabel: "Navegación lateral",
  closeNavigationLabel: "Cerrar menú de navegación",
  closeSidebarLabel: "Cerrar barra lateral",
  openSidebarLabel: "Abrir menú lateral",
  expandSidebarLabel: "Expandir barra lateral",
  collapseSidebarLabel: "Colapsar barra lateral",
};

interface SidebarContextValue {
  isCollapsed: boolean;
  setIsCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  isMobileOpen: boolean;
  setIsMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
  labels: Required<SidebarLabels>;
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

export function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar debe usarse dentro de un <SidebarProvider />");
  }
  return context;
}

export interface SidebarProviderProps {
  defaultCollapsed?: boolean;
  labels?: SidebarLabels;
  children: React.ReactNode;
}

export function SidebarProvider({
  defaultCollapsed = false,
  labels,
  children,
}: Readonly<SidebarProviderProps>) {
  const [isCollapsed, setIsCollapsed] = React.useState(defaultCollapsed);
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);

  const mergedLabels = React.useMemo(
    () => ({ ...DEFAULT_SIDEBAR_LABELS, ...labels }),
    [labels],
  );

  React.useEffect(() => {
    if (!isMobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileOpen]);

  const value = React.useMemo(
    () => ({
      isCollapsed,
      setIsCollapsed,
      isMobileOpen,
      setIsMobileOpen,
      labels: mergedLabels,
    }),
    [isCollapsed, isMobileOpen, mergedLabels],
  );

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
}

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
          isCollapsed ? "lg:w-16" : "w-64",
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
        className="lg:hidden"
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

export interface SidebarItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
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
    "group flex w-full items-center gap-3 rounded-control px-2.5 py-2 text-sm font-medium transition-colors cursor-pointer",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
    active
      ? "bg-accent-primary text-accent-primary-fg"
      : "text-ink-secondary hover:bg-subtle hover:text-ink-primary",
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
        <>
          {icon && (
            <span
              data-slot="sidebar-item-icon"
              aria-hidden="true"
              className="shrink-0 size-4"
            >
              {icon}
            </span>
          )}
          <span
            data-slot="sidebar-item-label"
            className={cn(
              "flex-1 truncate text-left",
              isCollapsed && "lg:sr-only",
            )}
          >
            {children.props.children}
          </span>
          {badge && !isCollapsed && (
            <span data-slot="sidebar-item-badge" className="shrink-0">
              {badge}
            </span>
          )}
        </>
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
      onClick={(e) => {
        setIsMobileOpen(false);
        props.onClick?.(e);
      }}
      className={itemClasses}
      {...props}
    >
      {icon && (
        <span
          data-slot="sidebar-item-icon"
          aria-hidden="true"
          className="shrink-0 size-4"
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
    </button>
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