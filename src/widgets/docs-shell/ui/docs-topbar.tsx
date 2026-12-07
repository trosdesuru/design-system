"use client";

import { CommandSearchDialog } from "@/features/command-search";
import { LocaleToggle } from "@/features/locale-switcher/ui/locale-toggle";
import { ThemeToggle } from "@/features/theme-switcher/ui/theme-toggle";
import { getDictionary, type Locale } from "@/shared/i18n";
import { StackIconStrip } from "@/shared/ui/stack-icons/stack-icons";

export interface DocsTopbarProps {
  locale: Locale;
}

export function DocsTopbar({ locale }: Readonly<DocsTopbarProps>) {
  const dict = getDictionary(locale);

  return (
    <div className="flex w-full min-w-0 items-center justify-between gap-1.5 sm:gap-3">
      <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
        <span className="hidden shrink-0 truncate rounded-control border border-border-default bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-secondary sm:inline-flex">
          {dict.shell.registryTag}
        </span>
        <div className="min-w-0 max-w-full">
          <CommandSearchDialog locale={locale} copy={dict.search} />
        </div>
        <StackIconStrip
          ariaLabel={dict.shell.stackAriaLabel}
          compact
          className="hidden md:flex"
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
