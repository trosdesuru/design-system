"use client";

import * as React from "react";
import { IconAlertTriangle, IconRefresh } from "@tabler/icons-react";
import { cn } from "@/registry/lib/cn";
import { Button } from "@/registry/atoms/button/button";
import { createCorrelationId, telemetry } from "@/shared/lib/telemetry";

export interface ErrorBoundaryFallbackProps {
  error: Error;
  correlationId: string;
  resetErrorBoundary: () => void;
}

export interface ErrorBoundaryProps {
  children: React.ReactNode;
  boundaryName?: string;
  title?: string;
  description?: string;
  retryLabel?: string;
  resetKeys?: readonly unknown[];
  onReset?: () => void;
  onError?: (
    error: Error,
    errorInfo: React.ErrorInfo,
    correlationId: string,
  ) => void;
  fallbackRender?: (props: ErrorBoundaryFallbackProps) => React.ReactNode;
  className?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  correlationId: string | null;
}

function haveResetKeysChanged(
  prevKeys?: readonly unknown[],
  nextKeys?: readonly unknown[],
): boolean {
  if (prevKeys === nextKeys) return false;
  if (!prevKeys || !nextKeys) return true;
  if (prevKeys.length !== nextKeys.length) return true;
  return prevKeys.some((key, index) => !Object.is(key, nextKeys[index]));
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      correlationId: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
      correlationId: createCorrelationId("eb"),
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    const correlationId = this.state.correlationId ?? createCorrelationId("eb");

    telemetry.error("Fallo de renderizado aislado en frontera de componente", {
      component: this.props.boundaryName ?? "ErrorBoundary",
      action: "componentDidCatch",
      correlationId,
      metadata: {
        componentStack: errorInfo.componentStack ?? undefined,
      },
      error,
    });

    this.props.onError?.(error, errorInfo, correlationId);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (
      this.state.hasError &&
      haveResetKeysChanged(prevProps.resetKeys, this.props.resetKeys)
    ) {
      this.resetErrorBoundary();
    }
  }

  resetErrorBoundary = (): void => {
    this.setState({
      hasError: false,
      error: null,
      correlationId: null,
    });
    this.props.onReset?.();
  };

  render(): React.ReactNode {
    const { hasError, error, correlationId } = this.state;

    if (hasError && error && correlationId) {
      if (this.props.fallbackRender) {
        return this.props.fallbackRender({
          error,
          correlationId,
          resetErrorBoundary: this.resetErrorBoundary,
        });
      }

      const title = this.props.title ?? "Error al renderizar este bloque";
      const description =
        this.props.description ??
        "La excepción ha quedado aislada en este contenedor para proteger el resto de la aplicación.";
      const retryLabel = this.props.retryLabel ?? "Reintentar";

      return (
        <div
          role="alert"
          data-slot="error-boundary-fallback"
          className={cn(
            "flex w-full max-w-md flex-col items-start gap-3 rounded-surface border border-status-danger/40 bg-surface p-5 text-left text-ink-primary",
            this.props.className,
          )}
        >
          <div className="flex items-center gap-2 text-status-danger">
            <IconAlertTriangle className="size-4 shrink-0" aria-hidden="true" />
            <p className="text-sm font-semibold">{title}</p>
          </div>

          <p className="text-xs text-ink-secondary">{description}</p>

          <div className="w-full rounded-control border border-border-default bg-canvas px-3 py-2 font-mono text-xs text-ink-secondary">
            <p className="truncate text-ink-primary">{error.message}</p>
            <p className="mt-1 text-[11px] text-ink-muted">
              ID de seguimiento: {correlationId}
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={this.resetErrorBoundary}
          >
            <IconRefresh className="size-3.5" aria-hidden="true" />
            <span>{retryLabel}</span>
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
