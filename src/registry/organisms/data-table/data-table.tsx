"use client";

import * as React from "react";
import {
  IconArrowUp,
  IconArrowDown,
  IconArrowsSort,
  IconChevronLeft,
  IconChevronRight,
  IconSearch,
} from "@tabler/icons-react";
import { cn } from "@/registry/lib/cn";
import { Input } from "@/registry/atoms/input/input";
import { Button } from "@/registry/atoms/button/button";

export interface ColumnDef<TData> {
  id: string;
  header: string;
  accessorKey?: keyof TData;
  cell?: (row: TData) => React.ReactNode;
  sortable?: boolean;
  align?: "left" | "center" | "right";
}

export interface DataTableLabels {
  searchPlaceholder?: string;
  emptyMessage?: string;
  showing?: string;
  of?: string;
  records?: string;
  pageLabel?: string;
  previousPageLabel?: string;
  nextPageLabel?: string;
}

const DEFAULT_DATA_TABLE_LABELS: Required<DataTableLabels> = {
  searchPlaceholder: "Buscar...",
  emptyMessage: "No se encontraron resultados.",
  showing: "Mostrando",
  of: "de",
  records: "registros",
  pageLabel: "Página",
  previousPageLabel: "Página anterior",
  nextPageLabel: "Página siguiente",
};

export interface DataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData>[];
  getRowId?: (row: TData, index: number) => string;
  searchKey?: keyof TData;
  searchPlaceholder?: string;
  toolbarActions?: React.ReactNode;
  pageSize?: number;
  isLoading?: boolean;
  emptyMessage?: string;
  labels?: DataTableLabels;
  onRowClick?: (row: TData) => void;
  className?: string;
}

type SortDirection = "asc" | "desc" | null;

function resolveRowKey<TData>(
  row: TData,
  index: number,
  page: number,
  getRowId?: (row: TData, index: number) => string,
): string {
  if (getRowId) {
    return getRowId(row, index);
  }
  if (typeof row === "object" && row !== null && "id" in row) {
    const candidateId = (row as { id: unknown }).id;
    if (typeof candidateId === "string" || typeof candidateId === "number") {
      return String(candidateId);
    }
  }
  return `row-${page}-${index}`;
}

