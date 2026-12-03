"use client";

import * as React from "react";
import {
  IconLayoutDashboard,
  IconUsers,
  IconChartBar,
  IconSettings,
  IconPlus,
  IconBolt,
} from "@tabler/icons-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarItem,
  SidebarFooter,
  SidebarTrigger,
} from "@/registry/organisms/sidebar/sidebar";
import { DashboardShell } from "@/registry/templates/dashboard-shell/dashboard-shell";
import {
  DataTable,
  type ColumnDef,
} from "@/registry/organisms/data-table/data-table";
import { Badge } from "@/registry/atoms/badge/badge";
import { Button } from "@/registry/atoms/button/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/registry/molecules/card/card";

/* =========================================================
   1. PREVIEW INTERACTIVA: SIDEBAR
   ========================================================= */
export function SidebarPreview({
  defaultCollapsed = false,
}: Readonly<{ defaultCollapsed?: boolean }>) {
  const [activeItem, setActiveItem] = React.useState("overview");

  return (
    <div className="relative flex h-95 w-full overflow-hidden rounded-surface border border-border-default bg-canvas transform-gpu">
      <SidebarProvider defaultCollapsed={defaultCollapsed}>
        <Sidebar className="h-full">
          <SidebarHeader>
            <IconBolt className="size-5 shrink-0 text-accent-brand" />
            <span className="truncate text-sm font-bold tracking-tight">
              ACME CORP
            </span>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Principal</SidebarGroupLabel>
              <SidebarItem
                icon={<IconLayoutDashboard className="size-4" />}
                active={activeItem === "overview"}
                onClick={() => setActiveItem("overview")}
              >
                Resumen
              </SidebarItem>
              <SidebarItem
                icon={<IconUsers className="size-4" />}
                active={activeItem === "users"}
                onClick={() => setActiveItem("users")}
                badge={<Badge variant="brand">12</Badge>}
              >
                Usuarios
              </SidebarItem>
              <SidebarItem
                icon={<IconChartBar className="size-4" />}
                active={activeItem === "analytics"}
                onClick={() => setActiveItem("analytics")}
              >
                Analítica
              </SidebarItem>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter>
            <SidebarItem
              icon={<IconSettings className="size-4" />}
              active={activeItem === "settings"}
              onClick={() => setActiveItem("settings")}
            >
              Configuración
            </SidebarItem>
          </SidebarFooter>
        </Sidebar>

        <div className="flex flex-1 flex-col">
          <div className="flex h-14 items-center gap-3 border-b border-border-default px-4">
            <SidebarTrigger />
            <span className="text-sm font-medium text-ink-secondary">
              Sección activa:{" "}
              <strong className="capitalize text-ink-primary">
                {activeItem}
              </strong>
            </span>
          </div>
          <div className="flex flex-1 items-center justify-center p-6 text-center text-sm text-ink-secondary">
            Pulsa el botón superior izquierdo o usa los controles inferiores
            para colapsar y expandir.
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
}

/* =========================================================
   2. PREVIEW INTERACTIVA: DASHBOARD SHELL
   ========================================================= */
export function DashboardShellPreview({
  defaultCollapsed = false,
}: Readonly<{ defaultCollapsed?: boolean }>) {
  const [section, setSection] = React.useState("Panel general");

  const sidebarNode = (
    <Sidebar className="h-full">
      <SidebarHeader>
        <IconBolt className="size-5 shrink-0 text-accent-brand" />
        <span className="truncate text-sm font-bold tracking-tight">
          OPS PLATFORM
        </span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Operaciones</SidebarGroupLabel>
          <SidebarItem
            icon={<IconLayoutDashboard className="size-4" />}
            active={section === "Panel general"}
            onClick={() => setSection("Panel general")}
          >
            Panel general
          </SidebarItem>
          <SidebarItem
            icon={<IconUsers className="size-4" />}
            active={section === "Equipo"}
            onClick={() => setSection("Equipo")}
          >
            Equipo
          </SidebarItem>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );

  const topbarNode = (
    <>
      <span className="text-sm font-semibold">{section}</span>
      <Button size="sm" variant="primary">
        <IconPlus className="size-4" />
        Nuevo registro
      </Button>
    </>
  );

  return (
    <div className="relative h-105 w-full overflow-hidden rounded-surface border border-border-default transform-gpu **:data-[slot=dashboard-shell]:h-full **:data-[slot=dashboard-shell]:min-h-full">
      <DashboardShell
        sidebar={sidebarNode}
        topbar={topbarNode}
        defaultCollapsed={defaultCollapsed}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Estado del sistema</CardTitle>
                <Badge variant="success">Operativo</Badge>
              </div>
              <CardDescription>
                Layout fluido con cabecera sticky y navegación colapsable.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-ink-secondary">
              Vista actual: {section}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Consumo de API</CardTitle>
              <CardDescription>Últimas 24 horas</CardDescription>
            </CardHeader>
            <CardContent className="text-2xl font-bold">99.98%</CardContent>
          </Card>
        </div>
      </DashboardShell>
    </div>
  );
}

/* =========================================================
   3. PREVIEW INTERACTIVA: DATA TABLE
   ========================================================= */
interface TeamMember {
  id: string;
  name: string;
  role: string;
  status: "activo" | "pendiente" | "inactivo";
  commits: number;
}

const SAMPLE_MEMBERS: TeamMember[] = [
  {
    id: "1",
    name: "Elena Navarro",
    role: "Product Designer",
    status: "activo",
    commits: 142,
  },
  {
    id: "2",
    name: "Carlos Mendoza",
    role: "Frontend Engineer",
    status: "activo",
    commits: 218,
  },
  {
    id: "3",
    name: "Sofía Ferrer",
    role: "Design Systems Lead",
    status: "pendiente",
    commits: 89,
  },
  {
    id: "4",
    name: "Marc Puig",
    role: "Backend Architect",
    status: "activo",
    commits: 310,
  },
  {
    id: "5",
    name: "Laura Vidal",
    role: "QA Automation",
    status: "inactivo",
    commits: 64,
  },
  {
    id: "6",
    name: "David Soler",
    role: "Full-Stack Developer",
    status: "activo",
    commits: 175,
  },
];

const MEMBER_COLUMNS: ColumnDef<TeamMember>[] = [
  {
    id: "name",
    header: "Nombre",
    accessorKey: "name",
    sortable: true,
  },
  {
    id: "role",
    header: "Rol",
    accessorKey: "role",
    sortable: true,
  },
  {
    id: "status",
    header: "Estado",
    accessorKey: "status",
    cell: (row) => {
      if (row.status === "activo")
        return <Badge variant="success">Activo</Badge>;
      if (row.status === "pendiente")
        return <Badge variant="warning">Pendiente</Badge>;
      return <Badge variant="neutral">Inactivo</Badge>;
    },
  },
  {
    id: "commits",
    header: "Contribuciones",
    accessorKey: "commits",
    sortable: true,
    align: "right",
  },
];

export function DataTablePreview({
  isLoading = false,
  searchable = true,
  pageSize = 4,
}: Readonly<{
  isLoading?: boolean;
  searchable?: boolean;
  pageSize?: number;
}>) {
  return (
    <div className="w-full">
      <DataTable
        data={SAMPLE_MEMBERS}
        columns={MEMBER_COLUMNS}
        searchKey={searchable ? "name" : undefined}
        searchPlaceholder="Filtrar por nombre..."
        pageSize={pageSize}
        isLoading={isLoading}
        toolbarActions={
          <Button size="sm" variant="primary">
            <IconPlus className="size-4" />
            Invitar miembro
          </Button>
        }
      />
    </div>
  );
}
