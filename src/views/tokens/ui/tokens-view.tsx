import * as React from "react";
import {
  GEOMETRY_TOKENS,
  SEMANTIC_TOKENS,
} from "@/entities/token/model/tokens";
import { CopyButton } from "@/features/copy-snippet/ui/copy-button";
import { TokenStudio } from "@/features/token-studio/ui/token-studio";
import { Badge } from "@/registry/atoms/badge/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/molecules/card/card";
import { DEFAULT_LOCALE, getDictionary, type Locale } from "@/shared/i18n";

const MULTI_BRAND_CSS_SNIPPET = `/* Sobrescritura multi-marca en aplicacion consumidora (ej. Buswagen) */
[data-brand="buswagen"] {
  --accent-brand: #0284c7;
  --accent-brand-fg: #ffffff;
  --focus-ring: #0284c7;
  --radius-control: 0.375rem;
  --radius-surface: 0.5rem;
}

.dark [data-brand="buswagen"] {
  --accent-brand: #38bdf8;
  --accent-brand-fg: #09090b;
  --focus-ring: #38bdf8;
}`;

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
    <div className="min-w-0 space-y-8">
      <header className="space-y-2">
        <Badge variant="neutral">{dict.badge}</Badge>
        <h1 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
          {dict.title}
        </h1>
        <p className="text-sm text-ink-secondary">{dict.description}</p>
      </header>

      <TokenStudio locale={locale} />

      <section className="min-w-0 space-y-3">
        <h2 className="text-lg font-semibold text-ink-primary">
          {dict.semanticHeading}
        </h2>
        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
          {SEMANTIC_TOKENS.map((item) => (
            <div
              key={item.token}
              className="flex min-w-0 items-start gap-3 rounded-surface border border-border-default bg-surface p-3.5 sm:gap-3.5 sm:p-4"
            >
              <div
                className={`mt-0.5 size-9 shrink-0 rounded-control ${item.swatchClass}`}
              />
              <div className="min-w-0 space-y-1">
                <p className="break-all font-mono text-xs font-semibold text-ink-primary">
                  {item.token}
                </p>
                <p className="break-all font-mono text-xs text-accent-brand">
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

      <section className="min-w-0 space-y-3">
        <h2 className="text-lg font-semibold text-ink-primary">
          {dict.geometryHeading}
        </h2>
        <div className="divide-y divide-border-default overflow-hidden rounded-surface border border-border-default bg-surface">
          {GEOMETRY_TOKENS.map((item) => (
            <div
              key={item.token}
              className="flex min-w-0 flex-col gap-1.5 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-4"
            >
              <div className="min-w-0">
                <p className="break-all font-mono text-xs font-semibold text-ink-primary">
                  {item.token}
                </p>
                <p className="text-xs text-ink-secondary">
                  {geometryDescMap[item.token] ?? item.description}
                </p>
              </div>
              <code className="shrink-0 font-mono text-xs text-accent-brand">
                .{item.utility}
              </code>
            </div>
          ))}
        </div>
      </section>

      <section className="min-w-0 space-y-4">
        <div className="space-y-1.5">
          <h2 className="text-lg font-semibold text-ink-primary">
            {dict.multiBrandHeading}
          </h2>
          <p className="text-sm text-ink-secondary">
            {dict.multiBrandDescription}
          </p>
        </div>

        <ul className="space-y-2 rounded-surface border border-border-default bg-surface p-3.5 text-xs text-ink-secondary sm:p-4">
          {dict.multiBrandRules.map((rule) => (
            <li key={rule} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-1 size-1.5 shrink-0 rounded-full bg-accent-brand"
              />
              <span className="min-w-0">{rule}</span>
            </li>
          ))}
        </ul>

        <Card className="min-w-0">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 space-y-1">
              <CardTitle>{dict.multiBrandCardTitle}</CardTitle>
              <CardDescription>
                {dict.multiBrandCardDescription}
              </CardDescription>
            </div>
            <div className="shrink-0 self-start">
              <CopyButton
                value={MULTI_BRAND_CSS_SNIPPET}
                label={dict.multiBrandCopyLabel}
                locale={locale}
              />
            </div>
          </CardHeader>
          <CardContent className="min-w-0">
            <pre className="max-w-full overflow-x-auto rounded-control border border-border-default bg-canvas p-3.5 font-mono text-xs text-ink-primary sm:p-4">
              <code>{MULTI_BRAND_CSS_SNIPPET}</code>
            </pre>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
