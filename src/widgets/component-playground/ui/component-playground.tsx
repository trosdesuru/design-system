"use client";

import * as React from "react";
import { cn } from "@/registry/lib/cn";
import { ErrorBoundary } from "@/shared/ui/error-boundary";
import {
  DEFAULT_LOCALE,
  formatMessage,
  getDictionary,
  type Locale,
} from "@/shared/i18n";
import { telemetry } from "@/shared/lib/telemetry";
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
  locale?: Locale;
  className?: string;
}

export function ComponentPlayground({
  slug,
  controls,
  locale = DEFAULT_LOCALE,
  className,
}: Readonly<ComponentPlaygroundProps>) {
  const dict = getDictionary(locale).playground;

  const initialValues = React.useMemo(
    () => getInitialControlValues(controls),
    [controls],
  );

  const [overridesBySlug, setOverridesBySlug] = React.useState<
    Record<string, PreviewValues>
  >({});

  const values = React.useMemo<PreviewValues>(
    () => ({ ...initialValues, ...overridesBySlug[slug] }),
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

  const renderComponent = INTERACTIVE_RENDERERS[slug];

  React.useEffect(() => {
    if (!renderComponent) {
      telemetry.warn("Renderizador interactivo ausente en el catálogo", {
        component: "ComponentPlayground",
        action: "resolveRenderer",
        metadata: { slug },
      });
    }
  }, [renderComponent, slug]);

  const updateValue = (key: string, nextValue: PreviewControlValue) => {
    setOverridesBySlug((prev) => ({
      ...prev,
      [slug]: {
        ...prev[slug],
        [key]: nextValue,
      },
    }));
  };

  const resetValues = React.useCallback(() => {
    setOverridesBySlug((prev) => {
      const next = { ...prev };
      delete next[slug];
      return next;
    });
  }, [slug]);

  return (
    <div
      data-slot="component-playground"
      className={cn(
        "w-full min-w-0 overflow-hidden rounded-surface border border-border-default bg-surface",
        className,
      )}
    >
      <div className="flex min-h-48 w-full min-w-0 items-center justify-center overflow-x-auto bg-canvas p-4 sm:min-h-56 sm:p-6 lg:p-8">
        {renderComponent ? (
          <ErrorBoundary
            boundaryName={`ComponentPlayground:${slug}`}
            resetKeys={[slug, values, locale]}
            onReset={resetValues}
            title={formatMessage(dict.errorTitle, { slug })}
            description={dict.errorDescription}
            retryLabel={dict.errorRetryLabel}
          >
            <div className="flex w-full min-w-0 items-center justify-center">
              {renderComponent(values, locale)}
            </div>
          </ErrorBoundary>
        ) : (
          <p className="text-sm text-ink-secondary">
            {dict.unavailablePreview}
          </p>
        )}
      </div>

      <ControlsPanel
        controls={controls}
        values={values}
        hasChanges={hasChanges}
        locale={locale}
        onUpdate={updateValue}
        onReset={resetValues}
      />

      <div className="flex flex-col gap-2.5 border-t border-border-default bg-canvas px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-4">
        <pre className="min-w-0 max-w-full flex-1 overflow-x-auto font-mono text-xs text-ink-primary">
          <code>{liveJsx}</code>
        </pre>
        <div className="shrink-0 self-end sm:self-center">
          <CopyButton
            value={liveJsx}
            label={dict.copyJsxLabel}
            locale={locale}
          />
        </div>
      </div>
    </div>
  );
}
