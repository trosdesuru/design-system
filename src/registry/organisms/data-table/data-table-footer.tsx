import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { Button } from "@/registry/atoms/button/button";
import type { DataTableLabels } from "./data-table.types";

export interface DataTableFooterProps {
  visibleCount: number;
  totalCount: number;
  safePage: number;
  totalPages: number;
  labels: Required<DataTableLabels>;
  onPreviousPage: () => void;
  onNextPage: () => void;
}

export function DataTableFooter({
  visibleCount,
  totalCount,
  safePage,
  totalPages,
  labels,
  onPreviousPage,
  onNextPage,
}: Readonly<DataTableFooterProps>) {
  return (
    <div
      data-slot="data-table-footer"
      className="flex flex-col gap-2.5 border-t border-border-default bg-surface px-3.5 py-3 text-xs text-ink-secondary sm:flex-row sm:items-center sm:justify-between sm:px-4"
    >
      <span aria-live="polite" aria-atomic="true">
        {labels.showing}{" "}
        <strong className="font-medium text-ink-primary">{visibleCount}</strong>{" "}
        {labels.of}{" "}
        <strong className="font-medium text-ink-primary">{totalCount}</strong>{" "}
        {labels.records}
      </span>

      <div className="flex items-center justify-between gap-2 sm:justify-end">
        <span>
          {labels.pageLabel} {safePage} {labels.of} {totalPages}
        </span>
        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="icon"
            aria-label={labels.previousPageLabel}
            disabled={safePage <= 1}
            onClick={onPreviousPage}
            className="h-8 w-8"
          >
            <IconChevronLeft className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={labels.nextPageLabel}
            disabled={safePage >= totalPages}
            onClick={onNextPage}
            className="h-8 w-8"
          >
            <IconChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
