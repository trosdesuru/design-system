"use client";

import * as React from "react";
import { Button } from "@/registry/atoms/button/button";
import { Label } from "@/registry/atoms/label/label";
import { Input } from "@/registry/atoms/input/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/organisms/dialog/dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/registry/organisms/select/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/organisms/popover/popover";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/organisms/tabs/tabs";
import type { InteractiveRenderer } from "./atoms.previews";

export const RADIX_ORGANISMS_RENDERERS: Record<string, InteractiveRenderer> = {
  dialog: (values) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="primary">Abrir diálogo</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {String(values.title || "Confirmar asignación")}
          </DialogTitle>
          <DialogDescription>
            {String(
              values.description ||
                "Esta acción actualizará el turno operativo en tiempo real.",
            )}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2 py-2">
          <Label htmlFor="preview-dialog-note">Observaciones</Label>
          <Input
            id="preview-dialog-note"
            placeholder="Añade una nota operativa..."
          />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancelar</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="primary">Confirmar</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),

  select: (values) => (
    <div className="w-full max-w-xs space-y-1.5">
      <Label htmlFor="preview-select-trigger">Línea operativa</Label>
      <Select defaultValue="l1" disabled={Boolean(values.disabled)}>
        <SelectTrigger
          id="preview-select-trigger"
          aria-invalid={Boolean(values.invalid) || undefined}
        >
          <SelectValue placeholder="Selecciona una línea" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Flota urbana</SelectLabel>
            <SelectItem value="l1">Línea 1 · Centro - Estación</SelectItem>
            <SelectItem value="l2">Línea 2 · Puerto - Campus</SelectItem>
            <SelectItem value="l3">Línea 3 · Circular Norte</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  ),

  popover: (values) => {
    const align =
      (values.align as "start" | "center" | "end" | undefined) ?? "center";
    return (
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Configurar filtros</Button>
        </PopoverTrigger>
        <PopoverContent align={align} className="space-y-2">
          <p className="text-sm font-semibold text-ink-primary">
            Filtros rápidos
          </p>
          <p className="text-xs text-ink-secondary">
            Ajusta los parámetros visibles sin abandonar la vista principal.
          </p>
        </PopoverContent>
      </Popover>
    );
  },

  tabs: (values) => {
    const defaultTab = String(values.defaultValue || "resumen");
    return (
      <Tabs
        key={defaultTab}
        defaultValue={defaultTab}
        className="w-full max-w-md"
      >
        <TabsList aria-label="Secciones de la unidad">
          <TabsTrigger value="resumen">Resumen</TabsTrigger>
          <TabsTrigger value="telemetria">Telemetría</TabsTrigger>
          <TabsTrigger value="historial">Historial</TabsTrigger>
        </TabsList>
        <TabsContent
          value="resumen"
          className="border border-border-default bg-surface p-4 text-sm text-ink-secondary"
        >
          Estado general de disponibilidad y asignación actual.
        </TabsContent>
        <TabsContent
          value="telemetria"
          className="border border-border-default bg-surface p-4 text-sm text-ink-secondary"
        >
          Lecturas en vivo de consumo, puntualidad y ocupación.
        </TabsContent>
        <TabsContent
          value="historial"
          className="border border-border-default bg-surface p-4 text-sm text-ink-secondary"
        >
          Registro cronológico de incidencias y mantenimientos.
        </TabsContent>
      </Tabs>
    );
  },
};
