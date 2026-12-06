"use client";

import * as React from "react";
import { IconDeviceDesktop, IconMoon, IconSun } from "@tabler/icons-react";
import { cn } from "@/registry/lib/cn";
import {
  DEFAULT_LOCALE,
  formatMessage,
  getDictionary,
  type Locale,
} from "@/shared/i18n";
import { telemetry } from "@/shared/lib/telemetry";

export type ThemeMode = "light" | "dark" | "system";

const STORAGE_KEY = "ds-theme";
const THEME_EVENT = "ds-theme-change";

const THEME_ICONS: Record<
  ThemeMode,
  React.ComponentType<{ className?: string }>
> = {
  light: IconSun,
  dark: IconMoon,
  system: IconDeviceDesktop,
};

function isThemeMode(value: string | null): value is ThemeMode {
  return value === "light" || value === "dark" || value === "system";
}

function getStoredTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isThemeMode(saved) ? saved : "system";
  } catch (error) {
    telemetry.warn("No se pudo leer la preferencia de tema en localStorage", {
      component: "ThemeToggle",
      action: "localStorage.getItem",
      metadata: { storageKey: STORAGE_KEY },
      error,
    });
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

export interface ThemeToggleProps {
  locale?: Locale;
  className?: string;
}

export function ThemeToggle({
  locale = DEFAULT_LOCALE,
  className,
}: Readonly<ThemeToggleProps>) {
  const theme = React.useSyncExternalStore(
    subscribeTheme,
    getStoredTheme,
    getServerThemeSnapshot,
  );
  const [announcement, setAnnouncement] = React.useState("");
  const dict = getDictionary(locale).themeToggle;

  const options: readonly { value: ThemeMode; label: string }[] = [
    { value: "light", label: dict.light },
    { value: "dark", label: dict.dark },
    { value: "system", label: dict.system },
  ];

  const handleSelect = (nextTheme: ThemeMode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch (error) {
      telemetry.warn(
        "No se pudo persistir la preferencia de tema en localStorage",
        {
          component: "ThemeToggle",
          action: "localStorage.setItem",
          metadata: { storageKey: STORAGE_KEY, nextTheme },
          error,
        },
      );
    }

    applyTheme(nextTheme);
    window.dispatchEvent(new Event(THEME_EVENT));

    const matchedOption = options.find((opt) => opt.value === nextTheme);
    if (matchedOption) {
      setAnnouncement(
        formatMessage(dict.announcedChanged, { theme: matchedOption.label }),
      );
    }
  };

  return (
    <>
      <fieldset
        className={cn(
          "m-0 inline-flex h-8 min-w-0 items-center gap-0.5 rounded-control border border-border-default bg-canvas p-0.5",
          className,
        )}
      >
        <legend className="sr-only">{dict.groupLabel}</legend>
        {options.map(({ value, label }) => {
          const isActive = theme === value;
          const Icon = THEME_ICONS[value];
          return (
            <button
              key={value}
              type="button"
              aria-pressed={isActive}
              aria-label={label}
              title={label}
              onClick={() => handleSelect(value)}
              className={cn(
                "inline-flex size-6.5 items-center justify-center rounded-[calc(var(--radius-control)-2px)] text-xs font-medium transition-colors cursor-pointer",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
                isActive
                  ? "bg-accent-primary text-accent-primary-fg shadow-2xs"
                  : "text-ink-secondary hover:bg-subtle hover:text-ink-primary",
              )}
            >
              <Icon className="size-3.5" aria-hidden="true" />
              <span className="sr-only">{label}</span>
            </button>
          );
        })}
      </fieldset>

      <span
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {announcement}
      </span>
    </>
  );
}
