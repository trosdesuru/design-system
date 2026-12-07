import type * as React from "react";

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

export const DEFAULT_DATA_TABLE_LABELS: Required<DataTableLabels> = {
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

export type SortDirection = "asc" | "desc" | null;

export function resolveRowKey<TData>(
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

export function getAlignmentClass(align?: "left" | "center" | "right"): string {
  if (align === "center") return "text-center";
  if (align === "right") return "text-right";
  return "text-left";
}

export function renderCellContent<TData>(
  col: ColumnDef<TData>,
  row: TData,
): React.ReactNode {
  if (col.cell) {
    return col.cell(row);
  }
  if (col.accessorKey) {
    return String(row[col.accessorKey] ?? "");
  }
  return null;
}
