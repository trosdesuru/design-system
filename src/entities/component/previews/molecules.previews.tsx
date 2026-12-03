"use client";

import * as React from "react";
import {
  IconCurrencyEuro,
  IconFolderOff,
  IconPlus,
} from "@tabler/icons-react";
import { SITE_URL } from "@/shared/config/env";
import { Button } from "@/registry/atoms/button/button";
import { Badge } from "@/registry/atoms/badge/badge";
import { Input } from "@/registry/atoms/input/input";
import { Label } from "@/registry/atoms/label/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/molecules/card/card";
import {
  StatCard,
  type TrendDirection,
} from "@/registry/molecules/stat-card/stat-card";
import { FormField } from "@/registry/molecules/form-field/form-field";
import { EmptyState } from "@/registry/molecules/empty-state/empty-state";
import type { InteractiveRenderer } from "./atoms.previews";

export const MOLECULES_RENDERERS: Record<string, InteractiveRenderer> = {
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
        <Input id="playground-card-endpoint" defaultValue={`${SITE_URL}/r`} />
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
};
