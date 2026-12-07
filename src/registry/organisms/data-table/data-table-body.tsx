import { cn } from "@/registry/lib/cn";
import {
  getAlignmentClass,
  renderCellContent,
  resolveRowKey,
  type ColumnDef,
} from "./data-table.types";

export interface DataTableBodyProps<TData> {
  columns: ColumnDef<TData>[];
  rows: TData[];
  safePage: number;
  pageSize: number;
  isLoading: boolean;
  emptyMessage: string;
  getRowId?: (row: TData, index: number) => string;
  onRowClick?: (row: TData) => void;
}

export function DataTableBody<TData>({
  columns,
  rows,
  safePage,
  pageSize,
  isLoading,
  emptyMessage,
  getRowId,
  onRowClick,
}: Readonly<DataTableBodyProps<TData>>) {
  const skeletonRowIds = Array.from(
    { length: Math.min(pageSize, 5) },
    (_, idx) => `skeleton-row-${idx}`,
  );

  return (
    <tbody className="divide-y divide-border-default bg-canvas">
      {isLoading &&
        skeletonRowIds.map((skeletonRowId) => (
          <tr key={skeletonRowId}>
            {columns.map((col) => (
              <td
                key={`${col.id}-${skeletonRowId}`}
                className="px-3.5 py-3 sm:px-4 sm:py-3.5"
              >
                <div className="h-4 w-3/4 animate-pulse rounded-control bg-subtle" />
              </td>
            ))}
          </tr>
        ))}

      {!isLoading && rows.length === 0 && (
        <tr>
          <td
            colSpan={columns.length}
            className="px-4 py-12 text-center text-sm text-ink-secondary"
          >
            {emptyMessage}
          </td>
        </tr>
      )}

      {!isLoading &&
        rows.map((row, rowIdx) => (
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
                  "px-3.5 py-3 text-ink-primary sm:px-4 sm:py-3.5",
                  getAlignmentClass(col.align),
                )}
              >
                {renderCellContent(col, row)}
              </td>
            ))}
          </tr>
        ))}
    </tbody>
  );
}
