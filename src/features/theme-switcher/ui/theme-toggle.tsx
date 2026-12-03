"use client";

import * as React from "react";
import { IconDeviceDesktop, IconMoon, IconSun } from "@tabler/icons-react";
import { cn } from "@/registry/lib/cn";

export type ThemeMode = "light" | "dark" | "system";

const STORAGE_KEY = "ds-theme";
const THEME_EVENT = "ds-theme-change";

const THEME_OPTIONS: readonly {
  value: ThemeMode;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { value: "light", label: "Claro", Icon: IconSun },
  { value: "dark", label: "Oscuro", Icon: IconMoon },
  { value: "system", label: "Sistema", Icon: IconDeviceDesktop },
];

function isThemeMode(value: string | null): value is ThemeMode {
  return value === "light" || value === "dark" || value === "system";
}

function getStoredTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isThemeMode(saved) ? saved : "system";
  } catch {
    return "system";
  }
}

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  const systemPrefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches;
  const shouldUseDark =
    mode === "dark" || (mode === "system" && systemPrefersDark);

  root.classList.toggle("dark", shouldUseDark);
}

function subscribeTheme(onStoreChange: () => void): () => void {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const handleMediaChange = () => {
    if (getStoredTheme() === "system") {
      applyTheme("system");
    }
    onStoreChange();
  };

  const handleStorageChange = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      applyTheme(getStoredTheme());
      onStoreChange();
    }
  };

  const handleLocalThemeEvent = () => {
    onStoreChange();
  };

  mediaQuery.addEventListener("change", handleMediaChange);
  window.addEventListener("storage", handleStorageChange);
  window.addEventListener(THEME_EVENT, handleLocalThemeEvent);

  return () => {
    mediaQuery.removeEventListener("change", handleMediaChange);
    window.removeEventListener("storage", handleStorageChange);
    window.removeEventListener(THEME_EVENT, handleLocalThemeEvent);
  };
}

function getServerThemeSnapshot(): ThemeMode | null {
  return null;
}

export function ThemeToggle() {
  const theme = React.useSyncExternalStore(
    subscribeTheme,
    getStoredTheme,
    getServerThemeSnapshot,
  );

  const handleSelect = (nextTheme: ThemeMode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Ignorar si el almacenamiento está bloqueado
    }
    applyTheme(nextTheme);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <div
      role="group"
      aria-label="Seleccionar tema de color"
      className="grid grid-cols-3 gap-1 rounded-control border border-border-default bg-canvas p-1"
    >
      {THEME_OPTIONS.map(({ value, label, Icon }) => {
        const isActive = theme === value;
        return (
          <button
            key={value}
            type="button"
            aria-pressed={isActive}
            onClick={() => handleSelect(value)}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-[calc(var(--radius-control)-2px)] px-2 py-1 text-xs font-medium transition-colors cursor-pointer",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
              isActive
                ? "bg-accent-primary text-accent-primary-fg"
                : "text-ink-secondary hover:bg-subtle hover:text-ink-primary",
            )}
          >
            <Icon className="size-3.5" aria-hidden="true" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
