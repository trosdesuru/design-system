"use client";

import Link from "next/link";
import { cn } from "@/registry/lib/cn";
import { getDictionary, localizePath, type Locale } from "@/shared/i18n";

export interface FloatingNavLinksProps {
  locale: Locale;
  pathname: string;
}

export function FloatingNavLinks({
  locale,
  pathname,
}: Readonly<FloatingNavLinksProps>) {
  const dict = getDictionary(locale);

  const items = [
    {
      label: dict.shell.navHome,
      href: localizePath(locale, "/"),
      active: pathname === localizePath(locale, "/"),
    },
    {
      label: dict.shell.navIntro,
      href: localizePath(locale, "/introduction"),
      active: pathname === localizePath(locale, "/introduction"),
    },
    {
      label: dict.shell.navTokens,
      href: localizePath(locale, "/tokens"),
      active: pathname === localizePath(locale, "/tokens"),
    },
    {
      label: dict.shell.navComponents,
      href: localizePath(locale, "/components/button"),
      active: pathname.startsWith(localizePath(locale, "/components")),
    },
  ];

  return (
    <nav
      aria-label={dict.shell.navFundamentals}
      className="hidden items-center gap-1 lg:flex"
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.active ? "page" : undefined}
          className={cn(
            "rounded-full px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
            item.active
              ? "bg-accent-primary/90 text-accent-primary-fg/80"
              : "text-ink-secondary hover:bg-subtle hover:text-ink-primary",
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}