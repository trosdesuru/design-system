import * as React from "react";
import type { PropDefinition } from "@/entities/component";

export interface PropsTableProps {
  propsList: readonly PropDefinition[];
}

export function PropsTable({ propsList }: Readonly<PropsTableProps>) {
  if (propsList.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-surface border border-border-default bg-surface">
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
            {propsList.map((prop) => (
              <tr key={prop.name}>
                <td className="px-4 py-3 font-mono text-xs font-semibold text-ink-primary">
                  {prop.name}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-accent-brand">
                  {prop.type}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-ink-secondary">
                  {prop.defaultValue}
                </td>
                <td className="px-4 py-3 text-ink-secondary">
                  {prop.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
