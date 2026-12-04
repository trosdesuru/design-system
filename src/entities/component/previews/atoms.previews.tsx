"use client";

import * as React from "react";
import { IconBolt } from "@tabler/icons-react";
import { Button, type ButtonProps } from "@/registry/atoms/button/button";
import { Badge, type BadgeProps } from "@/registry/atoms/badge/badge";
import { Input } from "@/registry/atoms/input/input";
import { Label } from "@/registry/atoms/label/label";
import { Separator } from "@/registry/atoms/separator/separator";
import type { Locale } from "@/shared/i18n";
import type { PreviewValues } from "../model/types";

export type InteractiveRenderer = (
  values: PreviewValues,
  locale?: Locale,
) => React.ReactNode;

export const ATOMS_RENDERERS: Record<string, InteractiveRenderer> = {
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
      {String(values.label || "En servicio")}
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
};
