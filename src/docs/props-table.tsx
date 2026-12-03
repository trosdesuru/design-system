import * as React from "react";
import { cn } from "@/registry/lib/cn";

export interface PropDefinition {
  name: string;
  type: string;
  defaultValue?: string;
  required?: boolean;
  description: string;
}

export interface PropsTableProps {
  props: PropDefinition[];
  emptyMessage?: string;
  className?: string;
}

export function PropsTable({
  props,
  emptyMessage = "Este componente hereda los atributos estándar de su elemento HTML nativo.",
  className,
}: Readonly<PropsTableProps>) {
  if (props.length === 0) {
    return (
      <div
        data-slot="props-table-empty"
        className={cn(
          "rounded-surface border border-border-default bg-surface p-4 text-sm text-ink-secondary",
          className,
        )}
      >
        {emptyMessage}
      </div>
    );
  }

  return (
    <div
      data-slot="props-table"
      className={cn(
        "overflow-hidden rounded-surface border border-border-default bg-surface",
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border-default bg-subtle/60 text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              <th className="px-4 py-3">Prop</th>
              <th className="px-4 py-3">Tipo</th>
              <th className="px-4 py-3">Por defecto</th>
              <th className="px-4 py-3">Descripción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-default bg-canvas">
            {props.map((item) => (
              <tr key={item.name} className="align-top">
                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold text-ink-primary">
                  <span>{item.name}</span>
                  {item.required && (
                    <span
                      title="Propiedad obligatoria"
                      className="ml-1 text-status-danger"
                    >
                      *
                    </span>
                  )}
                </td>

                <td className="px-4 py-3 font-mono text-xs">
                  <code className="rounded-control bg-subtle px-1.5 py-0.5 text-accent-brand">
                    {item.type}
                  </code>
                </td>

                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink-secondary">
                  {item.defaultValue ? (
                    <code>{item.defaultValue}</code>
                  ) : (
                    <span className="text-ink-muted">—</span>
                  )}
                </td>

                <td className="px-4 py-3 text-xs leading-relaxed text-ink-secondary">
                  {item.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
