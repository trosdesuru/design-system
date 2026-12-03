"use client";

import * as React from "react";
import { IconSun, IconMoon, IconDeviceDesktop } from "@tabler/icons-react";
import { cn } from "@/registry/lib/cn";

export type ThemeMode = "light" | "dark" | "system";

const STORAGE_KEY = "ds-theme";

const THEME_OPTIONS: {
  value: ThemeMode;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { value: "light", label: "Claro", Icon: IconSun },
  { value: "dark", label: "Oscuro", Icon: IconMoon },
  { value: "system", label: "Sistema", Icon: IconDeviceDesktop },
];

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  const systemPrefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches;
  const shouldUseDark =
    mode === "dark" || (mode === "system" && systemPrefersDark);

  root.classList.toggle("dark", shouldUseDark);
}

export function ThemeToggle() {
  const [theme, setTheme] = React.useState<ThemeMode>("system");
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
    const initial: ThemeMode =
      saved === "light" || saved === "dark" || saved === "system"
        ? saved
        : "system";

    setTheme(initial);
    applyTheme(initial);
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (!mounted) return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = () => {
      if (theme === "system") {
        applyTheme("system");
      }
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    return () => mediaQuery.removeEventListener("change", handleSystemChange);
  }, [theme, mounted]);

  const handleSelect = (nextTheme: ThemeMode) => {
    setTheme(nextTheme);
    localStorage.setItem(STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
  };

  return (
    <div className="space-y-1.5">
      <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
        Apariencia
      </p>
      <div
        role="group"
        aria-label="Seleccionar tema de color"
        className="grid grid-cols-3 gap-1 rounded-control border border-border-default bg-canvas p-1"
      >
        {THEME_OPTIONS.map(({ value, label, Icon }) => {
          const isActive = mounted && theme === value;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleSelect(value)}
              className={cn(
                "flex flex-col items-center justify-center gap-1 rounded-[calc(var(--radius-control)-2px)] px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer",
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
    </div>
  );
}
