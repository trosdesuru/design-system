import type { ComponentToken } from "@/entities/token/model/three-tier-tokens.types";
import { Badge } from "@/registry/atoms/badge/badge";
import type { Locale } from "@/shared/i18n";
import type { TokenStudioCopy } from "../model/token-studio.i18n";

export interface ComponentLevelPanelProps {
  locale: Locale;
  components: readonly ComponentToken[];
  copy: TokenStudioCopy;
}

export function ComponentLevelPanel({
  locale,
  components,
  copy,
}: Readonly<ComponentLevelPanelProps>) {
  return (
    <div className="divide-y divide-border-default overflow-hidden rounded-surface border border-border-default bg-surface">
      {components.map((comp) => (
        <div
          key={comp.id}
          data-slot="component-token-row"
          className="flex min-w-0 flex-col gap-2 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4"
        >
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-ink-primary">
                {comp.cssVar}
              </span>
              <Badge variant="neutral">{comp.value}</Badge>
              <code className="font-mono text-xs text-accent-brand">
                .{comp.utility}
              </code>
            </div>
            <p className="text-xs text-ink-secondary">
              {locale === "en" ? comp.descriptionEn : comp.descriptionEs}
            </p>
            <p className="font-mono text-[11px] text-ink-muted">
              {copy.componentScopeLabel}: {comp.componentScope} ·{" "}
              {copy.componentBridgeLabel}: {comp.tailwindVar}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
