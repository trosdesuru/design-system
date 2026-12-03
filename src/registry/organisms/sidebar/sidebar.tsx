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

interface SidebarContextValue {
  isCollapsed: boolean;
  setIsCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  isMobileOpen: boolean;
  setIsMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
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
  children: React.ReactNode;
}

export function SidebarProvider({
  defaultCollapsed = false,
  children,
}: Readonly<SidebarProviderProps>) {
  const [isCollapsed, setIsCollapsed] = React.useState(defaultCollapsed);
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);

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
    () => ({ isCollapsed, setIsCollapsed, isMobileOpen, setIsMobileOpen }),
    [isCollapsed, isMobileOpen],
  );

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
}

export function Sidebar({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const { isCollapsed, isMobileOpen, setIsMobileOpen } = useSidebar();

  return (
    <>
      {/* Backdrop accesible en móvil */}
      {isMobileOpen && (
        <button
          type="button"
          aria-label="Cerrar menú de navegación"
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-40 bg-neutral-950/50 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        data-slot="sidebar"
        data-collapsed={isCollapsed}
        data-mobile-open={isMobileOpen}
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border-default bg-surface text-ink-primary transition-all duration-200",
          "lg:static lg:translate-x-0",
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
}: React.HTMLAttributes<HTMLDivElement>) {
  const { isCollapsed, setIsMobileOpen } = useSidebar();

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
          "flex items-center gap-2.5 overflow-hidden",
          isCollapsed && "lg:justify-center",
        )}
      >
        {children}
      </div>

      <Button
        variant="ghost"
        size="icon"
        aria-label="Cerrar barra lateral"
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
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="sidebar-content"
      className={cn("flex-1 space-y-6 overflow-y-auto p-3", className)}
      {...props}
    />
  );
}

export function SidebarGroup({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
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
}: React.HTMLAttributes<HTMLParagraphElement>) {
  const { isCollapsed } = useSidebar();

  if (isCollapsed) {
    return <div className="my-2 h-px bg-border-default hidden lg:block" />;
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
    active
      ? "bg-accent-primary text-accent-primary-fg"
      : "text-ink-secondary hover:bg-subtle hover:text-ink-primary",
    isCollapsed && "lg:justify-center lg:px-0",
    className,
  );

  const innerContent = (
    <>
      {icon && (
        <span data-slot="sidebar-item-icon" className="shrink-0 size-4">
          {icon}
        </span>
      )}
      <span
        data-slot="sidebar-item-label"
        className={cn("flex-1 truncate text-left", isCollapsed && "lg:hidden")}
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

  if (asChild && React.isValidElement<SidebarChildElementProps>(children)) {
    const childOnClick = children.props.onClick;
    const itemOnClick = props.onClick as
      | React.MouseEventHandler<HTMLElement>
      | undefined;

    return React.cloneElement(children, {
      "data-slot": "sidebar-item",
      "data-active": active,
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
            <span data-slot="sidebar-item-icon" className="shrink-0 size-4">
              {icon}
            </span>
          )}
          <span
            data-slot="sidebar-item-label"
            className={cn(
              "flex-1 truncate text-left",
              isCollapsed && "lg:hidden",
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

  return (
    <button
      type="button"
      data-slot="sidebar-item"
      data-active={active}
      onClick={(e) => {
        setIsMobileOpen(false);
        props.onClick?.(e);
      }}
      className={itemClasses}
      {...props}
    >
      {innerContent}
    </button>
  );
}

export function SidebarFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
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
  const { isCollapsed, setIsCollapsed, setIsMobileOpen } = useSidebar();

  return (
    <>
      {/* Botón móvil: abre drawer */}
      <Button
        variant="ghost"
        size="icon"
        aria-label="Abrir menú lateral"
        onClick={() => setIsMobileOpen(true)}
        className={cn("lg:hidden", className)}
      >
        <IconMenu2 className="size-4" />
      </Button>

      {/* Botón escritorio: colapsa/expande */}
      <Button
        variant="ghost"
        size="icon"
        aria-label={
          isCollapsed ? "Expandir barra lateral" : "Colapsar barra lateral"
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
