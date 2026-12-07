"use client";

import * as React from "react";
import { IconCheck, IconEdit, IconTrash, IconX } from "@tabler/icons-react";
import type { PrimitiveToken } from "@/entities/token/model/three-tier-tokens.types";
import { Badge } from "@/registry/atoms/badge/badge";
import { Button } from "@/registry/atoms/button/button";
import { Input } from "@/registry/atoms/input/input";
import { formatMessage } from "@/shared/i18n";
import type { TokenStudioCopy } from "../model/token-studio.i18n";
import type { CrudErrorCode } from "../model/use-token-studio";

export interface PrimitiveTokenCardProps {
  token: PrimitiveToken;
  dependentVars: string[];
  isDeleteBlocked: boolean;
  copy: TokenStudioCopy;
  onUpdateHex: (id: string, hex: string) => void;
  onRename: (oldId: string, nextName: string) => CrudErrorCode;
  onDelete: (id: string) => boolean;
}

export function PrimitiveTokenCard({
  token,
  dependentVars,
  isDeleteBlocked,
  copy,
  onUpdateHex,
  onRename,
  onDelete,
}: Readonly<PrimitiveTokenCardProps>) {
  const [isRenaming, setIsRenaming] = React.useState(false);
  const [draftName, setDraftName] = React.useState(token.id);
  const [renameError, setRenameError] = React.useState<CrudErrorCode>(null);

  const handleSaveRename = () => {
    const err = onRename(token.id, draftName);
    if (err) {
      setRenameError(err);
      return;
    }
    setRenameError(null);
    setIsRenaming(false);
  };

  return (
    <div
      data-slot="primitive-token-card"
      className="flex min-w-0 flex-col justify-between gap-3 rounded-surface border border-border-default bg-surface p-3.5"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <input
            type="color"
            value={token.hex}
            aria-label={`${copy.hexLabel} ${token.cssVar}`}
            onChange={(e) => onUpdateHex(token.id, e.target.value)}
            className="size-8 shrink-0 cursor-pointer rounded-control border border-border-default bg-canvas p-0.5"
          />
          <div className="min-w-0">
            {isRenaming ? (
              <div className="flex items-center gap-1">
                <Input
                  value={draftName}
                  aria-label={`${copy.renameLabel} ${token.cssVar}`}
                  onChange={(e) => setDraftName(e.target.value)}
                  className="h-7 font-mono text-xs"
                />
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  aria-label={copy.saveLabel}
                  onClick={handleSaveRename}
                  className="size-7 shrink-0"
                >
                  <IconCheck className="size-3.5" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  aria-label={copy.cancelLabel}
                  onClick={() => {
                    setDraftName(token.id);
                    setRenameError(null);
                    setIsRenaming(false);
                  }}
                  className="size-7 shrink-0"
                >
                  <IconX className="size-3.5" />
                </Button>
              </div>
            ) : (
              <>
                <p className="truncate font-mono text-xs font-semibold text-ink-primary">
                  {token.cssVar}
                </p>
                <p className="font-mono text-[11px] uppercase text-ink-secondary">
                  {token.hex}
                </p>
              </>
            )}
          </div>
        </div>

        <Badge variant="neutral" className="shrink-0">
          {formatMessage(copy.refsCountLabel, {
            count: String(dependentVars.length),
          })}
        </Badge>
      </div>

      {renameError && (
        <p role="alert" className="text-[11px] text-status-danger">
          {renameError === "DUPLICATE_NAME"
            ? copy.errorDuplicateName
            : copy.errorInvalidName}
        </p>
      )}

      {isDeleteBlocked && dependentVars.length > 0 && (
        <p role="alert" className="text-[11px] text-status-danger">
          {copy.deleteBlockedPrefix} {dependentVars.join(", ")}
        </p>
      )}

      <div className="flex items-center justify-end gap-1 border-t border-border-default pt-2">
        {!isRenaming && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label={`${copy.renameLabel} ${token.cssVar}`}
            onClick={() => {
              setDraftName(token.id);
              setIsRenaming(true);
            }}
            className="h-7 px-2 text-xs"
          >
            <IconEdit className="size-3.5" aria-hidden="true" />
            <span>{copy.renameLabel}</span>
          </Button>
        )}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label={`${copy.deleteLabel} ${token.cssVar}`}
          onClick={() => onDelete(token.id)}
          className="h-7 px-2 text-xs text-status-danger hover:text-status-danger"
        >
          <IconTrash className="size-3.5" aria-hidden="true" />
          <span>{copy.deleteLabel}</span>
        </Button>
      </div>
    </div>
  );
}
