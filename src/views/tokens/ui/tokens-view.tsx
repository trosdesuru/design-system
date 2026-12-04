import * as React from "react";
import {
  GEOMETRY_TOKENS,
  SEMANTIC_TOKENS,
} from "@/entities/token/model/tokens";
import { Badge } from "@/registry/atoms/badge/badge";
import { DEFAULT_LOCALE, getDictionary, type Locale } from "@/shared/i18n";

export interface TokensViewProps {
  locale?: Locale;
}

export function TokensView({
  locale = DEFAULT_LOCALE,
}: Readonly<TokensViewProps>) {
  const dict = getDictionary(locale).tokens;
  const semanticUsageMap = dict.semanticUsage as Record<string, string>;
  const geometryDescMap = dict.geometryDescription as Record<string, string>;

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <Badge variant="neutral">{dict.badge}</Badge>
        <h1 className="text-2xl font-bold tracking-tight text-ink-primary">
          {dict.title}
        </h1>
        <p className="text-sm text-ink-secondary">{dict.description}</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-ink-primary">
          {dict.semanticHeading}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {SEMANTIC_TOKENS.map((item) => (
            <div
              key={item.token}
              className="flex items-start gap-3.5 rounded-surface border border-border-default bg-surface p-4"
            >
              <div
                className={`mt-0.5 size-9 shrink-0 rounded-control ${item.swatchClass}`}
              />
              <div className="min-w-0 space-y-1">
                <p className="font-mono text-xs font-semibold text-ink-primary">
                  {item.token}
                </p>
                <p className="font-mono text-xs text-accent-brand">
                  .{item.utility}
                </p>
                <p className="text-xs text-ink-secondary">
                  {semanticUsageMap[item.token] ?? item.usage}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-ink-primary">
          {dict.geometryHeading}
        </h2>
        <div className="divide-y divide-border-default overflow-hidden rounded-surface border border-border-default bg-surface">
          {GEOMETRY_TOKENS.map((item) => (
            <div
              key={item.token}
              className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-ink-primary">
                  {item.token}
                </p>
                <p className="text-xs text-ink-secondary">
                  {geometryDescMap[item.token] ?? item.description}
                </p>
              </div>
              <code className="font-mono text-xs text-accent-brand">
                .{item.utility}
              </code>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
