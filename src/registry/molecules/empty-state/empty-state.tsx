import * as React from "react";
import { cn } from "@/registry/lib/cn";

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  bordered?: boolean;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  bordered = true,
  className,
  ...props
}: Readonly<EmptyStateProps>) {
  return (
    <div
      data-slot="empty-state"
      className={cn(
        "flex flex-col items-center justify-center rounded-surface px-6 py-12 text-center",
        bordered && "border border-dashed border-border-strong bg-surface/50",
        className,
      )}
      {...props}
    >
      {icon && (
        <div
          data-slot="empty-state-icon"
          className="mb-4 flex size-12 items-center justify-center rounded-full bg-subtle text-ink-secondary"
        >
          {icon}
        </div>
      )}

      <h3
        data-slot="empty-state-title"
        className="text-base font-semibold tracking-tight text-ink-primary"
      >
        {title}
      </h3>

      {description && (
        <p
          data-slot="empty-state-description"
          className="mt-1.5 max-w-sm text-sm text-ink-secondary"
        >
          {description}
        </p>
      )}

      {action && (
        <div
          data-slot="empty-state-action"
          className="mt-6 flex items-center gap-3"
        >
          {action}
        </div>
      )}
    </div>
  );
}
