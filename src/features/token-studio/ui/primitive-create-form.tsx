"use client";

import * as React from "react";
import { IconPlus } from "@tabler/icons-react";
import type { PrimitiveCategory } from "@/entities/token/model/three-tier-tokens.types";
import { Button } from "@/registry/atoms/button/button";
import { Input } from "@/registry/atoms/input/input";
import { Label } from "@/registry/atoms/label/label";
import type { TokenStudioCopy } from "../model/token-studio.i18n";
import type { CrudErrorCode } from "../model/use-token-studio";

export interface PrimitiveCreateFormProps {
  copy: TokenStudioCopy;
  onCreate: (input: {
    rawName: string;
    category: PrimitiveCategory;
    hex: string;
  }) => CrudErrorCode;
}

export function PrimitiveCreateForm({
  copy,
  onCreate,
}: Readonly<PrimitiveCreateFormProps>) {
  const [name, setName] = React.useState("");
  const [category, setCategory] = React.useState<PrimitiveCategory>("custom");
  const [hex, setHex] = React.useState("#0284c7");
  const [error, setError] = React.useState<CrudErrorCode>(null);

  const nameId = React.useId();
  const categoryId = React.useId();
  const hexId = React.useId();

  const handleSubmit: NonNullable<React.ComponentProps<"form">["onSubmit"]> = (
    event,
  ) => {
    event.preventDefault();
    const result = onCreate({ rawName: name, category, hex });
    if (result) {
      setError(result);
      return;
    }
    setName("");
    setError(null);
  };

  const errorMessages: Record<Exclude<CrudErrorCode, null>, string> = {
    INVALID_NAME: copy.errorInvalidName,
    DUPLICATE_NAME: copy.errorDuplicateName,
    INVALID_HEX: copy.errorInvalidHex,
  };
  const errorMessage = error ? errorMessages[error] : null;

  return (
    <form
      onSubmit={handleSubmit}
      className="min-w-0 space-y-3 rounded-surface border border-border-default bg-canvas p-3.5 sm:p-4"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
        {copy.addPrimitiveHeading}
      </p>

      <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[1.2fr_0.9fr_1fr_auto] sm:items-end">
        <div className="min-w-0 space-y-1">
          <Label htmlFor={nameId}>{copy.nameLabel}</Label>
          <Input
            id={nameId}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.namePlaceholder}
            aria-invalid={
              error === "INVALID_NAME" || error === "DUPLICATE_NAME"
            }
          />
        </div>

        <div className="min-w-0 space-y-1">
          <Label htmlFor={categoryId}>{copy.categoryLabel}</Label>
          <select
            id={categoryId}
            value={category}
            onChange={(e) => setCategory(e.target.value as PrimitiveCategory)}
            className="h-(--control-height-md) w-full rounded-control border border-border-default bg-surface px-3 text-xs text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          >
            <option value="custom">{copy.categoryCustom}</option>
            <option value="brand">{copy.categoryBrand}</option>
            <option value="neutral">{copy.categoryNeutral}</option>
            <option value="status">{copy.categoryStatus}</option>
          </select>
        </div>

        <div className="min-w-0 space-y-1">
          <Label htmlFor={hexId}>{copy.hexLabel}</Label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              aria-label={`${copy.hexLabel} (selector)`}
              value={/^#[0-9a-fA-F]{6}$/.test(hex) ? hex : "#0284c7"}
              onChange={(e) => setHex(e.target.value)}
              className="h-(--control-height-md) w-10 shrink-0 cursor-pointer rounded-control border border-border-default bg-surface p-1"
            />
            <Input
              id={hexId}
              value={hex}
              onChange={(e) => setHex(e.target.value)}
              aria-invalid={error === "INVALID_HEX"}
              className="font-mono text-xs"
            />
          </div>
        </div>

        <Button type="submit" size="md" className="w-full sm:w-auto">
          <IconPlus className="size-4 shrink-0" aria-hidden="true" />
          <span>{copy.createButton}</span>
        </Button>
      </div>

      {errorMessage && (
        <p role="alert" className="text-xs font-medium text-status-danger">
          {errorMessage}
        </p>
      )}
    </form>
  );
}