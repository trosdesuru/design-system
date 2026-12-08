"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CommandSearchDialog } from "@/features/command-search";
import { LocaleToggle } from "@/features/locale-switcher/ui/locale-toggle";
import { ThemeToggle } from "@/features/theme-switcher/ui/theme-toggle";
import { SITE_CONFIG } from "@/shared/config/env";
import { getDictionary, localizePath, type Locale } from "@/shared/i18n";
import { FloatingNavLinks } from "./floating-nav-links";

export interface AppNavbarProps {
  locale: Locale;
  leadingSlot?: React.ReactNode;
}

export function AppNavbar({
  locale,
  leadingSlot,
}: Readonly<AppNavbarProps>) {
  const dict = getDictionary(locale);
  const pathname = usePathname() ?? `/${locale}`;
  const homeHref = localizePath(locale, "/");

  return (
    <div className="pointer-events-auto flex w-full min-w-0 items-center justify-between gap-2 rounded-full border border-border-default/80 bg-surface/10 px-2.5 py-1.5 shadow-sm ring-1 ring-inset ring-ink-primary/5 backdrop-blur-sm sm:px-4">
      <div className="flex min-w-0 items-center gap-2 sm:gap-4">
        {leadingSlot}

        <Link
          href={homeHref}
          aria-label={SITE_CONFIG.name}
          className="flex shrink-0 items-center gap-2 rounded-full font-semibold tracking-tight text-ink-primary transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SITE_CONFIG.brandLogoPath}
            alt=""
            width={24}
            height={24}
            aria-hidden="true"
            className="size-6 shrink-0 rounded-control"
          />
          <span className="hidden truncate text-sm font-semibold sm:inline">
            {SITE_CONFIG.name}
          </span>
        </Link>

        <FloatingNavLinks locale={locale} pathname={pathname} />
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <CommandSearchDialog locale={locale} copy={dict.search} />
        <LocaleToggle locale={locale} />
        <span aria-hidden="true" className="h-4 w-px bg-border-default" />
        <ThemeToggle locale={locale} />
      </div>
    </div>
  );
}