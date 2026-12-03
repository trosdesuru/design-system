"use client";

import * as React from "react";
import { IconRotateClockwise } from "@tabler/icons-react";
import { cn } from "@/registry/lib/cn";
import { Button } from "@/registry/atoms/button/button";
import { Input } from "@/registry/atoms/input/input";
import {
  getInitialControlValues,
  type PreviewControl,
  type PreviewControlValue,
  type PreviewValues,
} from "@/docs/preview-controls";
import { INTERACTIVE_RENDERERS } from "@/docs/interactive-previews";

export interface ComponentPreviewProps {
  slug: string;
  controls: readonly PreviewControl[];
  className?: string;
}

export function ComponentPreview({
  slug,
  controls,
  className,
}: Readonly<ComponentPreviewProps>) {
  const initialValues = React.useMemo(
    () => getInitialControlValues(controls),
    [controls],
  );

  const [values, setValues] = React.useState<PreviewValues>(initialValues);

  React.useEffect(() => {
    setValues(initialValues);
  }, [initialValues]);

  const hasChanges = React.useMemo(
    () =>
      controls.some((control) => values[control.key] !== control.defaultValue),
    [controls, values],
  );

  const updateValue = (key: string, nextValue: PreviewControlValue) => {
    setValues((prev) => ({ ...prev, [key]: nextValue }));
  };

  const renderComponent = INTERACTIVE_RENDERERS[slug];

  return (
    <div
      data-slot="component-preview"
      className={cn(
        "overflow-hidden rounded-surface border border-border-default bg-surface",
        className,
      )}
    >
      {/* Lienzo donde se renderiza el componente en vivo */}
      <div className="flex min-h-56 items-center justify-center bg-canvas p-8">
        {renderComponent ? (
          renderComponent(values)
        ) : (
          <p className="text-sm text-ink-secondary">
            Vista previa no disponible para este componente.
          </p>
        )}
      </div>

      {/* Panel de controles interactivos */}
      {controls.length > 0 && (
        <div className="border-t border-border-default bg-surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Controles interactivos
            </span>

            {hasChanges && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setValues(initialValues)}
                className="h-7 px-2.5 text-xs"
              >
                <IconRotateClockwise className="size-3.5" />
                <span>Restablecer</span>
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
                            onClick={() => updateValue(control.key, option)}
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
                      onClick={() => updateValue(control.key, !isChecked)}
                      className={cn(
                        "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
                        isChecked ? "bg-accent-brand" : "bg-border-strong",
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block size-3.5 rounded-full bg-neutral-0 transition-transform",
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
                    onChange={(e) => updateValue(control.key, e.target.value)}
                    className="h-8 text-xs"
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