export function DataTable<TData>({
  data,
  columns,
  getRowId,
  searchKey,
  searchPlaceholder,
  toolbarActions,
  pageSize = 10,
  isLoading = false,
  emptyMessage,
  labels,
  onRowClick,
  className,
}: Readonly<DataTableProps<TData>>) {
  const [query, setQuery] = React.useState("");
  const [sortCol, setSortCol] = React.useState<keyof TData | null>(null);
  const [sortDir, setSortDir] = React.useState<SortDirection>(null);
  const [page, setPage] = React.useState(1);

  const mergedLabels = React.useMemo(
    () => ({ ...DEFAULT_DATA_TABLE_LABELS, ...labels }),
    [labels],
  );

  const effectiveSearchPlaceholder =
    searchPlaceholder ?? mergedLabels.searchPlaceholder;
  const effectiveEmptyMessage = emptyMessage ?? mergedLabels.emptyMessage;

  const filteredData = React.useMemo(() => {
    if (!searchKey || !query.trim()) return data;
    const lowerQuery = query.toLowerCase();
    return data.filter((row) => {
      const value = row[searchKey];
      return String(value ?? "")
        .toLowerCase()
        .includes(lowerQuery);
    });
  }, [data, searchKey, query]);

  const sortedData = React.useMemo(() => {
    if (!sortCol || !sortDir) return filteredData;
    return [...filteredData].sort((a, b) => {
      const valA = a[sortCol];
      const valB = b[sortCol];
      if (valA === valB) return 0;
      if (valA == null) return 1;
      if (valB == null) return -1;

      const comparison =
        typeof valA === "number" && typeof valB === "number"
          ? valA - valB
          : String(valA).localeCompare(String(valB), undefined, {
              numeric: true,
            });

      return sortDir === "asc" ? comparison : -comparison;
    });
  }, [filteredData, sortCol, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedData = React.useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, safePage, pageSize]);

  const skeletonRowIds = React.useMemo(
    () =>
      Array.from(
        { length: Math.min(pageSize, 5) },
        (_, idx) => `skeleton-row-${idx}`,
      ),
    [pageSize],
  );

  const handleSort = (key?: keyof TData) => {
    if (!key) return;
    setPage(1);
    if (sortCol !== key) {
      setSortCol(key);
      setSortDir("asc");
    } else if (sortDir === "asc") {
      setSortDir("desc");
    } else {
      setSortCol(null);
      setSortDir(null);
    }
  };

  const getAlignmentClass = (align?: "left" | "center" | "right") => {
    if (align === "center") return "text-center";
    if (align === "right") return "text-right";
    return "text-left";
  };

  return (
    <div data-slot="data-table" className={cn("space-y-4", className)}>
      {(searchKey || toolbarActions) && (
        <div
          data-slot="data-table-toolbar"
          className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          {searchKey ? (
            <div className="relative w-full sm:max-w-xs">
              <IconSearch
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <Input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder={effectiveSearchPlaceholder}
                aria-label={effectiveSearchPlaceholder}
                className="pl-9"
              />
            </div>
          ) : (
            <div />
          )}

          {toolbarActions && (
            <div className="flex flex-wrap items-center gap-2">
              {toolbarActions}
            </div>
          )}
        </div>
      )}

      <div className="overflow-hidden rounded-surface border border-border-default bg-surface">
        <div className="overflow-x-auto">
          <table
            aria-busy={isLoading || undefined}
            className="w-full border-collapse text-sm"
          >
            <thead>
              <tr className="border-b border-border-default bg-subtle/60 text-xs font-medium uppercase tracking-wider text-ink-secondary">
                {columns.map((col) => {
                  const isSorted = sortCol === col.accessorKey;
                  let ariaSort: "ascending" | "descending" | "none" | undefined;
                  if (col.sortable) {
                    if (isSorted) {
                      ariaSort = sortDir === "asc" ? "ascending" : "descending";
                    } else {
                      ariaSort = "none";
                    }
                  }

                  return (
                    <th
                      key={col.id}
                      scope="col"
                      aria-sort={ariaSort}
                      className={cn(
                        "px-4 py-3 font-semibold",
                        getAlignmentClass(col.align),
                      )}
                    >
                      {col.sortable && col.accessorKey ? (
                        <button
                          type="button"
                          onClick={() => handleSort(col.accessorKey)}
                          className={cn(
                            "inline-flex items-center gap-1.5 hover:text-ink-primary cursor-pointer",
                            col.align === "right" && "flex-row-reverse",
                          )}
                        >
                          <span>{col.header}</span>
                          {!isSorted && (
                            <IconArrowsSort
                              aria-hidden="true"
                              className="size-3.5 text-ink-muted"
                            />
                          )}
                          {isSorted && sortDir === "asc" && (
                            <IconArrowUp
                              aria-hidden="true"
                              className="size-3.5 text-accent-brand"
                            />
                          )}
                          {isSorted && sortDir === "desc" && (
                            <IconArrowDown
                              aria-hidden="true"
                              className="size-3.5 text-accent-brand"
                            />
                          )}
                        </button>
                      ) : (
                        col.header
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody className="divide-y divide-border-default bg-canvas">
              {isLoading &&
                skeletonRowIds.map((skeletonRowId) => (
                  <tr key={skeletonRowId}>
                    {columns.map((col) => (
                      <td
                        key={`${col.id}-${skeletonRowId}`}
                        className="px-4 py-3.5"
                      >
                        <div className="h-4 w-3/4 animate-pulse rounded-control bg-subtle" />
                      </td>
                    ))}
                  </tr>
                ))}

              {!isLoading && paginatedData.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-4 py-12 text-center text-sm text-ink-secondary"
                  >
                    {effectiveEmptyMessage}
                  </td>
                </tr>
              )}

              {!isLoading &&
                paginatedData.map((row, rowIdx) => (
                  <tr
                    key={resolveRowKey(row, rowIdx, safePage, getRowId)}
                    tabIndex={onRowClick ? 0 : undefined}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    onKeyDown={
                      onRowClick
                        ? (event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              onRowClick(row);
                            }
                          }
                        : undefined
                    }
                    className={cn(
                      "transition-colors hover:bg-subtle/50",
                      onRowClick &&
                        "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus-ring",
                    )}
                  >
                    {columns.map((col) => (
                      <td
                        key={col.id}
                        className={cn(
                          "px-4 py-3.5 text-ink-primary",
                          getAlignmentClass(col.align),
                        )}
                      >
                        {col.cell
                          ? col.cell(row)
                          : col.accessorKey
                            ? String(row[col.accessorKey] ?? "")
                            : null}
                      </td>
                    ))}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        <div
          data-slot="data-table-footer"
          className="flex items-center justify-between border-t border-border-default bg-surface px-4 py-3 text-xs text-ink-secondary"
        >
          <span aria-live="polite" aria-atomic="true">
            {mergedLabels.showing}{" "}
            <strong className="font-medium text-ink-primary">
              {paginatedData.length}
            </strong>{" "}
            {mergedLabels.of}{" "}
            <strong className="font-medium text-ink-primary">
              {sortedData.length}
            </strong>{" "}
            {mergedLabels.records}
          </span>

          <div className="flex items-center gap-2">
            <span>
              {mergedLabels.pageLabel} {safePage} {mergedLabels.of} {totalPages}
            </span>
            <Button
              variant="outline"
              size="icon"
              aria-label={mergedLabels.previousPageLabel}
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="h-8 w-8"
            >
              <IconChevronLeft className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label={mergedLabels.nextPageLabel}
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="h-8 w-8"
            >
              <IconChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
