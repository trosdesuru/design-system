"use client";

import * as React from "react";
import { RADIX_ORGANISMS_RENDERERS } from "./radix-organisms.previews";
import {
  IconBus,
  IconDashboard,
  IconRoute,
  IconUsers,
} from "@tabler/icons-react";
import { Badge } from "@/registry/atoms/badge/badge";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/organisms/sidebar/sidebar";
import {
  DataTable,
  type ColumnDef,
} from "@/registry/organisms/data-table/data-table";
import { DashboardShell } from "@/registry/templates/dashboard-shell/dashboard-shell";
import type { InteractiveRenderer } from "./atoms.previews";
import { getDictionary } from "@/shared/i18n";

interface FleetRow {
  id: string;
  unit: string;
  line: string;
  status: "Activo" | "Taller";
  km: number;
}

const FLEET_DATA: FleetRow[] = [
  { id: "bus-101", unit: "BUS-101", line: "L14", status: "Activo", km: 342 },
  { id: "bus-102", unit: "BUS-102", line: "H6", status: "Activo", km: 289 },
  { id: "bus-103", unit: "BUS-103", line: "V15", status: "Taller", km: 0 },
  { id: "bus-104", unit: "BUS-104", line: "D20", status: "Activo", km: 410 },
  { id: "bus-105", unit: "BUS-105", line: "L14", status: "Activo", km: 198 },
  { id: "bus-106", unit: "BUS-106", line: "H6", status: "Taller", km: 0 },
];

const FLEET_COLUMNS: ColumnDef<FleetRow>[] = [
  { id: "unit", header: "Unidad", accessorKey: "unit", sortable: true },
  { id: "line", header: "Línea", accessorKey: "line", sortable: true },
  {
    id: "status",
    header: "Estado",
    cell: (row) => (
      <Badge variant={row.status === "Activo" ? "success" : "warning"}>
        {row.status}
      </Badge>
    ),
  },
  {
    id: "km",
    header: "Km hoy",
    accessorKey: "km",
    sortable: true,
    align: "right",
  },
];

function SampleSidebarNav() {
  return (
    <>
      <SidebarHeader>
        <IconBus className="size-5 text-accent-brand" />
        <span className="font-semibold tracking-tight">Buswagen</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Operaciones</SidebarGroupLabel>
          <SidebarItem icon={<IconDashboard className="size-4" />} active>
            Panel general
          </SidebarItem>
          <SidebarItem icon={<IconRoute className="size-4" />}>
            Servicios y líneas
          </SidebarItem>
          <SidebarItem icon={<IconUsers className="size-4" />}>
            Conductores
          </SidebarItem>
        </SidebarGroup>
      </SidebarContent>
    </>
  );
}

export const ORGANISMS_RENDERERS: Record<string, InteractiveRenderer> = {
  sidebar: (values) => {
    const collapsed = Boolean(values.defaultCollapsed);
    return (
      <div
        key={String(collapsed)}
        className="w-full overflow-hidden rounded-surface border border-border-default bg-canvas"
      >
        <SidebarProvider defaultCollapsed={collapsed}>
          <div className="flex h-72">
            <Sidebar className="static translate-x-0">
              <SampleSidebarNav />
            </Sidebar>
            <div className="flex-1 p-4">
              <div className="flex items-center gap-2 border-b border-border-default pb-3">
                <SidebarTrigger />
                <span className="text-sm font-medium text-ink-secondary">
                  Vista previa de navegación lateral
                </span>
              </div>
              <p className="mt-4 text-sm text-ink-secondary">
                Usa el botón superior para colapsar o expandir la barra en
                escritorio.
              </p>
            </div>
          </div>
        </SidebarProvider>
      </div>
    );
  },
  ...RADIX_ORGANISMS_RENDERERS,

  // En ORGANISMS_RENDERERS:
  "data-table": (values, locale) => {
    const tableLabels = getDictionary(locale).dataTable;
    return (
      <div className="w-full">
        <DataTable
          data={FLEET_DATA}
          columns={FLEET_COLUMNS}
          getRowId={(row) => row.id}
          searchKey={Boolean(values.searchable) ? "unit" : undefined}
          labels={tableLabels}
          isLoading={Boolean(values.isLoading)}
          pageSize={Number(values.pageSize || 4)}
        />
      </div>
    );
  },

  "dashboard-shell": (values, locale) => {
    const collapsed = Boolean(values.defaultCollapsed);
    const sidebarLabels = getDictionary(locale).shell.sidebarLabels;
    return (
      <div
        key={String(collapsed)}
        className="w-full overflow-hidden rounded-surface border border-border-default"
      >
        <DashboardShell
          defaultCollapsed={collapsed}
          sidebarLabels={sidebarLabels}
          className="min-h-80"
          sidebar={
            <Sidebar className="static translate-x-0">
              <SampleSidebarNav />
            </Sidebar>
          }
          topbar={
            <div className="flex w-full items-center justify-between">
              <span className="text-sm font-medium">Centro de control</span>
              <Badge variant="success">Operativo</Badge>
            </div>
          }
        >
          <p className="text-sm text-ink-secondary">
            Contenedor principal fluido dentro de DashboardShell.
          </p>
        </DashboardShell>
      </div>
    );
  },
};
