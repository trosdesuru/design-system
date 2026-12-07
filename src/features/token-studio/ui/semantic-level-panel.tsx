"use client";

import { resolvePrimitiveHex } from "@/entities/token/model/three-tier-tokens.data";
import type {
  PrimitiveToken,
  SemanticToken,
} from "@/entities/token/model/three-tier-tokens.types";
import type { Locale } from "@/shared/i18n";
import type { TokenStudioCopy } from "../model/token-studio.i18n";

export interface SemanticLevelPanelProps {
  locale: Locale;
  primitives: readonly PrimitiveToken[];
  semantics: readonly SemanticToken[];
  copy: TokenStudioCopy;
  onUpdateSemanticRef: (
    semanticId: string,
    mode: "light" | "dark",
    primitiveId: string,
  ) => void;
}

export function SemanticLevelPanel({
  locale,
  primitives,
  semantics,
  copy,
  onUpdateSemanticRef,
}: Readonly<SemanticLevelPanelProps>) {
  return (
    <div className="grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2">
      {semantics.map((sem) => {
        const lightHex = resolvePrimitiveHex(primitives, sem.lightRef);
        const darkHex = resolvePrimitiveHex(primitives, sem.darkRef);

        return (
          <div
            key={sem.id}
            data-slot="semantic-token-row"
            className="min-w-0 space-y-3 rounded-surface border border-border-default bg-surface p-3.5"
          >
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs font-semibold text-ink-primary">
                  {sem.cssVar}
                </p>
                <code className="font-mono text-[11px] text-accent-brand">
                  .{sem.utility}
                </code>
              </div>
              <p className="text-xs text-ink-secondary">
                {locale === "en" ? sem.usageEn : sem.usageEs}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <label className="flex min-w-0 flex-col gap-1 text-[11px] text-ink-muted">
                <span>{copy.semanticLightLabel}</span>
                <div className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: lightHex }}
                    className="size-5 shrink-0 rounded-xs border border-border-strong"
                  />
                  <select
                    aria-label={`${copy.semanticSelectAriaPrefix} ${sem.cssVar} (${copy.semanticLightLabel})`}
                    value={sem.lightRef}
                    onChange={(e) =>
                      onUpdateSemanticRef(sem.id, "light", e.target.value)
                    }
                    className="h-8 min-w-0 flex-1 rounded-control border border-border-default bg-canvas px-2 font-mono text-xs text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                  >
                    {primitives.map((prim) => (
                      <option key={prim.id} value={prim.id}>
                        {prim.id}
                      </option>
                    ))}
                  </select>
                </div>
              </label>

              <label className="flex min-w-0 flex-col gap-1 text-[11px] text-ink-muted">
                <span>{copy.semanticDarkLabel}</span>
                <div className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: darkHex }}
                    className="size-5 shrink-0 rounded-xs border border-border-strong"
                  />
                  <select
                    aria-label={`${copy.semanticSelectAriaPrefix} ${sem.cssVar} (${copy.semanticDarkLabel})`}
                    value={sem.darkRef}
                    onChange={(e) =>
                      onUpdateSemanticRef(sem.id, "dark", e.target.value)
                    }
                    className="h-8 min-w-0 flex-1 rounded-control border border-border-default bg-canvas px-2 font-mono text-xs text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                  >
                    {primitives.map((prim) => (
                      <option key={prim.id} value={prim.id}>
                        {prim.id}
                      </option>
                    ))}
                  </select>
                </div>
              </label>
            </div>
          </div>
        );
      })}
    </div>
  );
}
