"use client";

import * as React from "react";
import { cn } from "@/registry/lib/cn";
import {
  getInitialControlValues,
  INTERACTIVE_RENDERERS,
  type PreviewControl,
  type PreviewControlValue,
  type PreviewValues,
} from "@/entities/component";
import { CopyButton } from "@/features/copy-snippet/ui/copy-button";
import { generateLiveJsxSnippet } from "@/features/playground-controls/lib/generate-jsx";
import { ControlsPanel } from "@/features/playground-controls/ui/controls-panel";

export interface ComponentPlaygroundProps {
  slug: string;
  controls: readonly PreviewControl[];
  className?: string;
}

export function ComponentPlayground({
  slug,
  controls,
  className,
}: Readonly<ComponentPlaygroundProps>) {
  const initialValues = React.useMemo(
    () => getInitialControlValues(controls),
    [controls],
  );

  const [overridesBySlug, setOverridesBySlug] = React.useState<
    Record<string, PreviewValues>
  >({});

  const values = React.useMemo<PreviewValues>(
    () => ({ ...initialValues, ...(overridesBySlug[slug] ?? {}) }),
    [initialValues, overridesBySlug, slug],
  );

  const hasChanges = React.useMemo(
    () =>
      controls.some((control) => values[control.key] !== control.defaultValue),
    [controls, values],
  );

  const liveJsx = React.useMemo(
    () => generateLiveJsxSnippet(slug, values),
    [slug, values],
  );

  const updateValue = (key: string, nextValue: PreviewControlValue) => {
    setOverridesBySlug((prev) => ({
      ...prev,
      [slug]: {
        ...(prev[slug] ?? {}),
        [key]: nextValue,
      },
    }));
  };

  const resetValues = () => {
    setOverridesBySlug((prev) => {
      const next = { ...prev };
      delete next[slug];
      return next;
    });
  };

  const renderComponent = INTERACTIVE_RENDERERS[slug];

  return (
    <div
      data-slot="component-playground"
      className={cn(
        "overflow-hidden rounded-surface border border-border-default bg-surface",
        className,
      )}
    >
      <div className="flex min-h-56 items-center justify-center bg-canvas p-8">
        {renderComponent ? (
          renderComponent(values)
        ) : (
          <p className="text-sm text-ink-secondary">
            Vista previa no disponible para este componente.
          </p>
        )}
      </div>

      <ControlsPanel
        controls={controls}
        values={values}
        hasChanges={hasChanges}
        onUpdate={updateValue}
        onReset={resetValues}
      />

      <div className="flex items-center justify-between gap-4 border-t border-border-default bg-canvas px-4 py-3">
        <pre className="overflow-x-auto font-mono text-xs text-ink-primary">
          <code>{liveJsx}</code>
        </pre>
        <CopyButton value={liveJsx} label="Copiar código JSX" />
      </div>
    </div>
  );
}
