import {
  IconArrowDown,
  IconArrowsSort,
  IconArrowUp,
} from "@tabler/icons-react";
import { cn } from "@/registry/lib/cn";
import {
  getAlignmentClass,
  type ColumnDef,
  type SortDirection,
} from "./data-table.types";

export interface DataTableHeadProps<TData> {
  columns: ColumnDef<TData>[];
  sortCol: keyof TData | null;
  sortDir: SortDirection;
  onSort: (key?: keyof TData) => void;
}

export function DataTableHead<TData>({
  columns,
  sortCol,
  sortDir,
  onSort,
}: Readonly<DataTableHeadProps<TData>>) {
  return (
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
                "whitespace-nowrap px-3.5 py-2.5 font-semibold sm:px-4 sm:py-3",
                getAlignmentClass(col.align),
              )}
            >
              {col.sortable && col.accessorKey ? (
                <button
                  type="button"
                  onClick={() => onSort(col.accessorKey)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 hover:text-ink-primary",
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
  );
}
