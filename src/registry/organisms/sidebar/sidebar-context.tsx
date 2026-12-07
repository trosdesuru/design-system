"use client";

import * as React from "react";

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
