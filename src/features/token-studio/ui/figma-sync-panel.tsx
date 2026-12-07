"use client";

import * as React from "react";
import { IconDownload, IconGitCompare, IconUpload } from "@tabler/icons-react";
import { serializeThreeTierTokens } from "@/entities/token/model/token-sync-export";
import { parseAndDiffImport } from "@/entities/token/model/token-sync-import";
import type {
  ThreeTierTokenState,
  TokenImportResult,
  TokenSyncFormat,
} from "@/entities/token/model/three-tier-tokens.types";
import { CopyButton } from "@/features/copy-snippet/ui/copy-button";
import { Badge } from "@/registry/atoms/badge/badge";
import { Button } from "@/registry/atoms/button/button";
import type { Locale } from "@/shared/i18n";
import type { TokenStudioCopy } from "../model/token-studio.i18n";

export interface FigmaSyncPanelProps {
  locale: Locale;
  state: ThreeTierTokenState;
  copy: TokenStudioCopy;
  onApplyImport: (nextState: ThreeTierTokenState) => void;
}

export function FigmaSyncPanel({
  locale,
  state,
  copy,
  onApplyImport,
}: Readonly<FigmaSyncPanelProps>) {
  const [format, setFormat] = React.useState<TokenSyncFormat>("figma-studio");
  const [importDraft, setImportDraft] = React.useState("");
  const [previewResult, setPreviewResult] =
    React.useState<TokenImportResult | null>(null);
  const [appliedBanner, setAppliedBanner] = React.useState(false);

  const exportedPayload = React.useMemo(
    () => serializeThreeTierTokens(state, format),
    [state, format],
  );

  const handleDownload = () => {
    const extension = format === "css" ? "css" : "json";
    const filename =
      format === "w3c"
        ? "designsystemcn.tokens.w3c.json"
        : format === "figma-studio"
          ? "designsystemcn.figma-studio.json"
          : "designsystemcn.theme.css";
    const blob = new Blob([exportedPayload], {
      type: extension === "css" ? "text/css" : "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const handleAnalyzeImport = () => {
    setAppliedBanner(false);
    setPreviewResult(parseAndDiffImport(importDraft, state));
  };

  const handleConfirmImport = () => {
    if (!previewResult || !previewResult.ok) return;
    onApplyImport(previewResult.nextState);
    setPreviewResult(null);
    setImportDraft("");
    setAppliedBanner(true);
  };

  return (
    <div data-slot="figma-sync-panel" className="min-w-0 space-y-5">
      <div className="space-y-1">
        <h3 className="text-sm font-semibold text-ink-primary">
          {copy.syncHeading}
        </h3>
        <p className="text-xs text-ink-secondary">{copy.syncDescription}</p>
      </div>

      <div className="min-w-0 space-y-3 rounded-surface border border-border-default bg-canvas p-3.5 sm:p-4">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-secondary">
            <span>{copy.exportFormatLabel}:</span>
            <select
              aria-label={copy.exportFormatLabel}
              value={format}
              onChange={(e) => setFormat(e.target.value as TokenSyncFormat)}
              className="h-8 rounded-control border border-border-default bg-surface px-2.5 font-mono text-xs text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
            >
              <option value="figma-studio">{copy.formatFigmaStudio}</option>
              <option value="w3c">{copy.formatW3c}</option>
              <option value="css">{copy.formatCss}</option>
            </select>
          </label>

          <div className="flex flex-wrap items-center gap-2">
            <CopyButton
              value={exportedPayload}
              label={copy.copyExportLabel}
              locale={locale}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleDownload}
            >
              <IconDownload className="size-3.5" aria-hidden="true" />
              <span>{copy.downloadExportLabel}</span>
            </Button>
          </div>
        </div>

        <pre className="max-h-60 max-w-full overflow-auto rounded-control border border-border-default bg-surface p-3 font-mono text-xs text-ink-primary">
          <code>{exportedPayload}</code>
        </pre>
      </div>

      <div className="min-w-0 space-y-3 rounded-surface border border-border-default bg-canvas p-3.5 sm:p-4">
        <label
          htmlFor={`figma-import-textarea-${locale}`}
          className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
        >
          {copy.importHeading}
        </label>
        <textarea
          id={`figma-import-textarea-${locale}`}
          rows={4}
          value={importDraft}
          onChange={(e) => setImportDraft(e.target.value)}
          placeholder={copy.importPlaceholder}
          className="w-full rounded-control border border-border-default bg-surface p-3 font-mono text-xs text-ink-primary placeholder:text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
        />

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleAnalyzeImport}
          >
            <IconGitCompare className="size-3.5" aria-hidden="true" />
            <span>{copy.previewDiffButton}</span>
          </Button>
          {previewResult?.ok && (
            <Button type="button" size="sm" onClick={handleConfirmImport}>
              <IconUpload className="size-3.5" aria-hidden="true" />
              <span>{copy.applyImportButton}</span>
            </Button>
          )}
        </div>

        {previewResult && !previewResult.ok && (
          <p role="alert" className="text-xs font-medium text-status-danger">
            {previewResult.errorCode === "EMPTY_INPUT"
              ? copy.importErrorEmpty
              : previewResult.errorCode === "INVALID_SYNTAX"
                ? copy.importErrorSyntax
                : copy.importErrorNoTokens}
          </p>
        )}

        {previewResult?.ok && (
          <ul
            data-slot="token-import-diff"
            className="divide-y divide-border-default rounded-control border border-border-default bg-surface text-xs"
          >
            {previewResult.diff.map((entry) => (
              <li
                key={`${entry.level}-${entry.key}`}
                className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
              >
                <span className="font-mono font-medium text-ink-primary">
                  [{entry.level}] {entry.key}
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-ink-secondary">
                    {entry.before ? `${entry.before} -> ${entry.after}` : entry.after}
                  </span>
                  <Badge
                    variant={
                      entry.action === "added"
                        ? "success"
                        : entry.action === "updated"
                          ? "warning"
                          : "neutral"
                    }
                  >
                    {entry.action === "added"
                      ? copy.diffAddedLabel
                      : entry.action === "updated"
                        ? copy.diffUpdatedLabel
                        : copy.diffUnchangedLabel}
                  </Badge>
                </div>
              </li>
            ))}
          </ul>
        )}

        {appliedBanner && (
          <p role="status" className="text-xs font-medium text-status-success">
            {copy.importAppliedSuccess}
          </p>
        )}
      </div>
    </div>
  );
}
