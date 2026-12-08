"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CommandSearchDialog } from "@/features/command-search";
import { LocaleToggle } from "@/features/locale-switcher/ui/locale-toggle";
import { ThemeToggle } from "@/features/theme-switcher/ui/theme-toggle";
import { SITE_CONFIG } from "@/shared/config/env";
import { getDictionary, localizePath, type Locale } from "@/shared/i18n";
import { FloatingNavLinks } from "./floating-nav-links";

export interface LandingNavbarProps {
  locale: Locale;
}

export function LandingNavbar({ locale }: Readonly<LandingNavbarProps>) {
  const dict = getDictionary(locale);
  const pathname = usePathname() ?? `/${locale}`;
  const homeHref = localizePath(locale, "/");

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="flex w-full min-w-0 items-center justify-between gap-2 rounded-full border border-border-default/80 bg-surface/85 px-3 py-1.5 shadow-xs backdrop-blur-md sm:px-4">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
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
            <span className="truncate text-sm font-semibold">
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
    </header>
  );
}
