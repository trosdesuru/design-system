"use client";

import * as React from "react";
import { IconRotateClockwise } from "@tabler/icons-react";
import { cn } from "@/registry/lib/cn";
import { Button } from "@/registry/atoms/button/button";
import { Input } from "@/registry/atoms/input/input";
import { DEFAULT_LOCALE, getDictionary, type Locale } from "@/shared/i18n";
import type {
  PreviewControl,
  PreviewControlValue,
  PreviewValues,
} from "@/entities/component";

export interface ControlsPanelProps {
  controls: readonly PreviewControl[];
  values: PreviewValues;
  hasChanges: boolean;
  locale?: Locale;
  onUpdate: (key: string, value: PreviewControlValue) => void;
  onReset: () => void;
}

export function ControlsPanel({
  controls,
  values,
  hasChanges,
  locale = DEFAULT_LOCALE,
  onUpdate,
  onReset,
}: Readonly<ControlsPanelProps>) {
  if (controls.length === 0) return null;

  const dict = getDictionary(locale).playground;

  return (
    <div className="border-t border-border-default bg-surface p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          {dict.controlsHeading}
        </span>

        {hasChanges && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="h-7 px-2.5 text-xs"
          >
            <IconRotateClockwise className="size-3.5" />
            <span>{dict.resetLabel}</span>
          </Button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {controls.map((control) => {
          const currentValue = values[control.key];

          if (control.type === "select") {
            return (
              <div key={control.key} className="space-y-1.5">
                <span className="block font-mono text-xs font-medium text-ink-secondary">
                  {control.label}
                </span>
                <div
                  role="group"
                  aria-label={control.label}
                  className="flex flex-wrap gap-1.5"
                >
                  {control.options.map((option) => {
                    const isSelected = currentValue === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onUpdate(control.key, option)}
                        className={cn(
                          "rounded-control border px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
                          isSelected
                            ? "border-accent-primary bg-accent-primary text-accent-primary-fg"
                            : "border-border-default bg-canvas text-ink-secondary hover:bg-subtle hover:text-ink-primary",
                        )}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          }

          if (control.type === "boolean") {
            const isChecked = Boolean(currentValue);
            return (
              <div
                key={control.key}
                className="flex items-center justify-between rounded-control border border-border-default bg-canvas px-3 py-2"
              >
                <span className="font-mono text-xs font-medium text-ink-primary">
                  {control.label}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isChecked}
                  aria-label={control.label}
                  onClick={() => onUpdate(control.key, !isChecked)}
                  className={cn(
                    "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
                    isChecked ? "bg-accent-brand" : "bg-border-strong",
                  )}
                >
                  <span
                    className={cn(
                      "inline-block size-3.5 rounded-full bg-canvas transition-transform",
                      isChecked ? "translate-x-4.5" : "translate-x-1",
                    )}
                  />
                </button>
              </div>
            );
          }

          return (
            <div key={control.key} className="space-y-1.5">
              <label
                htmlFor={`control-${control.key}`}
                className="block font-mono text-xs font-medium text-ink-secondary"
              >
                {control.label}
              </label>
              <Input
                id={`control-${control.key}`}
                value={String(currentValue ?? "")}
                placeholder={control.placeholder}
                onChange={(e) => onUpdate(control.key, e.target.value)}
                className="h-8 text-xs"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
