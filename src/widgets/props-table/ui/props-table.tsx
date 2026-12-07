import * as React from "react";
import type { PropDefinition } from "@/entities/component";
import { DEFAULT_LOCALE, getDictionary, type Locale } from "@/shared/i18n";

export interface PropsTableProps {
  propsList: readonly PropDefinition[];
  locale?: Locale;
}

export function PropsTable({
  propsList,
  locale = DEFAULT_LOCALE,
}: Readonly<PropsTableProps>) {
  if (propsList.length === 0) return null;

  const dict = getDictionary(locale).propsTable;

  return (
    <div
      data-slot="props-table"
      className="w-full min-w-0 overflow-hidden rounded-surface border border-border-default bg-surface"
    >
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border-default bg-subtle/60 text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              <th scope="col" className="px-3 py-2.5 sm:px-4 sm:py-3">
                {dict.propCol}
              </th>
              <th scope="col" className="px-3 py-2.5 sm:px-4 sm:py-3">
                {dict.typeCol}
              </th>
              <th scope="col" className="px-3 py-2.5 sm:px-4 sm:py-3">
                {dict.defaultCol}
              </th>
              <th scope="col" className="px-3 py-2.5 sm:px-4 sm:py-3">
                {dict.descriptionCol}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-default bg-canvas">
            {propsList.map((prop) => (
              <tr key={prop.name}>
                <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs font-semibold text-ink-primary sm:px-4 sm:py-3">
                  {prop.name}
                </td>
                <td className="px-3 py-2.5 font-mono text-xs text-accent-brand sm:px-4 sm:py-3">
                  {prop.type}
                </td>
                <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs text-ink-secondary sm:px-4 sm:py-3">
                  {prop.defaultValue}
                </td>
                <td className="min-w-44 px-3 py-2.5 text-ink-secondary sm:px-4 sm:py-3">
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
