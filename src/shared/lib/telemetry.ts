export type TelemetryLevel = "info" | "warn" | "error";

export interface TelemetryContext {
  component: string;
  action: string;
  correlationId?: string;
  metadata?: Record<string, unknown>;
  error?: unknown;
}

export interface SerializedError {
  name: string;
  message: string;
  stack?: string;
}

export interface TelemetryEvent {
  timestamp: string;
  level: TelemetryLevel;
  correlationId: string;
  component: string;
  action: string;
  message: string;
  metadata?: Record<string, unknown>;
  errorDetail?: SerializedError;
}

export type TelemetryListener = (event: TelemetryEvent) => void;

const listeners = new Set<TelemetryListener>();
let sequenceCounter = 0;

export function createCorrelationId(prefix = "ds"): string {
  sequenceCounter = (sequenceCounter + 1) % 100_000;
  if (
    typeof globalThis.crypto !== "undefined" &&
    typeof globalThis.crypto.randomUUID === "function"
  ) {
    return `${prefix}-${globalThis.crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${sequenceCounter.toString(36)}`;
}

function serializeError(error: unknown): SerializedError | undefined {
  if (error === undefined || error === null) {
    return undefined;
  }
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
      stack: error.stack,
    };
  }
  if (typeof error === "string") {
    return {
      name: "NonErrorThrown",
      message: error,
    };
  }
  return {
    name: "UnknownError",
    message: "Excepción no serializable capturada",
  };
}

export function subscribeTelemetry(listener: TelemetryListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function logTelemetry(
  level: TelemetryLevel,
  message: string,
  context: TelemetryContext,
): TelemetryEvent {
  const event: TelemetryEvent = {
    timestamp: new Date().toISOString(),
    level,
    correlationId: context.correlationId ?? createCorrelationId(),
    component: context.component,
    action: context.action,
    message,
    metadata: context.metadata,
    errorDetail: serializeError(context.error),
  };

  for (const listener of listeners) {
    listener(event);
  }

  const prefix = `[${event.level.toUpperCase()}][${event.correlationId}] ${event.component}.${event.action}: ${event.message}`;

  if (level === "error") {
    console.error(prefix, event);
  } else if (level === "warn") {
    console.warn(prefix, event);
  } else {
    console.info(prefix, event);
  }

  return event;
}

export const telemetry = {
  info: (message: string, context: TelemetryContext) =>
    logTelemetry("info", message, context),
  warn: (message: string, context: TelemetryContext) =>
    logTelemetry("warn", message, context),
  error: (message: string, context: TelemetryContext) =>
    logTelemetry("error", message, context),
};
