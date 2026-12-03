import type { ComponentDoc } from "./types";

export const ORGANISMS_CATALOG: readonly ComponentDoc[] = [
  {
    slug: "sidebar",
    name: "Sidebar",
    category: "organisms",
    description:
      "Navegación lateral colapsable en escritorio y drawer accesible en móvil con cierre por Escape.",
    controls: [
      {
        type: "boolean",
        key: "defaultCollapsed",
        label: "defaultCollapsed",
        defaultValue: false,
      },
    ],
    props: [
      {
        name: "defaultCollapsed",
        type: "boolean",
        defaultValue: "false",
        description: "Estado colapsado inicial en SidebarProvider.",
      },
      {
        name: "SidebarItem.asChild",
        type: "boolean",
        defaultValue: "false",
        description:
          "Delega el renderizado al elemento hijo (ej. Link) componiendo eventos onClick.",
      },
    ],
  },
  {
    slug: "data-table",
    name: "DataTable",
    category: "organisms",
    description:
      "Tabla genérica tipada con búsqueda, ordenación, paginación y reconciliación estable por fila.",
    controls: [
      { type: "boolean", key: "searchable", label: "searchKey", defaultValue: true },
      { type: "boolean", key: "isLoading", label: "isLoading", defaultValue: false },
      {
        type: "select",
        key: "pageSize",
        label: "pageSize",
        options: ["2", "4", "6"],
        defaultValue: "4",
      },
    ],
    props: [
      {
        name: "data",
        type: "TData[]",
        defaultValue: "-",
        description: "Colección tipada de filas a renderizar.",
      },
      {
        name: "columns",
        type: "ColumnDef<TData>[]",
        defaultValue: "-",
        description: "Definición declarativa de columnas, alineación y ordenación.",
      },
      {
        name: "getRowId",
        type: "(row: TData, index: number) => string",
        defaultValue: "row.id ?? index",
        description:
          "Selector de clave estable para reconciliar filas al ordenar o filtrar.",
      },
      {
        name: "isLoading",
        type: "boolean",
        defaultValue: "false",
        description: "Muestra filas esqueleto animadas mientras llegan los datos.",
      },
    ],
  },
  {
    slug: "dashboard-shell",
    name: "DashboardShell",
    category: "templates",
    description:
      "Esqueleto estructural completo que orquesta SidebarProvider, barra superior fija y área principal fluida.",
    controls: [
      {
        type: "boolean",
        key: "defaultCollapsed",
        label: "defaultCollapsed",
        defaultValue: false,
      },
    ],
    props: [
      {
        name: "sidebar",
        type: "React.ReactNode",
        defaultValue: "-",
        description: "Instancia configurada de <Sidebar />.",
      },
      {
        name: "topbar",
        type: "React.ReactNode",
        defaultValue: "undefined",
        description: "Contenido de la barra superior fija (ej. SidebarTrigger y acciones).",
      },
      {
        name: "defaultCollapsed",
        type: "boolean",
        defaultValue: "false",
        description: "Propaga el estado inicial colapsado al proveedor lateral.",
      },
    ],
  },
];
