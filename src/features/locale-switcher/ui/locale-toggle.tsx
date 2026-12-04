"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { IconLanguage } from "@tabler/icons-react";
import { cn } from "@/registry/lib/cn";
import {
  formatMessage,
  getDictionary,
  LOCALE_COOKIE_NAME,
  LOCALE_OPTIONS,
  switchLocaleInPathname,
  type Locale,
} from "@/shared/i18n";
import { telemetry } from "@/shared/lib/telemetry";

function persistClientLocale(nextLocale: Locale): void {
  try {
    document.cookie = `${LOCALE_COOKIE_NAME}=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
    document.documentElement.lang = nextLocale;
  } catch (error) {
    telemetry.warn("No se pudo persistir el idioma en cookie", {
      component: "LocaleToggle",
      action: "persistClientLocale",
      metadata: { nextLocale },
      error,
    });
  }
}

export interface LocaleToggleProps {
  locale: Locale;
  className?: string;
}

export function LocaleToggle({
  locale,
  className,
}: Readonly<LocaleToggleProps>) {
  const router = useRouter();
  const pathname = usePathname();
  const dict = getDictionary(locale);
  const [announcement, setAnnouncement] = React.useState("");

  React.useEffect(() => {
    persistClientLocale(locale);
  }, [locale]);

  const handleSelectLocale = (nextLocale: Locale) => {
    if (nextLocale === locale) return;

    persistClientLocale(nextLocale);

    const nextDict = getDictionary(nextLocale);
    const matchedOption = LOCALE_OPTIONS.find(
      (opt) => opt.value === nextLocale,
    );
    if (matchedOption) {
      setAnnouncement(
        formatMessage(nextDict.shell.languageAnnounced, {
          language: matchedOption.name,
        }),
      );
    }

    const targetPath = switchLocaleInPathname(pathname || "/", nextLocale);
    router.push(targetPath);
  };

  return (
    <>
      <div
        role="group"
        aria-label={dict.shell.languageSelectorLabel}
        className={cn(
          "inline-flex items-center gap-1 rounded-control border border-border-default bg-surface p-0.5",
          className,
        )}
      >
        <IconLanguage
          className="ml-1.5 size-3.5 text-ink-muted"
          aria-hidden="true"
        />
        {LOCALE_OPTIONS.map((option) => {
          const isActive = option.value === locale;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isActive}
              aria-label={option.name}
              onClick={() => handleSelectLocale(option.value)}
              className={cn(
                "rounded-[calc(var(--radius-control)-2px)] px-2 py-0.5 font-mono text-xs font-medium transition-colors cursor-pointer",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
                isActive
                  ? "bg-accent-primary text-accent-primary-fg"
                  : "text-ink-secondary hover:bg-subtle hover:text-ink-primary",
              )}
            >
              {option.shortLabel}
            </button>
          );
        })}
      </div>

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
