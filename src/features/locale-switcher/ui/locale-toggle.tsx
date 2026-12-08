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

  const applyLocaleChange = (nextLocale: Locale) => {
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

  const handleOptionClick = (clickedLocale: Locale) => {
    if (clickedLocale === locale) {
      const isMobileViewport =
        typeof window !== "undefined" && window.innerWidth < 640;
      if (!isMobileViewport) return;

      const currentIndex = LOCALE_OPTIONS.findIndex(
        (opt) => opt.value === locale,
      );
      const nextOption =
        LOCALE_OPTIONS[(currentIndex + 1) % LOCALE_OPTIONS.length];
      applyLocaleChange(nextOption.value);
      return;
    }

    applyLocaleChange(clickedLocale);
  };

  return (
    <>
      <fieldset
        className={cn(
          "m-0 inline-flex h-8 min-w-0 items-center gap-0.5 rounded-control border border-border-default bg-canvas p-0.5",
          className,
        )}
      >
        <legend className="sr-only">{dict.shell.languageSelectorLabel}</legend>
        <IconLanguage
          className="mx-1.5 hidden size-3.5 text-ink-muted sm:inline-block"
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
              onClick={() => handleOptionClick(option.value)}
              className={cn(
                "h-6.5 items-center justify-center rounded-[calc(var(--radius-control)-2px)] px-2 font-mono text-[11px] font-semibold uppercase tracking-wide transition-colors cursor-pointer",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
                isActive
                  ? "inline-flex bg-accent-primary text-accent-primary-fg shadow-2xs"
                  : "hidden text-ink-secondary hover:bg-subtle hover:text-ink-primary sm:inline-flex",
              )}
            >
              {option.shortLabel}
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
