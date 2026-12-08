"use client";

import { usePathname } from "next/navigation";
import { CommandSearchDialog } from "@/features/command-search";
import { LocaleToggle } from "@/features/locale-switcher/ui/locale-toggle";
import { ThemeToggle } from "@/features/theme-switcher/ui/theme-toggle";
import { getDictionary, type Locale } from "@/shared/i18n";
import { StackIconStrip } from "@/shared/ui/stack-icons/stack-icons";
import { FloatingNavLinks } from "./floating-nav-links";

export interface DocsTopbarProps {
  locale: Locale;
}

export function DocsTopbar({ locale }: Readonly<DocsTopbarProps>) {
  const dict = getDictionary(locale);
  const pathname = usePathname() ?? `/${locale}`;

  return (
    <div className="flex w-full min-w-0 items-center justify-between gap-2 rounded-full border border-border-default/80 bg-surface/85 px-2.5 py-1 shadow-xs backdrop-blur-md sm:px-3.5">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <FloatingNavLinks locale={locale} pathname={pathname} />
        <div className="min-w-0 max-w-full">
          <CommandSearchDialog locale={locale} copy={dict.search} />
        </div>
        <StackIconStrip
          ariaLabel={dict.shell.stackAriaLabel}
          compact
          className="hidden xl:flex"
        />
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <LocaleToggle locale={locale} />
        <span aria-hidden="true" className="h-4 w-px bg-border-default" />
        <ThemeToggle locale={locale} />
      </div>
    </div>
  );
}
