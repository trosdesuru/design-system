"use client";

import * as React from "react";
import {
  IconBolt,
  IconCurrencyEuro,
  IconFolderOff,
  IconPlus,
} from "@tabler/icons-react";
import { Button, type ButtonProps } from "@/registry/atoms/button/button";
import { Badge, type BadgeProps } from "@/registry/atoms/badge/badge";
import { Input } from "@/registry/atoms/input/input";
import { Label } from "@/registry/atoms/label/label";
import { Separator } from "@/registry/atoms/separator/separator";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/registry/molecules/card/card";
import {
  StatCard,
  type TrendDirection,
} from "@/registry/molecules/stat-card/stat-card";
import { FormField } from "@/registry/molecules/form-field/form-field";
import { EmptyState } from "@/registry/molecules/empty-state/empty-state";
import {
  SidebarPreview,
  DashboardShellPreview,
  DataTablePreview,
} from "@/docs/previews";
import type { PreviewValues } from "@/docs/preview-controls";

type InteractiveRenderer = (values: PreviewValues) => React.ReactNode;

export const INTERACTIVE_RENDERERS: Record<string, InteractiveRenderer> = {
  button: (values) => {
    const size = (values.size as ButtonProps["size"]) ?? "md";
    const variant = (values.variant as ButtonProps["variant"]) ?? "primary";
    const label = String(values.label || "Guardar cambios");

    return (
      <Button
        variant={variant}
        size={size}
        isLoading={Boolean(values.isLoading)}
        disabled={Boolean(values.disabled)}
      >
        {size === "icon" ? <IconBolt className="size-4" /> : label}
      </Button>
    );
  },

  badge: (values) => (
    <Badge variant={(values.variant as BadgeProps["variant"]) ?? "neutral"}>
      {String(values.label || "Estado")}
    </Badge>
  ),

  input: (values) => (
    <div className="w-full max-w-sm">
      <Input
        placeholder={String(values.placeholder || "Escribe aquí...")}
        disabled={Boolean(values.disabled)}
        aria-invalid={Boolean(values.invalid) || undefined}
      />
    </div>
  ),

  label: (values) => (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label
        htmlFor="playground-label-input"
        className={Boolean(values.disabled) ? "opacity-70" : undefined}
      >
        {String(values.text || "Correo electrónico")}
      </Label>
      <Input
        id="playground-label-input"
        disabled={Boolean(values.disabled)}
        placeholder="nombre@empresa.com"
      />
    </div>
  ),

  separator: (values) => {
    const orientation =
      values.orientation === "vertical" ? "vertical" : "horizontal";

    if (orientation === "vertical") {
      return (
        <div className="flex h-12 items-center gap-4 text-sm">
          <span>Izquierda</span>
          <Separator orientation="vertical" />
          <span className="text-ink-secondary">Derecha</span>
        </div>
      );
    }

    return (
      <div className="w-full max-w-sm space-y-3">
        <p className="text-sm font-medium">Bloque superior</p>
        <Separator orientation="horizontal" />
        <p className="text-sm text-ink-secondary">Bloque inferior separado</p>
      </div>
    );
  },

  card: (values) => (
    <Card className="w-full max-w-md">
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardTitle>{String(values.title || "Nueva integración")}</CardTitle>
          {Boolean(values.showBadge) && <Badge variant="success">Listo</Badge>}
        </div>
        <CardDescription>
          Conecta tu proyecto externo con el registry del sistema.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <Label htmlFor="playground-card-endpoint">URL del endpoint</Label>
        <Input
          id="playground-card-endpoint"
          defaultValue="http://localhost:3000/r"
        />
      </CardContent>
      {Boolean(values.showFooter) && (
        <CardFooter className="justify-end">
          <Button variant="outline" size="sm">
            Cancelar
          </Button>
          <Button variant="primary" size="sm">
            Guardar
          </Button>
        </CardFooter>
      )}
    </Card>
  ),

  "stat-card": (values) => (
    <div className="w-full max-w-sm">
      <StatCard
        title={String(values.title || "Ingresos recurrentes")}
        value={String(values.value || "24.580 €")}
        icon={
          Boolean(values.showIcon) ? (
            <IconCurrencyEuro className="size-4" />
          ) : undefined
        }
        trend={{
          value: "+12.5%",
          direction: (values.direction as TrendDirection) ?? "up",
          label: "vs. mes anterior",
        }}
      />
    </div>
  ),

  "form-field": (values) => (
    <div className="w-full max-w-md">
      <FormField
        label={String(values.label || "Nombre del proyecto")}
        placeholder="Ej. Dashboard Operaciones"
        description="Este nombre aparecerá en la cabecera principal."
        required={Boolean(values.required)}
        disabled={Boolean(values.disabled)}
        error={
          Boolean(values.hasError)
            ? "Este campo es obligatorio o contiene un formato inválido."
            : undefined
        }
      />
    </div>
  ),

  "empty-state": (values) => (
    <div className="w-full">
      <EmptyState
        bordered={Boolean(values.bordered)}
        icon={
          Boolean(values.showIcon) ? (
            <IconFolderOff className="size-6" />
          ) : undefined
        }
        title={String(values.title || "No hay registros disponibles")}
        description="Aún no se ha añadido ningún elemento a esta vista. Crea el primero para comenzar."
        action={
          Boolean(values.showAction) ? (
            <Button variant="primary" size="sm">
              <IconPlus className="size-4" />
              Crear primer registro
            </Button>
          ) : undefined
        }
      />
    </div>
  ),

  sidebar: (values) => {
    const collapsed = Boolean(values.defaultCollapsed);
    return (
      <SidebarPreview key={String(collapsed)} defaultCollapsed={collapsed} />
    );
  },

  "data-table": (values) => (
    <DataTablePreview
      isLoading={Boolean(values.isLoading)}
      searchable={Boolean(values.searchable)}
      pageSize={Number(values.pageSize || 4)}
    />
  ),

  "dashboard-shell": (values) => {
    const collapsed = Boolean(values.defaultCollapsed);
    return (
      <DashboardShellPreview
        key={String(collapsed)}
        defaultCollapsed={collapsed}
      />
    );
  },
};
