"use client";

import * as React from "react";
import { IconSearch } from "@tabler/icons-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/registry/organisms/dialog/dialog";
import { Input } from "@/registry/atoms/input/input";
import { cn } from "@/registry/lib/cn";
import type { Locale } from "@/shared/i18n/config";
import {
  buildCommandSearchIndex,
  type SearchItemGroup,
} from "../model/search-index";
import { useCommandSearch } from "../model/use-command-search";

export interface CommandSearchCopy {
  triggerLabel: string;
  dialogTitle: string;
  dialogDescription: string;
  placeholder: string;
  emptyState: string;
  resultsAnnouncement: string;
  groups: Record<SearchItemGroup, string>;
  pages: {
    homeTitle: string;
    homeSubtitle: string;
    tokensTitle: string;
    tokensSubtitle: string;
    tokenBadge: string;
  };
}

export interface CommandSearchDialogProps {
  locale: Locale;
  copy: CommandSearchCopy;
}

export function CommandSearchDialog({
  locale,
  copy,
}: CommandSearchDialogProps) {
  const items = React.useMemo(
    () => buildCommandSearchIndex(locale, copy.pages),
    [locale, copy.pages],
  );

  const {
    open,
    query,
    setQuery,
    activeIndex,
    setActiveIndex,
    results,
    handleOpenChange,
    handleSelectItem,
    handleInputKeyDown,
  } = useCommandSearch(items);

  const announcement = copy.resultsAnnouncement.replace(
    "{count}",
    String(results.length),
  );

  return (
    <>
      <button
        type="button"
        onClick={() => handleOpenChange(true)}
        aria-label={copy.triggerLabel}
        className="inline-flex size-8 items-center justify-center rounded-control border border-border-default bg-surface text-xs text-ink-secondary transition-colors hover:border-border-strong hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring sm:h-control-sm sm:w-auto sm:gap-2 sm:px-2.5"
      >
        <IconSearch className="size-3.5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{copy.triggerLabel}</span>
        <kbd className="hidden rounded border border-border-default bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-muted sm:inline">
          ⌘K
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-w-lg gap-3 p-4">
          <DialogHeader>
            <DialogTitle>{copy.dialogTitle}</DialogTitle>
            <DialogDescription>{copy.dialogDescription}</DialogDescription>
          </DialogHeader>

          <div className="relative">
            <IconSearch
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={copy.placeholder}
              aria-label={copy.placeholder}
              autoFocus
              className="pl-9"
            />
          </div>

          <div role="status" aria-live="polite" className="sr-only">
            {announcement}
          </div>

          {results.length === 0 ? (
            <p className="py-8 text-center text-sm text-ink-muted">
              {copy.emptyState}
            </p>
          ) : (
            <ul
              role="listbox"
              aria-label={copy.dialogTitle}
              className="max-h-72 space-y-1 overflow-y-auto pr-1"
            >
              {results.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.id} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelectItem(item)}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 rounded-control px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
                        isActive
                          ? "bg-subtle text-ink-primary"
                          : "text-ink-secondary hover:bg-subtle/60 hover:text-ink-primary",
                      )}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ink-primary">
                          {item.title}
                        </p>
                        <p className="truncate text-xs text-ink-muted">
                          {item.subtitle}
                        </p>
                      </div>
                      <span className="shrink-0 rounded border border-border-default bg-canvas px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-ink-muted">
                        {copy.groups[item.group]}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
