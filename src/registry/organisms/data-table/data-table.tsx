"use client";

import * as React from "react";
import { IconSearch } from "@tabler/icons-react";
import { Input } from "@/registry/atoms/input/input";
import { cn } from "@/registry/lib/cn";
import { DataTableBody } from "./data-table-body";
import { DataTableFooter } from "./data-table-footer";
import { DataTableHead } from "./data-table-head";
import {
  DEFAULT_DATA_TABLE_LABELS,
  type DataTableProps,
  type SortDirection,
} from "./data-table.types";

export type {
  ColumnDef,
  DataTableLabels,
  DataTableProps,
} from "./data-table.types";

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
    return data.filter((row) =>
      String(row[searchKey] ?? "")
        .toLowerCase()
        .includes(lowerQuery),
    );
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

  return (
    <div
      data-slot="data-table"
      className={cn("w-full min-w-0 space-y-4", className)}
    >
      {(searchKey || toolbarActions) && (
        <div
          data-slot="data-table-toolbar"
          className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          {searchKey ? (
            <div className="relative w-full min-w-0 sm:max-w-xs">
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

      <div className="w-full min-w-0 overflow-hidden rounded-surface border border-border-default bg-surface">
        <div className="w-full overflow-x-auto">
          <table
            aria-busy={isLoading || undefined}
            className="w-full min-w-[32rem] border-collapse text-sm"
          >
            <DataTableHead
              columns={columns}
              sortCol={sortCol}
              sortDir={sortDir}
              onSort={handleSort}
            />

            <DataTableBody
              columns={columns}
              rows={paginatedData}
              safePage={safePage}
              pageSize={pageSize}
              isLoading={isLoading}
              emptyMessage={effectiveEmptyMessage}
              getRowId={getRowId}
              onRowClick={onRowClick}
            />
          </table>
        </div>

        <DataTableFooter
          visibleCount={paginatedData.length}
          totalCount={sortedData.length}
          safePage={safePage}
          totalPages={totalPages}
          labels={mergedLabels}
          onPreviousPage={() => setPage((p) => Math.max(1, p - 1))}
          onNextPage={() => setPage((p) => Math.min(totalPages, p + 1))}
        />
      </div>
    </div>
  );
}
